use crate::{
    DifficultKeys,
    curriculum::{allowed_keys, base_key, exam_text},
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
pub fn assess(stage: usize, input: &str, seconds: f64) -> Assessment {
    let source: Vec<char> = exam_text(stage).chars().collect();
    let typed: Vec<char> = input.chars().collect();
    let keys = allowed_keys(stage);
    let steps = align(&source, &typed);
    let mut difficult = DifficultKeys::default();
    let (mut reference, mut answer) = (0, 0);
    let mut strokes = 0;
    for step in &steps {
        if matches!(step, '=' | '~') {
            let key = source[reference];
            strokes += 1 + usize::from(base_key(key) != key);
        }
        match step {
            '-' | '~' => difficult.record(source[reference]),
            '+' if keys.contains(typed[answer]) => difficult.record(typed[answer]),
            '+' if !source.is_empty() => difficult.record(source[reference.min(source.len() - 1)]),
            _ => {}
        }
        reference += usize::from(*step != '+');
        answer += usize::from(*step != '-');
    }
    let errors = steps.iter().filter(|step| **step != '=').count();
    Assessment {
        errors,
        strokes,
        per_minute: strokes as f64 * 60.0 / seconds.max(0.001),
        per_hundred: errors as f64 * 100.0 / source.len() as f64,
        alignment: steps.into_iter().collect(),
        difficult: difficult.top(),
    }
}

// Levenshtein mit Rückweg: nach einem fehlenden Zeichen sollen die folgenden
// Buchstaben wieder zur passenden Stelle der Vorlage gehören.
fn align(source: &[char], typed: &[char]) -> Vec<char> {
    let mut cost = vec![vec![0; typed.len() + 1]; source.len() + 1];
    for (j, cell) in cost[0].iter_mut().enumerate() {
        *cell = j;
    }
    for (i, &expected) in source.iter().enumerate() {
        cost[i + 1][0] = i + 1;
        for (j, &actual) in typed.iter().enumerate() {
            cost[i + 1][j + 1] = (cost[i][j] + usize::from(expected != actual))
                .min(cost[i][j + 1] + 1)
                .min(cost[i + 1][j] + 1);
        }
    }
    let (mut i, mut j) = (source.len(), typed.len());
    let mut steps = Vec::new();
    while i + j > 0 {
        if i > 0 && j > 0 {
            let same = source[i - 1] == typed[j - 1];
            if cost[i][j] == cost[i - 1][j - 1] + usize::from(!same) {
                steps.push(if same { '=' } else { '~' });
                i -= 1;
                j -= 1;
                continue;
            }
        }
        if i > 0 && cost[i][j] == cost[i - 1][j] + 1 {
            steps.push('-');
            i -= 1;
        } else {
            steps.push('+');
            j -= 1;
        }
    }
    steps.reverse();
    steps
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn missing_letter_does_not_shift_the_rest() {
        assert_eq!(
            align(&['H', 'a', 'u', 's'], &['H', 'u', 's']),
            vec!['=', '-', '=', '=']
        );
    }
    #[test]
    fn extra_letters_and_unfinished_text_do_not_inflate_speed() {
        let stage = 15;
        let text = exam_text(stage);
        let full = assess(stage, &text, 60.0);
        let extra = assess(stage, &(text + "xy"), 60.0);
        assert_eq!(extra.errors, 2);
        assert_eq!(extra.strokes, full.strokes);
        assert_eq!(assess(stage, "W", 60.0).strokes, 2);
    }

    #[test]
    fn strokes_and_unicode_error_rate() {
        let stage = 13;
        let text = exam_text(stage);
        let shortened = text.replacen('Ü', "", 1);
        let result = assess(stage, &shortened, 60.0);
        assert_eq!(result.errors, 1);
        let full = assess(stage, &text, 60.0);
        assert_eq!(full.per_minute, (text.chars().count() + 3) as f64);
        assert_eq!(result.per_minute, full.per_minute - 2.0);
        assert_eq!(result.per_hundred, 100.0 / text.chars().count() as f64);
        assert_eq!(result.difficult_keys(), "Ü");
        assert_eq!(assess(stage, &text, 60.0).errors, 0);
    }
}
