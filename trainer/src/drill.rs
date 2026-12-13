use crate::{
    DifficultKeys, Random,
    curriculum::{allowed_keys, level},
};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub struct Drill {
    text: Vec<char>,
    allowed: String,
    cursor: usize,
    first_try: usize,
    retry: bool,
    difficult: DifficultKeys,
}

#[wasm_bindgen]
impl Drill {
    #[wasm_bindgen(constructor)]
    pub fn new(stage: usize, focus: &str, seed: u32) -> Self {
        let keys = allowed_keys(stage);
        let sample = level(stage).sample;
        let focus: Vec<char> = focus.chars().filter(|&key| keys.contains(key)).collect();
        let targeted = !focus.is_empty();
        let mut pool = if targeted {
            focus
        } else {
            match level(stage).added {
                "⇧" => keys.chars().filter(|key| key.is_uppercase()).collect(),
                added => added.trim().chars().collect(),
            }
        };
        // Auch die Leertaste lässt sich zwischen zwei Buchstaben gezielt üben.
        if pool == [' '] {
            pool = vec!['f', ' ', 'j', ' '];
        }
        let mut rng = Random(seed);
        let mut groups = Vec::new();
        for group in 0..if targeted { 6 } else { 3 } {
            let mut letters = String::from(pool[group % pool.len()]);
            for _ in 0..2 {
                letters.push(pool[rng.index(pool.len())]);
            }
            groups.push(letters);
        }
        if !targeted {
            let words: Vec<_> = sample.split_whitespace().collect();
            let start = rng.index(words.len());
            groups.extend((0..4).map(|offset| words[(start + offset) % words.len()].to_owned()));
        }
        Self {
            allowed: keys,
            text: groups.join(" ").chars().collect(),
            cursor: 0,
            first_try: 0,
            retry: false,
            difficult: DifficultKeys::default(),
        }
    }

    pub fn text(&self) -> String {
        self.text.iter().collect()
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
    fn focused_drill_preserves_the_stage() {
        let drill = Drill::new(1, "kdü", 4);
        assert!(drill.text().chars().all(|c| "kd ".contains(c)));
        assert!(drill.text().contains('k') && drill.text().contains('d'));
    }
}
