---
id: db-einfuehrung
title: Einführung in Datenbanken
description: Grundbegriffe relationaler Datenbanken und eine erste SQL-Abfrage am Beispiel einer Schulbibliothek.
summary: Grundbegriffe, Tabellen und eine erste SQL-Abfrage.
course: informatik-09-ntg
area: datenbanken
order: 10
scripts:
  - js/main.js
navigation:
  - id: einstieg
    label: Schulbibliothek
  - id: begriffe
    label: Grundbegriffe
  - id: aufgabe
    label: Aufgabe 1
  - id: abfrage
    label: SQL-Abfrage
  - id: sicherung
    label: Sicherung
---

<section id="einstieg" class="lesson-section" aria-labelledby="einstieg-titel">
<h2 id="einstieg-titel">Eine Schulbibliothek</h2>

Du suchst in der Schulbibliothek ein Abenteuerbuch, das du heute ausleihen kannst. Angaben zu den Büchern sind in einer Datenbank gespeichert.

Hier siehst du einen kleinen Ausschnitt aus der Tabelle `Buch`:

<div class="table-scroll" role="region" aria-label="Bücher der Schulbibliothek" tabindex="0">
  <table>
    <caption>Tabelle <strong>Buch</strong> · Beispieldaten</caption>
    <thead>
      <tr><th scope="col">BuchID</th><th scope="col">Titel</th><th scope="col">Kategorie</th><th scope="col">Verfügbar</th></tr>
    </thead>
    <tbody>
      <tr><td class="identifier">101</td><td>Die Insel hinter dem Nebel</td><td>Abenteuer</td><td>ja</td></tr>
      <tr><td class="identifier">102</td><td>Unser Sonnensystem</td><td>Sachbuch</td><td>ja</td></tr>
      <tr><td class="identifier">103</td><td>Ein Sommer voller Rätsel</td><td>Abenteuer</td><td>nein</td></tr>
      <tr><td class="identifier">104</td><td>Wie Computer denken</td><td>Sachbuch</td><td>ja</td></tr>
    </tbody>
  </table>
</div>

<aside class="callout" aria-label="Denkimpuls">
  <p>Was müsste ein Programm leisten, wenn diese Tabelle 10.000 Bücher enthielte?</p>
</aside>

</section>

<section id="begriffe" class="lesson-section" aria-labelledby="begriffe-titel">
<h2 id="begriffe-titel">Grundbegriffe</h2>

Eine **Datenbank** ist eine strukturierte Sammlung zusammengehöriger Daten. Das **Datenbankmanagementsystem (DBMS)** ist die Software, mit der diese Daten gespeichert, abgefragt und verändert werden. Zusammen bilden sie ein **Datenbanksystem**.

In einer relationalen Datenbank werden Daten in Tabellen organisiert. Für den Aufbau einer Tabelle verwenden wir drei Begriffe:

<dl class="concept-list">
  <div><dt>Datensatz</dt><dd>Eine Zeile der Tabelle: beispielsweise alle Angaben zum Buch mit der <code>BuchID 101</code>.</dd></div>
  <div><dt>Attribut</dt><dd>Eine Eigenschaft, die eine Spalte beschreibt: beispielsweise <code>Titel</code> oder <code>Kategorie</code>.</dd></div>
  <div><dt>Attributwert</dt><dd>Der konkrete Wert in einer Zelle: beispielsweise <code>Abenteuer</code> als Kategorie eines Buchs.</dd></div>
</dl>

</section>

<section id="aufgabe" class="lesson-section" aria-labelledby="aufgabe-titel" data-task-id="db-tabellenbegriffe">
<h2 id="aufgabe-titel">Aufgabe 1: Tabellenbegriffe</h2>

<p id="arbeitsauftrag">Betrachte das Buch mit der <code>BuchID 103</code>. Beschreibe den Unterschied zwischen einem Datensatz, einem Attribut und einem Attributwert. Nenne zu jedem Begriff ein Beispiel aus der Tabelle.</p>

<form id="antwort-form" class="answer-form">
  <label for="db-tabellenbegriffe-antwort">Deine Antwort</label>
  <textarea id="db-tabellenbegriffe-antwort" name="db-tabellenbegriffe-antwort" rows="6" required aria-describedby="arbeitsauftrag antwort-hinweis" placeholder="Ein Datensatz ist …"></textarea>
  <p id="antwort-hinweis" class="field-hint">Deine Antwort wird noch nicht dauerhaft gespeichert.</p>
  <div class="form-actions">
    <button id="antwort-uebernehmen" type="submit" disabled>In die Sicherung übernehmen</button>
    <p id="antwort-status" class="form-status" role="status"></p>
  </div>
  <noscript><p>Zum Übernehmen deiner Antwort muss JavaScript im Browser aktiviert sein.</p></noscript>
</form>

<details class="hint">
  <summary>Hinweis</summary>
  <p>Gehe von groß nach klein: die ganze Zeile, die Eigenschaft einer Spalte und schließlich ein einzelner Wert.</p>
</details>

</section>

<section id="abfrage" class="lesson-section" aria-labelledby="abfrage-titel">
<h2 id="abfrage-titel">Eine SQL-Abfrage</h2>

„Wie heißen alle Abenteuerbücher?“ Mit der Datenbanksprache SQL lässt sich diese Frage so formulieren:

<figure class="query-example">
  <figcaption>SQL · Beispielabfrage</figcaption>
  <pre><code><span class="sql-keyword">SELECT</span> Titel
<span class="sql-keyword">FROM</span> Buch
<span class="sql-keyword">WHERE</span> Kategorie = <span class="sql-string">'Abenteuer'</span>;</code></pre>
</figure>

`FROM` benennt die Tabelle. `WHERE` legt die Bedingung fest. `SELECT` bestimmt, welche Spalten im Ergebnis erscheinen.

<details class="query-result">
  <summary>Ergebnistabelle</summary>
  <table>
    <caption>Ergebnis der Beispielabfrage</caption>
    <thead><tr><th scope="col">Titel</th></tr></thead>
    <tbody>
      <tr><td>Die Insel hinter dem Nebel</td></tr>
      <tr><td>Ein Sommer voller Rätsel</td></tr>
    </tbody>
  </table>
  <p>Die Verfügbarkeit spielt in dieser Abfrage noch keine Rolle. Deshalb erscheinen beide Abenteuerbücher.</p>
</details>

<p class="key-takeaway"><strong>Merke:</strong> Eine <code>SELECT</code>-Abfrage liefert eine Ergebnistabelle. Die Ausgangstabelle wird dabei nicht verändert.</p>

</section>

<section id="sicherung" class="lesson-section" aria-labelledby="sicherung-titel">
<h2 id="sicherung-titel">Sicherung</h2>

<div class="answer-preview">
  <h3>Aufgabe 1 · Tabellenbegriffe</h3>
  <p id="sicherung-leer" class="empty-answer">Hier erscheint deine Antwort, sobald du sie oben übernimmst.</p>
  <p id="sicherung-antwort" class="saved-answer" hidden></p>
  <p id="sicherung-hinweis" class="field-hint" hidden>Dies ist die zuletzt übernommene Fassung deiner Antwort.</p>
</div>

</section>
