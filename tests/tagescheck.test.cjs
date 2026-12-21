"use strict";
// Only fictitious local inputs. Execute the exact logic embedded in the web page.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.resolve(__dirname, "..", file), "utf8");
const html = read("index.html");
const section = id => html.split('<script id="' + id + '">')[1].split("</script>")[0];
const logic = section("logic"), ui = section("ui");
const api = vm.runInNewContext(logic + "\nTagescheck", {}, {timeout: 2000});
const plain = data => JSON.parse(JSON.stringify(data));
const page = (...values) => api.prioritize([["Muster", ...values]])[0];
const csv = read("beispiel.csv");

test("Nur zwei bekannte Quellen ändern die festen Kampagnen, keine Werte werden durchgereicht", () => {
  for (const [search, source, medium] of [
    ["?quelle=agenturen", "agenturen", "directory"],
    ["?quelle=linkedin", "linkedin", "organic_social"],
    ["?quelle=linkedin&name=beispiel", "github", "technical_resource"],
    ["?quelle=unbekannt", "github", "technical_resource"],
    ["", "github", "technical_resource"]
  ]) {
    const links = Array.from(html.matchAll(/<a href="(https:\/\/duewiger\.com\/produkte\/[^"]+)"/g), match => ({href:match[1].replaceAll("&amp;","&")}));
    assert.equal(links.length,2);
    vm.runInNewContext(section("channel"), {URL,location:{search},document:{querySelectorAll:() => links}});
    for (const [i,slug] of ["seo-agent","seo-premium"].entries()) {
      assert.equal(links[i].href, "https://duewiger.com/produkte/"+slug+"/?utm_source="+source+"&utm_medium="+medium+"&utm_campaign="+slug.replace("-","_")+"&utm_content=tagescheck");
    }
  }
});

test("Die CSV entspricht genau der gekennzeichneten Demo", () => {
  const rows = api.parseCSV(csv);
  assert.deepEqual(plain(rows), plain(api.demo));
  assert.ok(rows.every(row => row[0].startsWith("Demo · ")));
  assert.deepEqual(plain(api.prioritize(rows).map(row => row.rank)), [1,3,4,5,7]);
});

test("Unbekannte Anfragen und eine gemessene Null unterscheiden sich", () => {
  const unknown = page("200", "10", "");
  const none = page("200", "10", "0");
  assert.equal(unknown.inquiries, null);
  assert.equal(none.inquiries, 0);
  assert.equal(unknown.title, "Herkunft festhalten");
  assert.equal(none.title, "Anfrageweg prüfen");
  assert.equal(none.rate, 5);
  assert.equal(page("3", "0", "0").rate, 0);
  assert.equal(page("0", "0").rate, null);
  assert.equal(page("30", "5", "1").title, "Anfragen auswerten");
});

test("Technische Befunde haben Vorrang, frühere Impressionen bleiben gültig", () => {
  const unavailable = page("13","3","1","Nicht erreichbar");
  assert.equal(unavailable.rank,0);
  assert.equal(page("13","3","1","Nicht indexiert").rank,1);
  assert.equal(page("0","0","","Indexiert").title,"Thema und interne Links prüfen");
  assert.equal(page("0","0","","Unbekannt").title,"Indexstatus nachsehen");
});

test("Bei widersprüchlichen Daten bleibt die Klickrate offen", () => {
  for (const result of [page("1","2"), page("0","1"), page("25","0","2")]) {
    assert.equal(result.title, "Daten abgleichen");
    assert.equal(result.rate,null);
  }
});

test("Innerhalb eines Befunds zählen Klicks, Impressionen und Eingabereihenfolge", () => {
  const rows = [["A","100","3","0"], ["B","4","4","0"], ["C","100","3","0"], ["D","500","3","0"]];
  const original = plain(rows);
  assert.deepEqual(plain(api.prioritize(rows).map(p=>p.name)), ["B","D","A","C"]);
  assert.deepEqual(rows,original);
});

test("Keine negativen, gebrochenen, formatierten oder leeren Pflichtwerte", () => {
  for (const number of ["", " ", "01.34", "0,2", "-1", "3e2", "1 000", "1.000", "12a", "1234567890123"]) {
    assert.throws(() => page(number,"1"), /Impressionen/);
    assert.throws(() => page("4",number), /Klicks/);
  }
  assert.throws(() => page("6","2","-4"), /Anfragen/);
  assert.throws(() => page("6","2","","Online"), /Status/);
  assert.throws(() => api.prioritize([["", "0","0"]]), /Namen/);
  assert.throws(() => api.prioritize([["Sommer Dach","0","0"],[" sommer  DACH ","1","0"]]), /schon/);
});

test("UTF-8, leere Werte, Anführungszeichen und optionale Spalten", () => {
  const parsed = api.parseCSV('\uFEFFSeite,Impressionen,Klicks\r\n"Hilfe, ""Änderung""",48,2\r\n');
  assert.deepEqual(plain(parsed), [['Hilfe, "Änderung"',"48","2","","Unbekannt"]]);
  assert.deepEqual(plain(api.parseCSV("Seite;Impressionen;Klicks;Anfragen\nA;20;1;0")),
    [["A","20","1","0","Unbekannt"]]);
  assert.equal(api.parseCSV("Seite;Impressionen;Klicks;Anfragen;Indexstatus\nA;1;0;;indexiert")[0][4], "Indexiert");
});

test("Ungültige CSVs werden als Ganzes zurückgewiesen", () => {
  const head = "Seite;Impressionen;Klicks\n";
  for (const source of ["", head, "A;B;C\nA;1;0", head+"A;4", head+'A;"1;4', head+'A;"2"a;2',
                        head+"A;1;0\nA;1;0", head+"A;1;0;1", head+"A;1;0\u0000", "x".repeat(api.maxBytes+1)]) {
    assert.throws(() => api.parseCSV(source));
  }
  const rows = Array.from({length:api.maxRows},(_,i) => "Demo " + i + ";0;0");
  assert.equal(api.parseCSV(head+rows.join("\n")).length, api.maxRows);
  assert.throws(() => api.parseCSV(head+rows.join("\n")+"\nMehr;0;0"));
});

test("Zwei feste Produktlinks und drei Anbieter- und Datenschutzhinweise", () => {
  const urls = Array.from(html.matchAll(/<a href="(https:[^"]+)"/g), match => match[1].replaceAll("&amp;","&"));
  assert.deepEqual(urls, ["seo-agent","seo-premium"].map(slug =>
    "https://duewiger.com/produkte/" + slug + "/?utm_source=github&utm_medium=technical_resource&utm_campaign=" +
    slug.replace("-","_") + "&utm_content=tagescheck").concat([
      "https://duewiger.com/impressum/", "https://duewiger.com/datenschutz/",
      "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
    ]));
  for (const price of ["520 € brutto einmalig","1.470 € brutto einmalig"]) assert.ok(html.includes(price));
  assert.match(html,/Laufende Anbieter- und Nutzungskosten kommen separat hinzu/);
});

test("Lokale Ressourcen, keine dynamischen HTML-Inhalte oder Datenschnittstellen", () => {
  new vm.Script(ui);
  assert.match(html,/connect-src 'none'/);
  assert.match(html,/form-action 'none'/);
  assert.match(html,/data:font\/woff2;base64,/);
  assert.match(html,/SIL OPEN FONT LICENSE/i);
  assert.match(html,/data:image\/webp;base64,/);
  assert.doesNotMatch(html,/<(?:script|img|iframe|link)\b[^>]+(?:src|href)="https?:/i);
  assert.doesNotMatch(logic+ui,/\b(fetch|sendBeacon|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|innerHTML|insertAdjacentHTML|eval|cookie)\b/);
  assert.equal(api.prioritize([["<b>Probe</b>","4","0"]])[0].name,"<b>Probe</b>");
});
