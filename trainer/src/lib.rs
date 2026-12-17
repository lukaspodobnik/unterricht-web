mod alignment;
mod curriculum;
mod drill;
mod exam;
mod rain;

use std::collections::BTreeMap;

// Wiederholbare Runden in Tests. Der Browser liefert je Runde einen neuen Startwert.
struct Random(u32);

impl Random {
    fn shuffle<T>(&mut self, values: &mut [T]) {
        for end in (1..values.len()).rev() {
            values.swap(end, self.index(end + 1));
        }
    }

    fn index(&mut self, length: usize) -> usize {
        self.0 = self.0.wrapping_mul(1664525).wrapping_add(1013904223);
        ((u64::from(self.0) * length as u64) >> 32) as usize
    }
}

#[derive(Default)]
struct DifficultKeys(BTreeMap<char, usize>);

impl DifficultKeys {
    fn record(&mut self, key: char) {
        *self.0.entry(key).or_default() += 1;
    }

    fn top(&self) -> String {
        let mut keys: Vec<_> = self.0.iter().collect();
        keys.sort_by_key(|&(key, count)| (std::cmp::Reverse(*count), *key));
        keys.into_iter().take(3).map(|(key, _)| *key).collect()
    }
}
