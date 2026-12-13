import { base_key } from "./wasm/zehnfingertrainer.js";

// Deutsche ISO-Tastatur. Jede Gruppe gehört einem Finger, von links nach rechts.
const rows = [
  ["^12", "3", "4", "56", "7", "8", "9", "0ß´"],
  ["q", "w", "e", "rt", "zu", "i", "o", "pü+"],
  ["a", "s", "d", "fg", "hj", "k", "l", "öä#"],
  ["<y", "x", "c", "vb", "nm", ",", ".", "-"],
];
const fingers = [
  "Linker kleiner Finger", "Linker Ringfinger", "Linker Mittelfinger", "Linker Zeigefinger",
  "Rechter Zeigefinger", "Rechter Mittelfinger", "Rechter Ringfinger", "Rechter kleiner Finger",
];

export function keyName(char) {
  return char === " " ? "Leertaste" : char;
}

export function createKeyboard(container) {
  const keys = new Map();
  function add(row, key, label, finger) {
    const cap = document.createElement("span");
    cap.className = "keycap";
    cap.textContent = label;
    if ("asdfjklö".includes(key) && key.length === 1) cap.classList.add("home-key");
    if (key === "f" || key === "j") cap.classList.add("locator");
    row.append(cap);
    keys.set(key, { cap, finger });
  }
  container.replaceChildren();
  rows.forEach((groups, rowIndex) => {
    const row = document.createElement("div");
    row.className = "key-row";
    container.append(row);
    if (rowIndex === 1) add(row, "Tab", "⇥");
    if (rowIndex === 2) add(row, "Caps", "⇪");
    if (rowIndex === 3) add(row, "ShiftLeft", "⇧", 0);
    groups.forEach((letters, finger) => {
      for (const letter of letters) {
        add(row, letter, letter === "ß" ? letter : letter.toUpperCase(), finger);
      }
    });
    if (rowIndex === 0) add(row, "Backspace", "⌫");
    if (rowIndex === 2) add(row, "Enter", "↵");
    if (rowIndex === 3) add(row, "ShiftRight", "⇧", 7);
  });
  const row = document.createElement("div");
  row.className = "key-row";
  container.append(row);
  add(row, " ", "Leertaste");

  return (target) => {
    for (const { cap } of keys.values()) cap.classList.remove("target-key", "shift-key");
    const base = base_key(target);
    const key = keys.get(base);
    if (!key) return "";
    key.cap.classList.add("target-key");
    if (base === " ") return "Daumen";
    if (base === target) return fingers[key.finger];
    const leftShift = key.finger >= 4;
    keys.get(leftShift ? "ShiftLeft" : "ShiftRight").cap.classList.add("shift-key");
    return fingers[key.finger] + (leftShift ? " · Umschalt links" : " · Umschalt rechts");
  };
}

export function typingKey(event) {
  return !event.isComposing && !event.ctrlKey && !event.metaKey && !event.altKey && Array.from(event.key).length === 1;
}
