# SEO-Tagescheck für KMU

**[Tagescheck im Browser öffnen](https://duewiger.github.io/seo-tagescheck/)** · [Fiktive Beispieldaten](beispiel.csv)

Welche Seite braucht zuerst Arbeit? Der Tagescheck sortiert Ihre Seiten nach dem nächsten sinnvollen Prüfschritt. Er läuft ohne Konto und Internetverbindung.

## In drei Schritten

1. Laden Sie [index.html](index.html) herunter und öffnen Sie die Datei in einem aktuellen Browser. Mit **Fiktive Demo** können Sie die Auswertung ohne eigene Daten ausprobieren.
2. Wählen Sie in der Google Search Console unter **Leistung** den Bericht für die Suchergebnisse und dort **Seiten**. Verwenden Sie für alle Seiten dieselbe Suchart, dieselben Filter und denselben Zeitraum mit vollständigen Tagen.
3. Geben Sie je Seite einen kurzen Namen, Impressionen und Klicks ein. Wählen Sie **Prioritäten anzeigen**. Den Arbeitsplan können Sie drucken oder über den Druckdialog als PDF sichern.

Eine Impression zählt eine Einblendung in der Google-Suche. Klicks sind keine eindeutigen Besucher. Die Klickrate ist die Zahl der Klicks geteilt durch die Impressionen. Ohne Impressionen oder bei widersprüchlichen Werten bleibt die Rate offen.

**Anfragen sind optional.** Erfassen Sie nur echte, den Suchklicks dieser Seite zugeordnete Anfragen. Entfernen Sie Testfälle, Spam und doppelte CRM-Einträge. Eine leere Angabe bedeutet „unbekannt“. Tragen Sie 0 nur ein, wenn Sie den Weg tatsächlich messen und keine Anfrage zugeordnet wurde. Beachten Sie spätere Rückmeldungen zu früheren Klicks.

## CSV als Alternative

Die Datei [beispiel.csv](beispiel.csv) enthält ausschließlich fiktive Werte. Verwenden Sie sie als Vorlage für **CSV öffnen**. Ein unbearbeiteter Export der Search Console hat eine andere Spaltenfolge.

| Spalte | Inhalt |
|---|---|
| Seite | Eindeutiger Kurzname ohne Kundendaten, bis zu 54 Zeichen und höchstens 18 Zeichen pro Wort |
| Impressionen | Ganze Zahl ab 0 ohne Tausendertrennzeichen |
| Klicks | Ganze Zahl ab 0 ohne Tausendertrennzeichen |
| Anfragen | Ganze Zahl ab 0 oder leer |
| Indexstatus | Leer, Unbekannt, Indexiert, Nicht indexiert oder Nicht erreichbar |

Die erste Zeile enthält die Spaltennamen. Die letzten beiden Spalten oder nur die letzte können entfallen. Speichern Sie die Datei in UTF-8 mit Semikolon oder Komma als Trennzeichen. Eine Seite belegt eine Zeile. Zulässig sind bis zu 40 Seiten und 96 KB. Vorhandene Eingaben werden erst nach erfolgreicher Prüfung und Bestätigung ersetzt.

## Reihenfolge und Grenzen

Technische Hindernisse kommen zuerst. Danach folgen widersprüchliche Daten, offene Zuordnung, Klicks ohne Anfragen, Impressionen ohne Klicks und fehlende Sichtbarkeit. Seiten mit Anfragen folgen zuletzt. Innerhalb derselben Gruppe haben mehr Klicks Vorrang, dann mehr Impressionen. Bei Gleichstand bleibt die Eingabereihenfolge erhalten.

Der Status stammt aus Ihrer Eingabe. Das Werkzeug ruft keine Seite ab und prüft keine Google-Position. Es gibt keine Prognose zu Umsatz oder Erfolg. Prüfen Sie kleine Fallzahlen über einen längeren Zeitraum. Notieren Sie eine konkrete Änderung und vergleichen Sie danach gleich lange Zeiträume mit denselben Wochentagen und Filtern.

## Datenschutz und Technik

Alle Berechnungen laufen lokal. Einträge bleiben im Arbeitsspeicher der Seite. Das Werkzeug nutzt keine Cookies, keine Analyse und keinen Upload. Die beiden optionalen Produktlinks enthalten eine feste Kampagnenkennung. Ihre Eingaben werden nicht übertragen. Beim Abruf der Online-Version protokolliert [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) die IP-Adresse für Sicherheitszwecke.

Die einzelne HTML-Datei enthält Darstellung, Logik, das Duewiger-Signet und die Schrift Geist. Der bestehende Lizenzhinweis der Schrift steht vollständig am Ende der Datei. Für die Nutzung im Browser brauchen Sie keine Zusatzsoftware.

Öffnen Sie den Check über den Beitrag auf LinkedIn oder das Profil auf Agenturen.app, verweisen die zwei Produktlinks auf die jeweilige Kampagne. Die Seite erkennt nur die festen Zusätze `?quelle=linkedin` und `?quelle=agenturen`. Alle anderen Werte bleiben unberücksichtigt.

Die lokalen Tests verwenden fiktive Eingaben und die Standardbibliothek von Node.js. Führen Sie im Ordner der HTML-Datei `node --test tests/tagescheck.test.cjs` aus.

## Wenn Sie den Tagescheck in Ihren Betrieb integrieren möchten

Für bestehende Websites richtet Duewiger IT den [SEO-Agenten](https://duewiger.com/produkte/seo-agent/?utm_source=github&utm_medium=technical_resource&utm_campaign=seo_agent&utm_content=tagescheck) ein. Für einen Neuaufbau gibt es [SEO-Premium](https://duewiger.com/produkte/seo-premium/?utm_source=github&utm_medium=technical_resource&utm_campaign=seo_premium&utm_content=tagescheck) mit Wagtail CMS sowie SEO- und Blog-Agenten. Der Tagescheck steht unabhängig davon kostenlos zur Verfügung.

[Impressum](https://duewiger.com/impressum/) · [Datenschutz](https://duewiger.com/datenschutz/)
