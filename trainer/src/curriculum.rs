use crate::Random;
use wasm_bindgen::prelude::*;

pub struct Level {
    pub added: &'static str,
    pub lines: &'static [&'static str],
}

// Ein Abschnitt pro Zeile. Ab ⇧ sind auch Großbuchstaben der Folgestufen erlaubt.
const LEVELS: &[Level] = &[
    Level {
        added: "fj ",
        lines: &[
            "fj jf fj jf ff jj fjf jfj fj",
            "ff jj fj jf jff fjj ffj jjf",
            "fjf jfj fjj jff ff jj jf fj",
            "jfj fjf jjf ffj jf fj jj ff",
            "fj jf jj ff fjfj jfjf fj jf",
            "jf fj jfj fjf jffj fjjf jf fj",
            "ffj jjf fjj jff fj jf ff jj",
            "jj ff jf fj jjff ffjj jf fj",
        ],
    },
    Level {
        added: "dk",
        lines: &[
            "fd jk df kj dfd kjk dk kd fj",
            "dk kd dd kk dkd kdk fd jk dk",
            "dfd jkj fdf kjk dk jf kd fj",
            "df jk kj fd dkk kdd fj dk jf",
            "fdj jkf dkj kdf df kj fj kd",
            "jk fd kd dk kjk dfd kd jf dk",
            "dd kk dk kd fdk jkd df jk fj",
            "dkf kdj fjd jfk dd jf kk fj",
        ],
    },
    Level {
        added: "sl",
        lines: &[
            "ds kl sd lk sl ls sds lkl fj",
            "fds jkl sdf lkj sl dk ls fj",
            "sl ls ss ll sld lsk fd jk sl",
            "dsd klk sdf lkj sk ld fj ls",
            "fsf jlj df jk sl ls fds jkl",
            "lsd skl fd jl slk lsd ds lk",
            "sdf jkl lkj fds ds kl ls sl",
            "sk ld sf lj sds lkl ds kl sl",
        ],
    },
    Level {
        added: "aö",
        lines: &[
            "asdf jklö asa löl da ja öl öd",
            "da ja das als lass das öl da",
            "öl fass das öl das fass",
            "aal saal fall falls las lass",
            "öl ölfass das fass das ölfass",
            "fall fass lass das fass da",
            "asa löl asdf jklö das öl da ja",
            "das als falls da ja lass das",
        ],
    },
    Level {
        added: "gh",
        lines: &[
            "fgf jhj glas hals das glas",
            "das glas das fass das öl",
            "lag sag sah half las lass",
            "sag ja lass das glas da",
            "das glas das öl das ölfass",
            "ada sah das glas",
            "ghg hgh lag sag sah half",
            "ada half klaas",
        ],
    },
    Level {
        added: "ei",
        lines: &[
            "ded kik eis igel seife gleis",
            "die seife lag da",
            "eis glas seide igel see segel",
            "die idee die seife das siegel",
            "ida las die sage leise",
            "lea sah das helle segel",
            "die igel die fliege die seife",
            "das glas das eis die fliege",
        ],
    },
    Level {
        added: "⇧",
        lines: &[
            "Ida las die Sage leise",
            "Lea sah das helle Segel",
            "Das Eis gefiel Elias",
            "Ida las jedes Lied",
            "Lea half Ida",
            "Jella sah jedes Segel",
            "Elke las die Sage",
            "Ida sah die Fliege",
            "Die Sage gefiel Lea",
            "Elias sah das Eis",
            "Ida gefiel die Seide",
            "Lea sah das Glas",
            "Elias las die Sage",
            "Ada sah das Segel",
            "Hedi half Ida",
            "Jella las leise",
            "Kai sah die Igel",
            "Das Eis lag da",
        ],
    },
    Level {
        added: "nr",
        lines: &[
            "Nina fand einen Ring",
            "Lena sah drei Igel",
            "In der Halle sind drei Igel",
            "Ein Igel lief ins Gras",
            "Der Regen fiel in den See",
            "Ein Hase lief in das Feld",
            "Lena las eine lange Sage",
            "Die Ringe lagen in der Halle",
        ],
    },
    Level {
        added: "tu",
        lines: &[
            "Der Igel ruht unter der Tanne",
            "Ida findet eine alte Truhe",
            "Unser Hund rennt ins Haus",
            "In der Truhe liegt ein Seil",
            "Ein guter Rat hilft uns allen",
            "Der Hund rennt hinter uns her",
            "Unter der Erde liegt ein Stein",
            "Heute ist es still auf der Insel",
        ],
    },
    Level {
        added: "mc",
        lines: &[
            "Im Garten raschelt ein Tier",
            "Alice sucht im Sand nach Muscheln",
            "Im Schilf ruft eine Ente",
            "Clara sammelt Muscheln am Meer",
            "Hinter dem Haus summen Hummeln",
            "Ein Licht scheint ins Haus",
            "Im Garten riecht es nach Heu",
            "Im Tal hallt ein Ruf nach",
            "Ein Hund schnarcht im Haus",
        ],
    },
    Level {
        added: "wb",
        lines: &[
            "Wir schreiben einen Brief",
            "Ben wartet hinter der Schule",
            "Im Wald wachsen wilde Beeren",
            "Der Wind hebt ein Blatt an",
            "Wir bauen eine Stadt im Sand",
            "Am Abend wird der Himmel blau",
            "Wir lesen das Buch am Abend",
            "Ben will heute schwimmen gehen",
        ],
    },
    Level {
        added: "ov",
        lines: &[
            "Vor dem Tor liegt ein Ball",
            "Oma liest uns die Geschichte vor",
            "Vom Dach rinnt das Wasser",
            "Bob wirft den Ball von unten",
            "Vier Boote liegen im Hafen",
            "Vor der Schule wartet ein Bus",
            "Wir kommen noch vor acht an",
            "Der Vogel fliegt hoch hinaus",
            "Bob holt sein Rad vom Bahnhof",
        ],
    },
    Level {
        added: "pz",
        lines: &[
            "Zwei Spatzen sitzen am Fenster",
            "Auf dem Platz spielt eine Band",
            "Paul zeigt uns seine neue App",
            "Im Zoo taucht ein Pinguin ab",
            "Die Katze springt auf das Sofa",
            "Am Ziel wartet schon der Pokal",
            "Wir zeichnen den Plan zu zweit",
            "Der Zug stoppt am Bahnsteig",
        ],
    },
    Level {
        added: "äü",
        lines: &[
            "Über den Dächern kreist ein Falke",
            "Die Brücke führt über den Bach",
            "Am frühen Morgen kräht der Hahn",
            "Im Garten blühen die Bäume",
            "Zwei Schüler zählen die Räder",
            "Der Schlüssel hängt an der Tür",
            "Die Äpfel sind reif für die Ernte",
            "Wir üben für das nächste Spiel",
        ],
    },
    Level {
        added: "qxyß",
        lines: &[
            "Max und Yannik lösen ein Quiz",
            "Ein Fuchs quert die Straße",
            "Yasmin übt auf dem Xylofon",
            "Max gießt die Blumen im Hof",
            "Die Quelle liegt am Waldrand",
            "Yannik fährt mit dem Taxi",
            "Ein Floß treibt quer im Fluss",
            "Max und Yasmin spielen draußen",
            "Alex übt mit dem Hockeyteam",
            "Der Luchs läuft quer zum Weg",
        ],
    },
    Level {
        added: ".,!?-",
        lines: &[
            "Schach! Wie rettet Bob den König?",
            "Alice prüft, wer am Zug ist.",
            "Wer kennt die E-Mail-Adresse?",
            "Achtung, der Bus fährt gleich!",
            "Die Klasse löst ein Mathe-Quiz.",
            "Halt! Hast du den Schlüssel?",
            "Wir teilen uns das Eis, okay?",
            "Das U-Bahn-Ticket gilt heute.",
        ],
    },
    Level {
        added: "12345",
        lines: &[
            "In 5 Kisten liegen je 12 Äpfel.",
            "Am 23. Mai starten 14 Teams.",
            "Wir teilen 24 Karten durch 3.",
            "Bus 15 fährt in 2 Minuten ab.",
            "Zum Fest kommen 35 Gäste.",
            "Nach 4 Runden steht es 3 zu 2.",
            "In Reihe 4 sind 5 Plätze frei.",
            "Der Film beginnt um 14 Uhr.",
        ],
    },
    Level {
        added: "67890",
        lines: &[
            "Um 8 Uhr startet der Bus 67.",
            "Gleis 9 ist ab 10 Uhr gesperrt.",
            "Am 6. Juni kommen 80 Gäste.",
            "Team Blau gewinnt mit 9 zu 7.",
            "Das Buch hat 196 Seiten.",
            "Heute fehlen 8 von 30 Schülern.",
            "Wir gehen 790 Meter zu Fuß.",
            "Der Pfad steigt auf 860 Meter.",
        ],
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

// Bei den ersten Griffen bleiben die Übungen auf der gewählten Stufe.
// Ab der Großschreibung eignen sich auch Sätze aus früheren Lernstufen.
pub fn practice_lines(stage: usize) -> Vec<&'static str> {
    let current = level(stage);
    let mut lines = current.lines.to_vec();
    if let Some(first) = LEVELS.iter().position(|l| l.added == "⇧") {
        for earlier in LEVELS.iter().take(stage).skip(first) {
            lines.extend_from_slice(earlier.lines);
        }
    }
    lines
}

const STORIES: &str = include_str!("../material/abschriften.txt");

// Schulklassen erhalten bei gleicher Stufe dieselbe Reihenfolge. Die Schreibzeit
// bestimmt nur die Länge. Zeilenwechsel markieren jeweils ein Leerzeichen.
#[wasm_bindgen]
pub fn exam_text(stage: usize, minutes: usize) -> String {
    let keys = allowed_keys(stage);
    let long_text = keys.contains('.');
    let mut passages = if long_text {
        STORIES
            .split("\n\n")
            .map(str::trim)
            .filter(|text| !text.is_empty() && text.chars().all(|c| keys.contains(c)))
            .collect::<Vec<_>>()
    } else {
        practice_lines(stage)
    };
    if passages.is_empty() {
        passages = level(stage).lines.to_vec();
    }
    let mut rng = Random(501);
    let mut text = String::new();
    let mut length = 0;
    let target = minutes.clamp(1, 10) * 950;
    while length < target {
        if !long_text {
            // Zu Beginn drei Zeilen der gewählten Stufe, danach gemischt.
            let start = if text.is_empty() {
                3.min(passages.len())
            } else {
                0
            };
            rng.shuffle(&mut passages[start..]);
            if text.ends_with(passages[0]) {
                passages.rotate_left(1);
            }
        }
        for passage in &passages {
            if !text.is_empty() {
                text.push(if long_text { ' ' } else { '\n' });
                length += 1;
            }
            text.push_str(passage);
            length += passage.chars().count();
            if length >= target {
                break;
            }
        }
    }
    text
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn all_material_uses_introduced_keys() {
        for (stage, level) in LEVELS.iter().enumerate() {
            let keys = allowed_keys(stage);
            for line in level.lines {
                assert!(!line.contains("  ") && line.trim() == *line);
                for c in line.chars() {
                    assert!(keys.contains(c), "Stufe {}: {c} in {line}", stage + 1);
                }
            }
        }
        let keys = allowed_keys(LEVELS.len() - 1);
        for c in STORIES.trim().chars() {
            assert!(c == '\n' || keys.contains(c), "Unbekanntes Zeichen: {c}");
        }
    }

    #[test]
    fn stories_last_ten_minutes_without_repetition() {
        for stage in 0..level_count() {
            if !allowed_keys(stage).contains('.') {
                continue;
            }
            let text = exam_text(stage, 10);
            for story in STORIES.trim().split("\n\n") {
                assert!(text.matches(story).count() <= 1);
            }
        }
    }

    #[test]
    fn timed_passages_fit_the_level_and_selected_duration() {
        for i in 0..level_count() {
            let keys = allowed_keys(i);
            let mut shorter = String::new();
            for minutes in [1, 3, 5, 10] {
                let text = exam_text(i, minutes);
                if !keys.contains('.') {
                    assert!(
                        text.lines()
                            .take(3)
                            .all(|line| level(i).lines.contains(&line))
                    );
                }
                assert!(text.chars().count() >= minutes * 950);
                assert!(text.starts_with(&shorter));
                assert!(text.replace('\n', " ").chars().all(|c| keys.contains(c)));
                assert!(text.lines().zip(text.lines().skip(1)).all(|(a, b)| a != b));
                shorter = text;
            }
        }
    }
}
