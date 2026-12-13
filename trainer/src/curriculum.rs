use wasm_bindgen::prelude::*;

pub struct Level {
    pub added: &'static str,
    pub sample: &'static str,
}

// Jede Zeile ergänzt den bisherigen Zeichenvorrat. ⇧ führt die Großschreibung
// für alle bereits bekannten und später hinzukommenden Buchstaben ein.
const LEVELS: &[Level] = &[
    Level {
        added: "fj ",
        sample: "fj jf ff jj fjf jfj ffj jjf",
    },
    Level {
        added: "dk",
        sample: "dk kd fj dk fd jk dfd kjk jfk dfk",
    },
    Level {
        added: "sl",
        sample: "sl ls ds kl fds jkl skl lds fsl jds",
    },
    Level {
        added: "aö",
        sample: "da ja als das las saal falls lass fad",
    },
    Level {
        added: "gh",
        sample: "glas lag sah hag sag glas hals",
    },
    Level {
        added: "ei",
        sample: "die seife lag da sieh die igel gehe leise",
    },
    Level {
        added: "⇧",
        sample: "Ida sah das Glas Ida sah die Seife Lea las leise",
    },
    Level {
        added: "nr",
        sample: "In der Halle sind drei Igel Nina ging leise",
    },
    Level {
        added: "tu",
        sample: "Der alte Igel ruht unter einer Tanne",
    },
    Level {
        added: "mc",
        sample: "Im Garten raschelt es leise unter einem Strauch",
    },
    Level {
        added: "wb",
        sample: "Wir schreiben beide einen Brief an den Bruder",
    },
    Level {
        added: "ov",
        sample: "Vor dem Tor wartet Bob auf seinen Vater",
    },
    Level {
        added: "pz",
        sample: "Zwei Spatzen sitzen am offenen Fenster",
    },
    Level {
        added: "äü",
        sample: "Über den Dächern ziehen graue Wolken auf",
    },
    Level {
        added: "qxyß",
        sample: "Quer über die Straße fährt Max auf dem Rad zu Yannik",
    },
    Level {
        added: ".,!?-",
        sample: "Wer ist am Zug? Alice setzt den Springer, Bob den Turm. Schach! Bob denkt kurz nach. Dann zieht er den König zur Seite. Wie geht die Partie aus?",
    },
    Level {
        added: "12345",
        sample: "Am 14. Mai misst Bob 25 Liter Wasser ab. Alice braucht 3 Liter für das kleine Beet. Sie füllt den Rest in zwei Kannen. Reicht das Wasser für alle Pflanzen im Garten?",
    },
    Level {
        added: "67890",
        sample: "Um 9 Uhr sind es 18 Grad. Um 16 Uhr liest Alice 27 Grad ab. Bob trägt beide Werte in eine Tabelle ein. Wie warm wird es um 17 Uhr? Die Klasse vergleicht ihre Schätzungen mit der nächsten Messung.",
    },
];

pub fn level(index: usize) -> &'static Level {
    &LEVELS[index.min(LEVELS.len() - 1)]
}

#[wasm_bindgen]
pub fn level_count() -> usize {
    LEVELS.len()
}

#[wasm_bindgen]
pub fn level_label(index: usize) -> String {
    let added = level(index).added.trim();
    if added == "⇧" {
        return "Großschreibung".into();
    }
    added
        .chars()
        .map(|c| c.to_string())
        .collect::<Vec<_>>()
        .join(" · ")
}

// Bildschirmtastatur und Anschlagszählung verwenden dieselbe Tastenbelegung.
#[wasm_bindgen]
pub fn base_key(key: char) -> char {
    match key {
        '!' => '1',
        '?' => 'ß',
        other => other.to_lowercase().next().unwrap_or(other),
    }
}

pub fn allowed_keys(index: usize) -> String {
    let mut keys: String = LEVELS
        .iter()
        .take(index.saturating_add(1))
        .flat_map(|level| level.added.chars())
        .collect();
    if keys.contains('⇧') {
        keys.retain(|c| c != '⇧');
        let capitals: String = keys
            .chars()
            .filter(|c| c.is_lowercase() && *c != 'ß')
            .flat_map(char::to_uppercase)
            .collect();
        keys.push_str(&capitals);
    }
    keys
}

#[wasm_bindgen]
pub fn exam_text(index: usize, minutes: usize) -> String {
    let keys = allowed_keys(index);
    let level = level(index);
    let punctuated = keys.contains('.');
    let passages = include_str!("../material/abschriften.txt")
        .lines()
        .filter(|line| {
            !line.is_empty()
                && line.ends_with(['.', '?', '!']) == punctuated
                && line.chars().all(|c| keys.contains(c))
                && line.chars().any(char::is_uppercase) == keys.contains('A')
                && (keys.contains('A') || line.chars().any(|c| level.added.trim().contains(c)))
        });
    let bank: Vec<_> = std::iter::once(level.sample).chain(passages).collect();
    let target = minutes.clamp(1, 10) * 950;
    let mut text = String::new();
    let mut length = 0;
    for passage in bank.iter().cycle() {
        if !text.is_empty() {
            text.push(' ');
            length += 1;
        }
        text.push_str(passage);
        length += passage.chars().count();
        if length >= target {
            break;
        }
    }
    text
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn timed_passages_fit_the_level_and_selected_duration() {
        for i in 0..level_count() {
            let keys = allowed_keys(i);
            let mut shorter = String::new();
            for minutes in [1, 3, 5, 10] {
                let text = exam_text(i, minutes);
                assert!(text.chars().count() >= minutes * 950);
                assert!(text.starts_with(&shorter));
                assert!(text.chars().all(|c| keys.contains(c)));
                shorter = text;
            }
        }
    }

    #[test]
    fn every_template_uses_only_introduced_keys() {
        for (index, level) in LEVELS.iter().enumerate() {
            let keys = allowed_keys(index);
            for c in level.sample.chars() {
                assert!(keys.contains(c), "Stufe {}: {c}", index + 1);
            }
        }
    }
}
