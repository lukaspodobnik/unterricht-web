use super::Action;
use wasm_bindgen::prelude::*;

pub struct Random(pub u32);

impl Random {
    fn next(&mut self) -> f64 {
        self.0 = self.0.wrapping_mul(1664525).wrapping_add(1013904223);
        f64::from(self.0) / 4294967296.0
    }

    pub fn index(&mut self, length: usize) -> usize {
        (self.next() * length as f64) as usize
    }
}

#[wasm_bindgen]
#[derive(Clone, Copy, Default, PartialEq, Debug)]
pub struct Circle {
    pub x: f64,
    pub y: f64,
    pub diameter: f64,
}

#[wasm_bindgen]
impl Circle {
    pub fn contains(&self, x: f64, y: f64) -> bool {
        (self.x - x).hypot(self.y - y) <= self.diameter / 2.0
    }
}

#[derive(Default)]
pub struct Layout {
    pub targets: Vec<Circle>,
    pub rings: Vec<Circle>,
}

impl Layout {
    pub fn new(width: f64, height: f64, level: usize, seed: u32, actions: &[Action]) -> Self {
        let mut random = Random(seed);
        let mut layout = Self::default();
        // Kleinster Durchmesser, Schrittweite, Ringzuschlag und Anteil der Felddiagonale.
        const LEVELS: [(f64, f64, f64, f64); 4] = [
            (84., 3., 36., 0.20),
            (62., 3., 26., 0.28),
            (44., 3., 18., 0.36),
            (32., 2., 12., 0.44),
        ];
        let (size, step, extra, distance) = LEVELS[level.min(LEVELS.len() - 1)];
        let mut previous = None;
        for &action in actions {
            let diameter = size + random.index(5) as f64 * step;
            let mut place = |diameter: f64, from: Option<Circle>| {
                let diameter = diameter.min(width.min(height) - 16.).max(1.);
                let edge = diameter / 2. + 8.;
                let point = |u: f64, v: f64| Circle {
                    x: edge + u * (width - 2. * edge),
                    y: edge + v * (height - 2. * edge),
                    diameter,
                };
                let Some(last) = from else {
                    return point(random.next(), random.next());
                };
                let minimum =
                    (width.hypot(height) * distance).max((last.diameter + diameter) / 2. + 16.);
                for _ in 0..24 {
                    let p = point(random.next(), random.next());
                    if (p.x - last.x).hypot(p.y - last.y) >= minimum {
                        return p;
                    }
                }
                // Auf schmalen Flächen bietet die gegenüberliegende Ecke am meisten Platz.
                point(
                    f64::from(last.x < width / 2.),
                    f64::from(last.y < height / 2.),
                )
            };
            let target = place(diameter, previous);
            let ring = if action == Action::Drag {
                place(diameter + extra, Some(target))
            } else {
                Circle::default()
            };
            layout.targets.push(target);
            layout.rings.push(ring);
            previous = Some(if action == Action::Drag { ring } else { target });
        }
        layout
    }
}
