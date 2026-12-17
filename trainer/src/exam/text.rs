use crate::{Random, curriculum::allowed_keys};
use wasm_bindgen::prelude::*;

// Vor der Einführung der Satzzeichen steht jeder Satz in einer eigenen Zeile.
// Ab Stufe 16 steht in jeder Zeile ein Absatz. Leerzeilen trennen Geschichten.
const LINES: [&str; 9] = [
    include_str!("../../material/abschriften-07.txt"),
    include_str!("../../material/abschriften-08.txt"),
    include_str!("../../material/abschriften-09.txt"),
    include_str!("../../material/abschriften-10.txt"),
    include_str!("../../material/abschriften-11.txt"),
    include_str!("../../material/abschriften-12.txt"),
    include_str!("../../material/abschriften-13.txt"),
    include_str!("../../material/abschriften-14.txt"),
    include_str!("../../material/abschriften-15.txt"),
];
const STORIES: &str = include_str!("../../material/abschriften.txt");
const WORDS: &str = include_str!("../../material/woerter.txt");
const CHARS_PER_MINUTE: usize = 950;

fn reading(stage: usize, keys: &str) -> String {
    if keys.contains('.') {
        return STORIES
            .trim()
            .split("\n\n")
            .filter(|story| story.chars().all(|c| c == '\n' || keys.contains(c)))
            .collect::<Vec<_>>()
            .join("\n");
    }
    match stage {
        3 => "aal saal fall falls\ndas öl das fass das ölfass\nlass das fass da".into(),
        4 => "das glas das öl das fass\nada sah das glas\nlass das glas da\nsag ja".into(),
        5 => LINES[0].to_lowercase(),
        6 => LINES[0].into(),
        // Erst die aktuelle Stufe, dann ganze frühere Geschichten, jede nur einmal.
        7..=14 => LINES[1..=stage - 6]
            .iter()
            .rev()
            .map(|s| s.trim())
            .collect::<Vec<_>>()
            .join("\n"),
        _ => String::new(),
    }
}

fn grips(keys: &str) -> Vec<String> {
    let mut groups = Vec::new();
    let letters = keys.replace(' ', "");
    for a in letters.chars() {
        for b in letters.chars() {
            groups.push(format!("{a}{b}"));
            for c in letters.chars() {
                if a != b || b != c {
                    groups.push(format!("{a}{b}{c}"));
                    groups.push(format!("{a}{b}{c}{a}"));
                }
            }
        }
    }
    groups
}

// Die ersten Stufen haben nur wenige echte Wörter. Auch die Reserve nach
// der letzten Geschichte besteht aus Wortreihen, nie aus montierten Sätzen.
fn vocabulary(keys: &str) -> Vec<String> {
    if !keys.contains('a') {
        return grips(keys);
    }
    let mut words = WORDS
        .split_whitespace()
        .map(|w| {
            if keys.contains('A') {
                w.to_string()
            } else {
                w.to_lowercase()
            }
        })
        .filter(|w| w.chars().all(|c| keys.contains(c)))
        .collect::<Vec<_>>();
    words.sort();
    words.dedup();
    words
}

// Die Länge beeinflusst nie den Anfang. Fordert der Browser mehr Material
// an, erhält er dieselbe Vorlage mit einer längeren Fortsetzung.
#[wasm_bindgen]
pub fn exam_text(stage: usize, minutes: usize) -> String {
    let keys = allowed_keys(stage);
    let target = minutes.max(1) * CHARS_PER_MINUTE;
    let mut lines = Vec::new();
    let mut length = 0;
    for line in reading(stage, &keys)
        .lines()
        .filter(|line| !line.is_empty())
    {
        length += line.chars().count() + 1;
        lines.push(line.to_owned());
        if length > target {
            return lines.join("\n");
        }
    }
    let mut rng = Random(501);
    let mut pool = vocabulary(&keys);
    while length <= target {
        rng.shuffle(&mut pool);
        let count = if stage < 3 { 8 } else { 6 };
        let row = pool[..count].join(" ");
        if let Some(last) = lines.last()
            && last.split_whitespace().last() == row.split_whitespace().next()
        {
            continue;
        }
        length += row.chars().count() + 1;
        lines.push(row);
    }
    lines.join("\n")
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::curriculum::level_count;
    use std::collections::HashSet;

    #[test]
    fn sources_fit_their_intended_levels() {
        for (i, source) in LINES.iter().enumerate() {
            let keys = allowed_keys(i + 6);
            for line in source.lines().filter(|line| !line.is_empty()) {
                assert!(line.starts_with(char::is_uppercase), "{line}");
                assert!(
                    line.chars().all(|c| keys.contains(c)),
                    "Stufe {}: {line}",
                    i + 7
                );
                assert!(line.trim() == line && !line.contains("  "), "{line}");
            }
        }
        let all = allowed_keys(level_count() - 1);
        for c in STORIES.chars().chain(WORDS.chars()) {
            assert!(c == '\n' || all.contains(c), "Unzulässiges Zeichen: {c}");
        }
        for stage in 0..level_count() {
            let keys = allowed_keys(stage);
            let text = reading(stage, &keys);
            let min = match stage {
                0..=4 => 0,
                5..=6 => 400,
                7 => 3200,
                8 => 6500,
                _ => 9500,
            };
            assert!(text.chars().count() >= min, "Stufe {}", stage + 1);
            if keys.contains('.') {
                let mut sentences = HashSet::new();
                for sentence in text.split_terminator(['.', '?', '!']).map(str::trim) {
                    if sentence.split_whitespace().count() >= 3 {
                        assert!(
                            sentences.insert(sentence),
                            "Stufe {}: {sentence}",
                            stage + 1
                        );
                    }
                }
            }
        }
    }

    #[test]
    fn every_duration_is_a_prefix_with_fresh_material_in_reserve() {
        for stage in 0..level_count() {
            let keys = allowed_keys(stage);
            let mut shorter = String::new();
            for minutes in [1, 3, 5, 10, 11] {
                let text = exam_text(stage, minutes);
                assert!(text.chars().count() >= minutes * CHARS_PER_MINUTE);
                assert!(text.starts_with(&shorter));
                assert!(text.chars().all(|c| c == '\n' || keys.contains(c)));
                assert!(!text.contains("\n\n") && !text.contains("  "));
                // Erkennt auch umsortierte Abschnitte und Kopien über Zeilengrenzen.
                let mut lines = HashSet::new();
                for line in text.lines() {
                    assert!(lines.insert(line), "Stufe {}: {line}", stage + 1);
                }
                let words: Vec<_> = text.split_whitespace().collect();
                let mut groups = HashSet::new();
                for group in words.windows(12) {
                    assert!(groups.insert(group), "Stufe {}: {group:?}", stage + 1);
                }
                shorter = text;
            }
        }
    }
}
