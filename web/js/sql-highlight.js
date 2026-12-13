// Eine farbige, nicht bedienbare Textebene liegt hinter dem normalen Textfeld.
// Auswahl, Cursor, Zwischenablage und Rückgängig bleiben Sache des Browsers.
(() => {
  "use strict";
  const keywords = new Set(("SELECT FROM WHERE AND OR NOT AS DISTINCT ALL NULL IS IN LIKE BETWEEN " +
    "ORDER BY ASC DESC LIMIT OFFSET GROUP HAVING JOIN INNER LEFT RIGHT OUTER ON UNION EXCEPT INTERSECT " +
    "CASE WHEN THEN ELSE END EXISTS WITH RECURSIVE TRUE FALSE COUNT SUM AVG MIN MAX " +
    "CREATE TABLE PRIMARY KEY TEXT INTEGER STRICT INSERT INTO VALUES UPDATE SET").split(" "));

  function tokenize(source) {
    // Unvollständige Strings und Kommentare werden bereits beim Tippen gefärbt.
    const pattern = /--[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$)|'(?:''|[^'])*(?:'|$)|"(?:""|[^"])*(?:"|$)|`(?:``|[^`])*(?:`|$)|\[[^\]]*(?:\]|$)|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[\p{L}_][\p{L}\p{N}_]*|(?:<>|!=|<=|>=|[=<>+*/%-])|[^\p{L}\p{N}_'"`[=<>+*/%.-]+|./gu;
    return [...source.matchAll(pattern)].map(([text]) => {
      let kind = "";
      if (text.startsWith("--") || text.startsWith("/*")) kind = "comment";
      else if (text.startsWith("'")) kind = "string";
      else if (/^["`[]/.test(text)) kind = "identifier";
      else if (/^(?:\d|\.\d)/.test(text)) kind = "number";
      else if (keywords.has(text.toUpperCase())) kind = "keyword";
      else if (/^(?:<>|!=|<=|>=|[=<>+*/%-])$/.test(text)) kind = "operator";
      return { text, kind };
    });
  }

  function paint(target, source) {
    const fragment = document.createDocumentFragment();
    for (const { text, kind } of tokenize(source)) {
      if (kind) {
        const span = document.createElement("span");
        span.className = "sql-token-" + kind;
        span.textContent = text;
        fragment.append(span);
      } else fragment.append(document.createTextNode(text));
    }
    target.replaceChildren(fragment);
  }

  function bind(editor) {
    const wrapper = editor.closest(".sql-code-editor");
    if (!wrapper || wrapper.classList.contains("is-highlighted")) return;
    const mirror = wrapper.querySelector(".sql-highlight");
    const code = mirror.querySelector("code");
    function syncScroll() { mirror.scrollTop = editor.scrollTop; mirror.scrollLeft = editor.scrollLeft; }
    function update() { paint(code, editor.value + "\n"); syncScroll(); }
    editor.addEventListener("input", update);
    editor.addEventListener("scroll", syncScroll);
    update();
    wrapper.classList.add("is-highlighted");
  }

  function paintExample(code) {
    const sql = code.textContent;
    const change = code.dataset.sqlChange;
    const start = change ? sql.indexOf(change) : -1;
    if (start < 0) {
      paint(code, sql);
      return;
    }

    paint(code, sql.slice(0, start));
    const mark = document.createElement("mark");
    mark.className = "sql-change";
    paint(mark, change);
    const tail = document.createDocumentFragment();
    paint(tail, sql.slice(start + change.length));
    code.append(mark, tail);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { tokenize };
  } else {
    window.UWSQLHighlight = { paint, bind, tokenize };
    document.querySelectorAll("[data-sql-code]").forEach(paintExample);
  }
})();
