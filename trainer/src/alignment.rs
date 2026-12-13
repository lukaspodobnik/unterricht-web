// Beim Zeitschreiben ist das Ende der bearbeiteten Vorlage unbekannt. Gesucht
// ist der Präfix mit dem kleinsten Levenshtein-Abstand zur gesamten Eingabe.
// Bei Gleichstand bevorzugen wir die Länge der Eingabe (Ersetzung vor Lücke).
pub fn align_prefix(source: &[char], typed: &[char]) -> Vec<u8> {
    let common = source.iter().zip(typed).take_while(|(a, b)| a == b).count();
    let mut steps = vec![b'='; common];
    let source = &source[common..];
    let typed = &typed[common..];
    if typed.is_empty() {
        return steps;
    }

    // Bei wenigen Fehlern genügt ein schmaler Streifen um die Diagonale.
    // Ein Pfad mit höchstens k Fehlern kann diesen Streifen nie verlassen.
    let mut limit = 8.max(typed.len().saturating_sub(source.len()));
    loop {
        if let Some(tail) = within_distance(source, typed, limit) {
            steps.extend(tail);
            return steps;
        }
        limit *= 2;
    }
}

fn within_distance(source: &[char], typed: &[char], limit: usize) -> Option<Vec<u8>> {
    let cols = source.len().min(typed.len() + limit) + 1;
    let width = cols.min(2 * limit + 1);
    let far = typed.len() + cols + limit;
    let mut prev = vec![far; cols];
    let mut row = vec![far; cols];
    // Nur ein Byte je erreichbarem Feld wird für den späteren Textvergleich behalten.
    let mut trace = vec![b'-'; (typed.len() + 1) * width];
    for (j, cell) in prev.iter_mut().take(limit + 1).enumerate() {
        *cell = j;
    }
    for (index, &actual) in typed.iter().enumerate() {
        let i = index + 1;
        let left = i.saturating_sub(limit);
        let right = (i + limit).min(cols - 1);
        if left > 0 {
            row[left - 1] = far;
        }
        for j in left..=right {
            let (mut cost, mut step) = (prev[j] + 1, b'+');
            if j > 0 {
                let same = source[j - 1] == actual;
                let diagonal = prev[j - 1] + usize::from(!same);
                if row[j - 1] + 1 < cost {
                    (cost, step) = (row[j - 1] + 1, b'-');
                }
                if diagonal <= cost {
                    (cost, step) = (diagonal, if same { b'=' } else { b'~' });
                }
            }
            row[j] = cost;
            trace[i * width + j - left] = step;
        }
        if right + 1 < cols {
            row[right + 1] = far;
        }
        std::mem::swap(&mut row, &mut prev);
    }

    let mut i = typed.len();
    let mut j = (i.saturating_sub(limit)..cols).min_by_key(|&j| (prev[j], j.abs_diff(i)))?;
    if prev[j] > limit {
        return None;
    }
    let mut steps = Vec::new();
    while i + j > 0 {
        let step = trace[i * width + j - i.saturating_sub(limit)];
        steps.push(step);
        if step != b'-' {
            i -= 1;
        }
        if step != b'+' {
            j -= 1;
        }
    }
    steps.reverse();
    Some(steps)
}
