use maustrainer::{Action::*, Feedback::*, Round};

#[test]
fn mixed_round_has_three_actions_in_each_group_and_no_repeats() {
    for seed in 0..100 {
        let mut round = Round::new(0, seed, None);
        round.resize(900., 320.);
        assert_eq!(round.total(), 18);
        assert_eq!(round.total(), Round::standard_total());
        let mut last = None;
        for _ in 0..6 {
            let mut seen = [false; 3];
            for _ in 0..3 {
                let action = round.action().unwrap();
                assert_ne!(last, Some(action));
                last = Some(action);
                seen[action as usize] = true;
                let goal = if action == Drag {
                    round.ring()
                } else {
                    round.target()
                };
                if action == Double {
                    assert_eq!(round.release(true, goal.x, goal.y, false), AwaitSecond);
                }
                assert_eq!(round.release(true, goal.x, goal.y, action == Double), Hit);
            }
            assert_eq!(seen, [true; 3]);
        }
        assert_eq!(round.first_try(), 18);
        assert_eq!(round.difficult(), None);
        assert_eq!(round.release(false, 0., 0., true), Ignore);
    }
}

#[test]
fn first_action_and_position_vary() {
    let mut seen = [false; 3];
    let mut positions = Vec::new();
    for seed in [0, 1000, 1500] {
        let mut round = Round::new(1, seed, None);
        round.resize(900., 330.);
        seen[round.action().unwrap() as usize] = true;
        assert!(!positions.contains(&round.target()));
        positions.push(round.target());
    }
    assert_eq!(seen, [true; 3]);
}

#[test]
fn miss_and_retry_only_cost_one_first_try() {
    let mut round = Round::new(1, 4, Some(Single));
    round.resize(860., 440.);
    let target = round.target();
    assert_eq!(round.release(false, 0., 0., false), Miss);
    assert_eq!(round.release(true, 0., 0., false), Miss);
    assert_eq!(round.completed(), 0);
    assert_eq!(round.target(), target);
    assert_eq!(round.release(true, target.x, target.y, false), Hit);
    assert_eq!(round.release(false, target.x, target.y, true), Ignore);
    let next = round.target();
    assert_eq!(round.release(true, next.x, next.y, false), Hit);
    assert_eq!(round.first_try(), 1);
    assert_eq!(round.total(), 6);
    assert_eq!(round.difficult(), Some(Single));
}

#[test]
fn double_needs_two_matching_clicks_and_respects_interruptions() {
    let mut round = Round::new(2, 0, Some(Double));
    round.resize(660., 290.);
    let p = round.target();
    assert_eq!(round.release(true, p.x, p.y, true), AwaitSecond);
    round.interrupt();
    assert_eq!(round.release(true, p.x, p.y, true), AwaitSecond);
    assert_eq!(round.release(true, p.x, p.y, false), RetryDouble);
    assert_eq!(round.completed(), 0);
    assert_eq!(round.release(true, p.x, p.y, true), Hit);
    assert_eq!(round.completed(), 1);
    assert_eq!(round.first_try(), 0);
}

#[test]
fn drag_needs_press_on_target_and_release_in_ring() {
    let mut round = Round::new(1, 2, Some(Drag));
    round.resize(620., 300.);
    let ring = round.ring();
    assert_eq!(round.release(false, ring.x, ring.y, false), Miss);
    assert_eq!(round.release(true, -20., 0., false), MissedDrop);
    assert_eq!(
        round.release(
            true,
            ring.x + 0.4 * ring.diameter,
            ring.y + 0.4 * ring.diameter,
            false
        ),
        MissedDrop
    );
    assert_eq!(round.completed(), 0);
    assert_eq!(round.release(true, ring.x, ring.y, false), Hit);
    assert_eq!(round.first_try(), 0);
}

#[test]
fn targets_fit_and_remain_separate_on_resize() {
    for (level, min, max, extra) in [
        (0, 84., 96., 36.),
        (1, 62., 74., 26.),
        (2, 44., 56., 18.),
        (3, 32., 40., 12.),
    ] {
        for seed in 0..100 {
            let mut round = Round::new(level, seed, Some(Drag));
            for _ in 0..round.total() {
                for (width, height) in [(208., 424.), (424., 270.), (864., 310.), (960., 500.)] {
                    round.resize(width, height);
                    let a = round.target();
                    let b = round.ring();
                    for c in [a, b] {
                        let r = c.diameter / 2.;
                        assert!(c.x >= r && c.x <= width - r && c.y >= r && c.y <= height - r);
                    }
                    assert!((a.x - b.x).hypot(a.y - b.y) > (a.diameter + b.diameter) / 2.);
                    assert!((min..=max).contains(&a.diameter));
                    assert_eq!(b.diameter, a.diameter + extra);
                }
                let ring = round.ring();
                assert_eq!(round.release(true, ring.x, ring.y, false), Hit);
            }
        }
    }
}

#[test]
fn extreme_distances_and_drop_tolerance() {
    for seed in 0..100 {
        let mut round = Round::new(3, seed, Some(Drag));
        let (width, height) = (960., 440.);
        round.resize(width, height);
        let minimum = width.hypot(height) * 0.44;
        let mut previous: Option<(f64, f64)> = None;
        for _ in 0..round.total() {
            let from = round.target();
            let to = round.ring();
            if let Some((x, y)) = previous {
                assert!((from.x - x).hypot(from.y - y) >= minimum);
            }
            assert!((from.x - to.x).hypot(from.y - to.y) >= minimum);
            let edge = to.x + to.diameter / 2.;
            assert_eq!(round.release(true, edge + 1., to.y, false), MissedDrop);
            assert_eq!(round.release(true, edge - 1., to.y, false), Hit);
            previous = Some((to.x, to.y));
        }
    }
}
