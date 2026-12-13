use crate::{DifficultKeys, Random, curriculum::allowed_keys};
use wasm_bindgen::prelude::*;

const ROUND_MS: u32 = 60_000;
// Zeit zwischen zwei Zeichen und Zeit bis zum unteren Rand, in Millisekunden.
const PACES: [(u32, u32); 4] = [(1800, 5200), (1100, 3800), (720, 2900), (350, 1700)];
const LANES: usize = 6;

struct Drop {
    letter: char,
    born: u32,
    lane: usize,
}

#[wasm_bindgen]
pub struct Rain {
    keys: Vec<char>,
    drops: Vec<Drop>,
    rng: Random,
    interval: u32,
    lifetime: u32,
    next_drop: u32,
    lane: usize,
    elapsed: u32,
    hits: usize,
    missed: usize,
    wrong: usize,
    difficult: DifficultKeys,
}

#[wasm_bindgen]
impl Rain {
    #[wasm_bindgen(constructor)]
    pub fn new(stage: usize, pace: usize, seed: u32) -> Self {
        let (interval, lifetime) = PACES[pace.min(PACES.len() - 1)];
        Self {
            keys: allowed_keys(stage).chars().collect(),
            drops: Vec::new(),
            rng: Random(seed),
            interval,
            lifetime,
            next_drop: 0,
            lane: seed as usize % LANES,
            elapsed: 0,
            hits: 0,
            missed: 0,
            wrong: 0,
            difficult: DifficultKeys::default(),
        }
    }

    pub fn advance(&mut self, elapsed_ms: u32) {
        self.elapsed = elapsed_ms.clamp(self.elapsed, ROUND_MS);
        // Jede erzeugte Aufgabe hat ihre volle Fallzeit, auch am Rundenende.
        while self.next_drop <= self.elapsed && self.next_drop + self.lifetime <= ROUND_MS {
            self.drops.push(Drop {
                letter: self.keys[self.rng.index(self.keys.len())],
                born: self.next_drop,
                lane: self.lane,
            });
            self.next_drop += self.interval;
            self.lane = (self.lane + 5) % LANES;
        }
        self.drops.retain(|drop| {
            let expired = self.elapsed - drop.born >= self.lifetime;
            if expired {
                self.missed += 1;
                self.difficult.record(drop.letter);
            }
            !expired
        });
    }

    pub fn press(&mut self, input: char) {
        if self.elapsed == ROUND_MS {
            return;
        }
        if let Some(index) = self.drops.iter().position(|drop| drop.letter == input) {
            self.drops.remove(index);
            self.hits += 1;
        } else {
            self.wrong += 1;
            if let Some(next) = self.drops.first() {
                self.difficult.record(next.letter);
            }
            if self.keys.contains(&input) {
                self.difficult.record(input);
            }
        }
    }
    pub fn remaining_ms(&self) -> u32 {
        ROUND_MS - self.elapsed
    }
    pub fn hits(&self) -> usize {
        self.hits
    }
    pub fn missed(&self) -> usize {
        self.missed
    }
    pub fn wrong(&self) -> usize {
        self.wrong
    }
    pub fn difficult_keys(&self) -> String {
        self.difficult.top()
    }
    pub fn count(&self) -> usize {
        self.drops.len()
    }
    pub fn letter(&self, index: usize) -> char {
        self.drops[index].letter
    }
    pub fn lane(&self, index: usize) -> usize {
        self.drops[index].lane
    }
    pub fn progress(&self, index: usize) -> f64 {
        f64::from(self.elapsed - self.drops[index].born) / f64::from(self.lifetime)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn extreme_has_a_shorter_interval_and_fall_time() {
        let mut rain = Rain::new(0, 3, 1);
        rain.advance(350);
        assert_eq!(rain.count(), 2);
        rain.advance(1700);
        assert_eq!(rain.missed(), 1);
    }

    #[test]
    fn clock_and_keystrokes_have_independent_counts() {
        let mut rain = Rain::new(0, 0, 1);
        rain.advance(0);
        rain.press('x');
        rain.press(rain.letter(0));
        rain.advance(90_000);
        assert_eq!(rain.remaining_ms(), 0);
        assert_eq!(rain.count(), 0);
        assert_eq!((rain.hits(), rain.wrong(), rain.missed()), (1, 1, 30));
        rain.advance(0);
        assert_eq!(rain.remaining_ms(), 0);
    }
}
