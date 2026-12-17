# Maustrainer

**Beschlossen am 17.12.2026 einschließlich der Stufe Extrem.**

Unter „Trainer & Spiele“ üben Schüler mit der Maus am Schul-PC. Eine Runde mischt je sechs Einzelklicks, Doppelklicks und Ziehaufgaben. Farbe und Zeichen kennzeichnen jede Aktion. Leicht, Mittel, Schwer und Extrem verändern Zielgröße, Mindestabstand und Größe des Ablagerings. Alle Stufen bleiben ohne Zeitlimit.

Bei „Extrem“ messen die Ziele 32–40 px und die Ablageringe 44–52 px im Durchmesser. Der Abstand beträgt nach Möglichkeit mindestens 44 % der Spielfelddiagonale.

Fehlversuche lassen sich am selben Ziel korrigieren. Die Auswertung zählt Ersttreffer und bietet bei Bedarf sechs Wiederholungen der schwierigsten Aktion an. Der Stand gilt für die geöffnete Seite.

Nächster Schritt ist die Erprobung der Zielgrößen und der Doppelklicks am Schul-PC.

Die Rust-Tests laufen mit `cargo test --manifest-path maustrainer/Cargo.toml --locked`. Für den optionalen Browsertest mit Playwright und Chromium `MAUSTRAINER_URL` auf die lokale Trainerseite setzen und `node --test maustrainer/tests/browser.cjs` ausführen.
