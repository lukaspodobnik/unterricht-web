mod layout;

use layout::{Circle, Layout, Random};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Action {
    Single,
    Double,
    Drag,
}

#[wasm_bindgen]
#[derive(PartialEq, Eq, Debug)]
pub enum Feedback {
    Ignore,
    Miss,
    AwaitSecond,
    RetryDouble,
    MissedDrop,
    Hit,
}

const PER_ACTION: usize = 6;

#[wasm_bindgen]
pub struct Round {
    actions: Vec<Action>,
    seed: u32,
    level: usize,
    step: usize,
    retry: bool,
    waiting: bool,
    successes: [usize; 3],
    layout: Layout,
}

#[wasm_bindgen]
impl Round {
    #[wasm_bindgen(constructor)]
    pub fn new(level: usize, seed: u32, focus: Option<Action>) -> Self {
        // Jede Aktion kommt einmal pro Dreiergruppe vor. Keine Wiederholung an der Grenze.
        let mut actions = Vec::new();
        let mut random = Random(seed);
        if let Some(action) = focus {
            actions = vec![action; PER_ACTION];
        } else {
            for _ in 0..PER_ACTION {
                let mut group = [Action::Single, Action::Double, Action::Drag];
                group.swap(0, random.index(3));
                if actions.last() == Some(&group[0]) {
                    group.swap(0, 1 + random.index(2));
                }
                group.swap(1, 1 + random.index(2));
                actions.extend(group);
            }
        }
        Self {
            actions,
            seed: random.0,
            level,
            step: 0,
            retry: false,
            waiting: false,
            successes: [0; 3],
            layout: Layout::default(),
        }
    }

    pub fn standard_total() -> usize {
        3 * PER_ACTION
    }

    pub fn total(&self) -> usize {
        self.actions.len()
    }

    pub fn completed(&self) -> usize {
        self.step
    }

    pub fn action(&self) -> Option<Action> {
        self.actions.get(self.step).copied()
    }

    pub fn first_try(&self) -> usize {
        self.successes.iter().sum()
    }

    pub fn count(&self, action: Action) -> usize {
        self.actions.iter().filter(|&&a| a == action).count()
    }

    pub fn correct(&self, action: Action) -> usize {
        self.successes[action as usize]
    }

    pub fn difficult(&self) -> Option<Action> {
        [Action::Single, Action::Double, Action::Drag]
            .into_iter()
            .filter(|&a| self.count(a) > self.correct(a))
            .min_by_key(|&a| self.correct(a))
    }

    pub fn resize(&mut self, width: f64, height: f64) {
        self.interrupt();
        self.layout = Layout::new(width, height, self.level, self.seed, &self.actions);
    }

    pub fn target(&self) -> Circle {
        self.layout.targets[self.step]
    }

    pub fn ring(&self) -> Circle {
        self.layout.rings[self.step]
    }

    pub fn interrupt(&mut self) {
        self.waiting = false;
    }

    // Ein Aufruf pro abgeschlossener Mausgeste. Das Betriebssystem bestimmt das
    // Doppelklickintervall. Die erste Hälfte zählt noch nicht als Fehlversuch.
    pub fn release(&mut self, grabbed: bool, x: f64, y: f64, repeated: bool) -> Feedback {
        let Some(action) = self.action() else {
            return Feedback::Ignore;
        };
        let waiting = std::mem::take(&mut self.waiting);
        if !grabbed || (action != Action::Drag && !self.target().contains(x, y)) {
            // Der zweite Klick auf das vorige Ziel gehört nicht zum neuen Ziel.
            if repeated && !grabbed && !waiting {
                return Feedback::Ignore;
            }
            self.retry = true;
            return Feedback::Miss;
        }
        if action == Action::Double && !(waiting && repeated) {
            self.waiting = true;
            if waiting {
                self.retry = true;
                return Feedback::RetryDouble;
            }
            return Feedback::AwaitSecond;
        }
        if action == Action::Drag && !self.ring().contains(x, y) {
            self.retry = true;
            return Feedback::MissedDrop;
        }
        if !self.retry {
            self.successes[action as usize] += 1;
        }
        self.retry = false;
        self.step += 1;
        Feedback::Hit
    }
}
