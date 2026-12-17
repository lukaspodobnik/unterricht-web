mod text;

use crate::{
    DifficultKeys,
    alignment::align_prefix,
    curriculum::{allowed_keys, base_key},
};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub struct Assessment {
    pub errors: usize,
    pub strokes: usize,
    pub per_minute: f64,
    pub per_hundred: f64,
    alignment: String,
    difficult: String,
}

#[wasm_bindgen]
impl Assessment {
    // Ein Schritt je Zeichen im Vergleich: gleich, ersetzt, fehlt, zusätzlich.
    pub fn alignment(&self) -> String {
        self.alignment.clone()
    }
    pub fn difficult_keys(&self) -> String {
        self.difficult.clone()
    }
}

#[wasm_bindgen]
pub fn assess(stage: usize, sample: &str, input: &str, seconds: f64) -> Assessment {
    let source: Vec<char> = sample.chars().collect();
    let typed: Vec<char> = input.chars().collect();
    let keys = allowed_keys(stage);
    let steps = align_prefix(&source, &typed);
    let mut difficult = DifficultKeys::default();
    let (mut reference, mut answer) = (0, 0);
    let mut strokes = 0;
    for step in &steps {
        if matches!(step, b'=' | b'~') {
            let key = source[reference];
            strokes += 1 + usize::from(base_key(key) != key);
        }
        match step {
            b'-' | b'~' => difficult.record(source[reference]),
            b'+' if keys.contains(typed[answer]) => difficult.record(typed[answer]),
            b'+' if !source.is_empty() => difficult.record(source[reference.min(source.len() - 1)]),
            _ => {}
        }
        reference += usize::from(*step != b'+');
        answer += usize::from(*step != b'-');
    }
    let errors = steps.iter().filter(|step| **step != b'=').count();
    Assessment {
        errors,
        strokes,
        per_minute: strokes as f64 * 60.0 / seconds.max(0.001),
        per_hundred: errors as f64 * 100.0 / reference.max(1) as f64,
        alignment: String::from_utf8(steps).expect("ASCII-Operationen"),
        difficult: difficult.top(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn timed_exam_scores_only_the_attempted_prefix() {
        let sample = "Ein Haus am Bach";
        let result = assess(17, sample, "Ein Hus", 60.0);
        assert_eq!(result.errors, 1);
        assert_eq!(result.strokes, 9);
        assert_eq!(result.per_hundred, 12.5);
        assert_eq!(result.alignment(), "=====-==");
        assert_eq!(result.difficult_keys(), "a");
        let empty = assess(17, sample, "", 60.0);
        assert_eq!((empty.strokes, empty.errors, empty.per_minute), (0, 0, 0.0));
        assert!(empty.alignment().is_empty());
    }
    #[test]
    fn additions_substitutions_and_unicode() {
        let result = assess(17, "Über die Brücke", "Übber diz", 180.0);
        assert_eq!((result.strokes, result.errors), (9, 2));
        assert_eq!(result.per_minute, 3.0);
        assert_eq!(result.per_hundred, 25.0);
    }
    #[test]
    fn long_test_recovers_after_a_skipped_sentence() {
        let tail = "Dann schrieb Alice weiter. ".repeat(190)
            + "Zuletzt verglich sie alles mit ihrem Heft und legte den Stift auf den Tisch. ";
        let skipped = "Der ausgelassene Satz. ";
        let text = format!("Start {skipped}{tail}Ende.");
        let typed = format!("Start {tail}");
        let result = assess(17, &text, &typed, 600.0);
        assert_eq!(result.errors, skipped.chars().count());
        assert_eq!(
            result.alignment().chars().filter(|&s| s != '+').count(),
            text.chars().count() - 5
        );
    }
}
