use crate::{
    DifficultKeys, Random,
    curriculum::{allowed_keys, level, practice_lines},
};
use wasm_bindgen::prelude::*;

const ROUND_LENGTH: usize = 120;

#[wasm_bindgen]
pub struct Drill {
    text: Vec<char>,
    breaks: Vec<usize>,
    allowed: String,
    cursor: usize,
    first_try: usize,
    retry: bool,
    difficult: DifficultKeys,
}

// Kurze Griffwechsel vor dem Anwenden im Wort. Ein einzelner Fehlgriff
// bekommt als Gegenstück die Grundtaste des anderen Zeigefingers.
fn warmup(focus: &[char]) -> String {
    let mut keys: Vec<_> = focus.iter().copied().filter(|&key| key != ' ').collect();
    if keys.is_empty() {
        return "f j fj jf j f ff jj fj j f".into();
    }
    if let [key] = keys[..] {
        let left = "123456qwertasdfgyxcvb!".contains(key.to_ascii_lowercase());
        keys.push(if left { 'j' } else { 'f' });
    }
    let mut groups = Vec::new();
    for i in 0..7 {
        let a = keys[i % keys.len()];
        let b = keys[(i + 1) % keys.len()];
        groups.push(match i {
            2 | 3 => format!("{a}{a}{b}"),
            4 | 5 => format!("{a}{b}{b}"),
            _ => format!("{a}{b}{a}"),
        });
    }
    groups.join(" ")
}

fn choose_lines(stage: usize, focus: &[char], rng: &mut Random) -> Vec<String> {
    let current = level(stage);
    let mut lines = if focus.is_empty() {
        current.lines.to_vec()
    } else {
        practice_lines(stage)
    };
    rng.shuffle(&mut lines);
    let mut remaining = current.added.trim().replace('⇧', "");
    let mut chosen = Vec::new();
    let mut length = 0;
    if !focus.is_empty() {
        let opening = warmup(focus);
        length = opening.chars().count();
        chosen.push(opening);
    }
    let mut focus_keys = focus.iter().cycle();
    while !lines.is_empty() && length < ROUND_LENGTH {
        // Für die letzte Zeile zählt die Länge, sobald alle neuen Tasten vorkamen.
        // In der Wiederholung wechselt der Schwerpunkt mit jeder Zeile.
        let index = if ROUND_LENGTH - length <= 30 && (!focus.is_empty() || remaining.is_empty()) {
            lines
                .iter()
                .enumerate()
                .min_by_key(|(_, line)| (length + 1 + line.chars().count()).abs_diff(ROUND_LENGTH))
                .map(|(i, _)| i)
        } else if let Some(&key) = focus_keys.next() {
            lines
                .iter()
                .position(|line| line.contains(key))
                .or_else(|| {
                    lines
                        .iter()
                        .position(|line| focus.iter().any(|&key| line.contains(key)))
                })
        } else {
            lines
                .iter()
                .enumerate()
                .max_by_key(|(_, line)| remaining.chars().filter(|&key| line.contains(key)).count())
                .map(|(i, _)| i)
        };
        let line = lines.remove(index.unwrap_or(0));
        let next_length = length + usize::from(length > 0) + line.chars().count();
        if next_length.abs_diff(ROUND_LENGTH) > length.abs_diff(ROUND_LENGTH) {
            break;
        }
        chosen.push(line.to_string());
        remaining.retain(|c| !line.contains(c));
        length = next_length;
    }
    chosen
}

#[wasm_bindgen]
impl Drill {
    #[wasm_bindgen(constructor)]
    pub fn new(stage: usize, focus: &str, seed: u32) -> Self {
        let keys = allowed_keys(stage);
        let focus: Vec<char> = focus.chars().filter(|&key| keys.contains(key)).collect();
        let lines = choose_lines(stage, &focus, &mut Random(seed));
        let mut text = Vec::new();
        let mut breaks = Vec::new();
        for line in lines {
            if !text.is_empty() {
                text.push(' ');
                breaks.push(text.len());
            }
            text.extend(line.chars());
        }
        Self {
            allowed: keys,
            text,
            breaks,
            cursor: 0,
            first_try: 0,
            retry: false,
            difficult: DifficultKeys::default(),
        }
    }

    pub fn text(&self) -> String {
        self.text.iter().collect()
    }
    pub fn line_starts(&self) -> Vec<usize> {
        self.breaks.clone()
    }
    pub fn position(&self) -> usize {
        self.cursor
    }
    pub fn first_try(&self) -> usize {
        self.first_try
    }
    pub fn difficult_keys(&self) -> String {
        self.difficult.top()
    }

    pub fn press(&mut self, input: char) -> bool {
        let Some(&target) = self.text.get(self.cursor) else {
            return false;
        };
        if target != input {
            self.retry = true;
            self.difficult.record(target);
            if self.allowed.contains(input) {
                self.difficult.record(input);
            }
            return false;
        }
        self.first_try += usize::from(!self.retry);
        self.retry = false;
        self.cursor += 1;
        true
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::curriculum::level_count;

    #[test]
    fn retries_do_not_advance_or_count_as_first_try() {
        let mut drill = Drill::new(0, "", 3);
        let text = drill.text();
        let first = text.chars().next().unwrap();
        assert!(!drill.press('x'));
        assert!(!drill.press('x'));
        assert_eq!(drill.position(), 0);
        for c in text.chars() {
            assert!(drill.press(c));
        }
        assert_eq!(drill.first_try() + 1, drill.position());
        assert_eq!(drill.difficult_keys(), first.to_string());
    }

    #[test]
    fn rounds_use_complete_distinct_lines_and_cover_new_keys() {
        for stage in 0..level_count() {
            for seed in 0..100 {
                let drill = Drill::new(stage, "", seed);
                let text = drill.text();
                assert!((104..=136).contains(&drill.text.len()), "{text}");
                assert!(drill.text.iter().all(|&c| drill.allowed.contains(c)));
                for key in level(stage).added.chars().filter(|&k| k != '⇧') {
                    assert!(text.contains(key), "Stufe {}: {key} in {text}", stage + 1);
                }
                let mut start = 0;
                for stop in drill
                    .line_starts()
                    .into_iter()
                    .chain([drill.text.len() + 1])
                {
                    let line: String = drill.text[start..stop - 1].iter().collect();
                    assert!(level(stage).lines.contains(&line.as_str()));
                    assert_eq!(text.matches(&line).count(), 1);
                    start = stop;
                }
            }
        }
    }

    #[test]
    fn focused_drills_include_each_requested_key_in_context() {
        for stage in 0..level_count() {
            for key in allowed_keys(stage).chars() {
                let drill = Drill::new(stage, &key.to_string(), 4);
                assert!(drill.text.contains(&key), "Stufe {}: {key}", stage + 1);
                assert!(
                    (104..=136).contains(&drill.text.len()),
                    "Stufe {}: {key}: {}",
                    stage + 1,
                    drill.text()
                );
                assert!(drill.text.iter().all(|&c| drill.allowed.contains(c)));
            }
        }
        let drill = Drill::new(1, "kdü", 4);
        assert!(drill.text().contains('k') && drill.text().contains('d'));
        assert!(!drill.text().contains('ü'));
    }
}
