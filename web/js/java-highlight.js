// Syntaxfarben für feste Java-Beispiele. Bestehende Ablaufmarkierungen bleiben erhalten.
(() => {
  "use strict";
  const keywords = new Set("boolean byte char double float int long short void String true false null if else while do for break continue return new class public private protected static final this extends super".split(" "));

  function tokenize(source) {
    const tokens = [];
    const pattern = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$]*|[=!<>]=|&&|\|\||\+\+|--|[+*/%=!<>-]/g;
    let position = 0;
    for (const match of source.matchAll(pattern)) {
      if (match.index > position) tokens.push({ text: source.slice(position, match.index) });
      const text = match[0];
      let kind;
      if (text.startsWith("//") || text.startsWith("/*")) kind = "comment";
      else if (/^["']/.test(text)) kind = "string";
      else if (/^\d/.test(text)) kind = "number";
      else if (keywords.has(text)) kind = "keyword";
      else if (/^[=!<>+*/%&|-]/.test(text)) kind = "operator";
      tokens.push({ text, kind });
      position = match.index + text.length;
    }
    if (position < source.length) tokens.push({ text: source.slice(position) });
    return tokens;
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { tokenize };
  if (typeof document === "undefined") return;

  for (const code of document.querySelectorAll("code[data-java]")) {
    const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement.closest(".java-token, [data-trace-start]")) nodes.push(walker.currentNode);
    }
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      for (const { text, kind } of tokenize(node.textContent)) {
        if (!kind) fragment.append(document.createTextNode(text));
        else {
          const span = document.createElement("span");
          span.className = `java-token java-${kind}`;
          span.textContent = text;
          fragment.append(span);
        }
      }
      node.replaceWith(fragment);
    }
  }
})();
