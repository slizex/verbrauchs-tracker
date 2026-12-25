# Änderungen an AllTrack

Versionsnummer: **Hauptzahl** = großer Umbau · **Mitte** = neue Funktionen · **hinten** = Korrekturen.
Die aktuelle Nummer steht in der App unter *Mehr → Über AllTrack* (`APP_VERSION` in `index.html`).

## 8.1.0 – 25.12.2026

**Das Haus-Design ist ab Werk an.**
- Ausschalten geht unter *Mehr → Darstellung*: ein Verwalter für den ganzen Haushalt, jeder für sich.
- Wer es für sich schon abgestellt hatte, bleibt beim bisherigen Design.

**Vergleich mit dem Vorjahr bei gleichem Wetter.**
- Ein kalter Monat zählt nicht mehr als Mehrverbrauch: *Bei gleichem Wetter 8 % mehr Strom als im Januar 2026*. Auch das Licht
  in den Zimmern, das Album und die Warnung bei hohem Verbrauch richten sich danach.
- Die Monatswerte kommen vom Deutschen Wetterdienst, je Bundesland. Die Datenbank holt sie für alle Länder auf einmal; aus dem
  Haushalt geht dabei nichts nach außen.
- Umgerechnet wird nur, wo der Verbrauch wirklich am Wetter hängt, und nur in Monaten mit Heizbedarf. Sonst bleibt der einfache
  Vergleich.

**Heizen mit Strom oder Gas.**
- Wer mit beidem heizt, sieht im Haus eine Karte mit den Heizkosten der letzten zwölf Monate und was gerade günstiger ist. Ein
  Tipp zeigt, was eine kWh Wärme heute und nach der nächsten Preisänderung kostet.

**Prognose mit Spanne.**
- *Rund +150 €, je nach Winter 50 bis 250 €* statt eines Betrags auf den Cent. Die Spanne kommt daraus, wie weit frühere
  Prognosen danebenlagen.
- Grundlage ist derselbe Monat des letzten Jahres. Das ältere Jahr lag rückblickend oft daneben.

**Weniger Hinweise.**
- Höchstens drei auf einmal, das Dringendste zuerst. Beobachtungen wie *weniger als sonst* stehen nur noch im Zimmer.
- Einen Hinweis mit Frist blendet erst eine Rückfrage aus.

**Vertrags-Check.**
- Laufzeit, Kündigungsfrist und Beginn in drei kurzen Fragen, auch per Foto vom Vertrag. Danach erinnert AllTrack rechtzeitig.
  Ist die Frist unbekannt, rechnet AllTrack vorsichtig mit einem Monat und sagt das.

**„Mehr“ ist kürzer.**
- Acht Einträge statt fünfzehn. *Konto* zeigt E-Mail, Abmelden und die angemeldeten Geräte. Haushalt wechseln, Mitglieder und
  Bereiche stehen unter dem Haushalt.
- Die Genauigkeit der KI stellt niemand mehr ein. Fehlt nach dem Lesen etwas Wichtiges, liest AllTrack von selbst genauer nach.

**Im Hintergrund**
- Fehler in der App landen im Fehlerprotokoll, auch vom Handy.
- Wird ein Konto gelöscht, bleiben die Ablesungen, die es im Haushalt eingetragen hat.
- Die monatliche Sicherung enthält auch den Aufbau der Datenbank.

## 8.0.1 – 25.12.2026

- *Haus-Design:* Der Briefkasten ist größer und postgelb, mit Briefumschlag und roter Zahl. So fällt er zu jeder Tages- und
  Jahreszeit auf.
- Briefe im geöffneten Briefkasten haben wieder Abstand zum Rand. Text und Streifen berührten sich fast.
- Ohne neue Post ist die Fahne eingeklappt. Die kleinen Nachbarhäuser im Hintergrund sind weg.

## 8.0.0 – 24.12.2026

**Ein zweites Design zum Einschalten: das Haus.**
- Unter *Mehr → Darstellung* schaltet ein Verwalter das *Haus-Design* für den ganzen Haushalt ein. Wer lieber beim bisherigen
  bleibt, stellt das dort nur für sich ab. Ohne Einschalten ändert sich nichts.
- **Das Haus ist die Startseite.** Lampe, Badewanne und Ofen zeigen, ob ihr mehr oder weniger verbraucht als im selben Monat des
  Vorjahres. Das Wetter zeigt die Prognose zur Abrechnung. Die Zahlen stehen immer darunter.
- **Zimmer statt Seiten.** Ein Tipp aufs Zimmer zeigt Saldo, Prognose und Verlauf. Mit dem Finger über die Balken geht es durch die
  Monate, Licht und Fenster gehen mit. Darunter liegen Monate, Vertrag, Abrechnungen und Dokumente in einer Kommode.
- **Unter dem Dach** stehen Saldo, Abschlag und Anbieter je Bereich, dazu das Jahresalbum mit einer Karte je Monat.
- **Ablesen mit Zählwerk.** Der erwartete Stand ist blass voreingestellt: Walzen drehen, tippen, Foto oder *Stimmt genau*. Kosten
  und Licht reagieren sofort.
- **Briefkasten** für Hinweise. Das Wichtigste zu Geld und Fristen steht immer sichtbar unter dem Haus.
- Die ganze App nimmt die Farbe des Himmels an: Morgen, Tag, Abend und Nacht. *Hell* und *Dunkel* lassen sich weiter fest wählen.
- Am Rechner und am quer gehaltenen Handy steht das Haus links, die Seite rechts.
- Klappt das neue Design auf einem Gerät nicht, erscheint sofort das bisherige.

**Neues App-Symbol.** In der Android-App kommt es mit der nächsten App-Version, auf dem iPhone nach erneutem Hinzufügen zum
Startbildschirm.

## 7.17.1 – 24.12.2026

- *Abmelden* gilt nur noch für das Gerät, an dem du gerade bist. Bisher waren danach alle Geräte abgemeldet, auch in All-Home.
  Andere Geräte meldest du unter *Mehr → Angemeldete Geräte* ab. Im selben Browser teilen sich AllTrack und All-Home weiterhin
  eine Anmeldung.
- *Abmelden* klappt auch ohne Internet, wenn die letzte Verbindung länger als eine Stunde her ist. Bisher passierte dann nichts.

## 7.17.0 – 24.12.2026

**Die Prognose steht fest auf der Startseite.**
- Unter dem Saldo steht jetzt immer *Prognose zur Abrechnung*, in der Aufteilung darunter je Bereich mit dem Monat der
  Abrechnung. Bisher war die Prognose ein Hinweis, der nach dem Wegwischen fehlte.
- Sie bleibt auch in den Monaten rund um die Abrechnung und direkt nach einem Anbieterwechsel stehen.
- Als Hinweis meldet sich nur noch eine drohende Nachzahlung ab 10 €.

**Abgerechnet ohne Beleg.**
- Unter *Jahresabrechnung* gibt es *Ohne Beleg eintragen*: Ende des Zeitraums, auf Wunsch das Ergebnis. Der Saldo zählt ab dem
  Tag danach neu. Gedacht vor allem für Wasser. Kommt der Beleg später, ersetzt er den Eintrag.
- Die Frage nach der Jahresabrechnung kommt jedes Jahr wieder.

**Auffälliger Verbrauch erst ab 10 €.**
- Kleinere Abweichungen melden sich nicht mehr. Der Betrag steht im Text.

**Korrekturen**
- Ein Schreiben behält seinen Tarif, wenn ein gelöschter Tarif mit *Rückgängig* zurückkommt oder eine Sicherung geladen wird.
- Cloud-Backup und Komplett-Sicherung enthalten jetzt auch die Jahresabrechnungen. Beim Laden kommen fehlende dazu, vorhandene
  bleiben. Ältere Sicherungen lassen sich weiter laden.
- Eine Ablesung, die während der Übertragung der Offline-Ablesungen eingetragen wird, geht nicht mehr verloren.
- Lässt sich ein Dokument nicht ablegen oder zuordnen, sagt die App das. Bisher blieb das still.
- Große Systemschrift: Abschlag und Saldo passen in ihre Karten, Stand und Datum im Verlauf bleiben auf dem Handy zusammen.
- PDF-Bericht mit Arbeitspreis, überall dasselbe Minuszeichen.
- Gas: Nach einem Zählerwechsel mit fehlenden Monaten zählen die berechneten Zwischenstände vom neuen Zähler.

**Code aufgeräumt, ohne sichtbare Änderung.**
- Unbenutztes entfernt, Doppeltes zusammengefasst: Die Monatskosten werden nur noch an einer Stelle gerechnet statt an fünf.
- Zahlenformate werden nur einmal angelegt.

## 7.16.1 – 23.12.2026

**Das Blatt zum abweichenden Preis fragt jetzt eindeutig nach dem bisherigen Preis.**
- Oben steht der neue Preis mit Datum als schon eingetragen. Darunter stehen *Bisheriger Preis laut Schreiben* und
  *Bisheriger Preis in der App*, und die Frage lautet zum Beispiel „Seit wann zahlst du 28,78 ct/kWh?“.
- Wählt man ein Datum ab der Preisänderung, erklärt die App sofort, dass dieser Preis schon eingetragen ist. Bisher war das
  Datum ohne Erklärung gesperrt.
- Die Zeile auf der Vertragskarte sagt ebenfalls „Bisheriger Preis“, der Knopf heißt *Preis in der App stimmt*.
- Eine Fehlermeldung im Blatt verschwindet, sobald man ein anderes Datum wählt.

## 7.16.0 – 23.12.2026

Sammelversion nach der Gesamtprüfung.

**Anbieterwechsel: Der Saldo des alten Anbieters bleibt stehen.**
- Bisher begann der Saldo am Tag des Wechsels bei 0, und das Guthaben oder die Nachzahlung beim alten Anbieter verschwand.
  Jetzt steht es als eigene Zeile *Schlussrechnung offen* in der Aufteilung auf der Startseite, im Verlauf, auf der
  Vertragskarte und im PDF-Bericht und zählt im Gesamtsaldo mit.
- Die Zeile verschwindet, sobald die Schlussrechnung übernommen ist oder jemand mit Verwaltungsrecht sie als erledigt markiert
  (mit *Rückgängig*). Gilt für Wechsel ab dem 23.12.2026, ältere Zahlen ändern sich nicht.

**Die Abschlag-Empfehlung kennt schon eingetragene Änderungen.**
- Steht in den nächsten 120 Tagen ein neuer Preis oder Abschlag an, vergleicht die App Bedarf und Abschlag für die Zeit danach.
  Bisher riet sie zum Senken, obwohl eine Preiserhöhung schon eingetragen war.
- Passt der neue Abschlag, erscheint nichts. Reicht er nicht, warnt die App schon vorher, mit Datum und Betrag.
- Ist der Abschlag schon heute zu niedrig und kommt der passende erst in mehr als 31 Tagen, bleibt die Warnung bis dahin stehen.
- Gilt für Startseite und Vertragskarte. Das Blatt *Abschlag* zeigt zusätzlich Abschlag und Bedarf ab der Änderung und schlägt
  den passenden Betrag mit Datum vor. Passt schon alles, bleibt das Feld leer.

**Datensicherheit**
- *Sicherung laden* nimmt nur noch echte AllTrack-Sicherungen an und zeigt vorher, was in der Datei steht. Bisher galt jede
  JSON-Datei als Sicherung, und das Ersetzen leerte den Haushalt.
- Lässt sich vor dem Ersetzen kein Cloud-Backup anlegen, wird nichts ersetzt.
- Beim Ersetzen einer Jahresabrechnung wird erst die neue gespeichert und dann die alte gelöscht.
- Lassen sich die Abrechnungen nicht laden, zeigt die App den Hinweis mit *Erneut versuchen* statt eines falschen Saldos.

**Berechnungen**
- Wer offline denselben Monat zweimal abliest, bekommt beim Übertragen nur noch eine Ablesung. Die letzte gilt.
- Korrigiert man eine importierte Gas-Ablesung, ändert sich jetzt auch der Verbrauch in kWh.
- Preis oder Grundpreis aus einer Jahresabrechnung gelten erst ab dem abgerechneten Zeitraum. Die Monate davor bleiben, wie
  sie waren.
- „1.200“ in einem Betragsfeld heißt jetzt 1.200 € und nicht 1,20 €.

**Kleinigkeiten**
- Ein einzelnes „%“ in der Adresse führt nicht mehr zu einer leeren Seite.
- Auf sehr schmalen Handys verdeckt das Kalendersymbol keine Ziffer mehr.

## 7.15.0 – 23.12.2026

**Preis im Schreiben wird mit dem eingetragenen Preis verglichen, Hinweis zum Ablesen beim Preiswechsel.**
- Schreiben zur Preisänderung nennen auch den bisherigen Preis. Weicht er vom eingetragenen Tarif ab, meldet die App das unter
  „Bitte prüfen“, auf der Vertragskarte und gleich nach dem Hochladen.
- *Preis prüfen* öffnet ein Blatt mit beiden Preisen. Dort wählt man, seit wann der Preis aus dem Schreiben gilt (Tarifbeginn,
  Tag einer Abschlagsänderung oder ein anderes Datum), und sieht vorher, wie sich der Saldo ändert. Ab Tarifbeginn wird der
  Tarif berichtigt, bei einem späteren Tag beginnt ein neuer. Beides lässt sich rückgängig machen.
- Kein Hinweis bei Rundungsunterschieden, bei nur netto genannten Preisen, bei einem anderen Anbieter und wenn der Zeitraum
  schon abgerechnet ist.
- Neu bei einem Preis- oder Anbieterwechsel: Ab 14 Tage vorher erinnert die App daran, zum Stichtag abzulesen. Nach dem Ablesen
  bietet sie an, den Stand zum Melden zu kopieren, mit Zähler- und Kundennummer, falls eingetragen.
- Die Startseite lädt jetzt auch die Dokumente. Dadurch stimmt dort auch die Sonderkündigungsfrist aus dem Schreiben, ohne dass
  man vorher *Verträge* öffnen muss.

## 7.14.4 – 22.12.2026

**Preis und Abschlag gelten für den Abrechnungsmonat, nicht mehr für den Ablesetag.**
- Eine Ablesung bis zum 15. zählt zum Vormonat. Den Tarif suchte die App bisher trotzdem nach dem Ablesetag: Der Dezember,
  am 1. Januar abgelesen, wäre mit dem Preis und dem Abschlag vom Januar gerechnet worden. Jetzt gilt der Tarif des Monats,
  zu dem der Verbrauch gehört.
- Das betrifft Verlauf, Saldo, Vorschau beim Ablesen, geschätzte Monate, Prognose, Jahresabrechnung und Export, für Strom,
  Wasser und Gas. Bei einem Anbieterwechsel zum 1. bleibt der letzte Monat damit beim alten Anbieter.
- Gibt es für den Vormonat noch keinen Tarif (Tarif und erste Ablesung am selben Tag angelegt), gilt wie bisher der vom
  Ablesetag.
- Importierte Tarife hatten als Beginn die erste Ablesung statt des echten Monats. Bei ihnen rückt der Beginn einen Monat
  vor, damit alle bisherigen Monate gleich bleiben.
- *Mehr → Rechenweg und Version* nennt die Regel.

## 7.14.3 – 21.12.2026

**Rundungen auf Stufen gebündelt, wie in All-Home 1.35.0.**
- Alle Eckenrundungen nutzen jetzt die Stufen des gemeinsamen Design-Blocks: 8, 12, 16, 22 und 28 px, dazu Pille und
  Kreis. Vorher gab es 62 feste Werte in 19 Größen, gemessen 17 verschiedene Rundungen auf dem Bildschirm, jetzt 7.
- Neu im gemeinsamen Block: `--r-xs` (8 px) und `--r-pill` (999px), zeichengleich mit All-Home.
- Dünne Balken und Kleinstflächen (Ziehgriff der Fenster, Schrittpunkte, Legendenfelder, Platzhalterbalken, Schalter)
  sind jetzt Pillen. Optisch ändert sich kaum etwas: einzelne Ecken werden 1 bis 4 px runder oder eckiger.

## 7.14.2 – 21.12.2026

**Befunde aus dem gemeinsamen Systemcheck mit All-Home.**
- Haushalt verlassen als einziges Mitglied: Die Dateien des Haushalts werden jetzt mitgelöscht. Vorher entfernte die
  Datenbank nur die Einträge, die Dateien selbst blieben unsichtbar im Speicher liegen. Gelöscht wird wie in All-Home
  bei „Haus löschen“: erst die Dateien beider Apps (All-Home-Dokumente samt weiteren Seiten, AllTrack-Dokumente), dann
  der Haushalt. Scheitert unterwegs etwas, bleibt der Haushalt bestehen und das Formular samt Eingabe stehen.
- Zum Bestätigen tippt man den Namen des Haushalts ein, wie in All-Home. Der Hinweis nennt jetzt auch, was in All-Home
  mit verschwindet (Verträge, Dokumente, Gesundheitsdaten).
- Vor dem Verlassen schaut AllTrack frisch nach, wer noch im Haushalt ist. Ist inzwischen jemand dazugekommen, wird
  nichts gelöscht. Sind die anderen inzwischen gegangen, verlässt man nicht still, sondern bekommt den Löschweg angezeigt.
- Darstellung:
  - Eingabe- und Auswahlfelder sowie das Zählerstand-Feld haben einen kräftigeren Rand (mindestens 3:1 gegen Karte
    und Seitengrund, hell wie dunkel). Neue gemeinsame Farbe `--line-3`, wie in All-Home.
  - Platzhaltertexte in den Feldern sind besser lesbar, vor allem im Dunkelmodus.
  - Rote Knöpfe („Wirklich …“) und Fehlermeldungen: Im Dunkelmodus steht die Schrift jetzt dunkel auf dem hellen Rot
    (vorher Weiß mit nur 2,5:1, jetzt 7,4:1).

## 7.14.1 – 21.12.2026

**Korrekturen aus der Gesamtprüfung.**
- Abschlag: Pro Datum gibt es nur noch eine Änderung. Wer für dasselbe „Gültig ab“ noch einmal einen Betrag speichert
  (im Abschlag-Fenster, aus einem ausgewerteten Dokument oder aus der Abrechnung), passt den vorhandenen Eintrag an, statt einen
  zweiten anzulegen. Stehen schon zwei an einem Tag, bekommen beide den neuen Betrag.
- Ändert jemand auf einem anderen Gerät einen Tarif oder einen Abschlag, erscheint das jetzt sofort. Vorher hielt die
  App solche Änderungen für ihr eigenes Echo und zeigte sie erst nach dem nächsten Neuladen.
- War AllTrack länger als eine Minute im Hintergrund, holt die App beim Zurückkommen frische Daten. Wartende
  Ablesungen werden vorher übertragen. Steht auf der Seite schon eine angefangene Eingabe, bleibt sie stehen: Die Daten
  kommen trotzdem, die Seite zeigt sie beim nächsten Schritt. Das gilt jetzt auch für Änderungen von anderen Geräten.
- Mehr › Haushalt › Verlassen sagt vorher, was passiert: Als einziges Mitglied wird der Haushalt mit allen Ablesungen,
  Tarifen, Abrechnungen und Dokumenten gelöscht (Knopf „Verlassen und löschen“). Als letzter Admin führt der Weg erst zu
  „Mitglieder & Rechte“. Beim einzigen Haushalt steht ein Hinweis statt eines Knopfs, der nur einen Fehler brächte.
- Halb bestätigte Rückfragen („Wirklich …“) verfallen, sobald man die Seite wechselt.
- Formulare: Springt man mit der Tastatur oder „Weiter“ ins nächste Feld, rückt es über die Speichern-Leiste bzw. die
  untere Leiste. Laufzeit und Kündigungsfrist blieben vorher dahinter versteckt.
- Darstellung:
  - Häkchen in der App-Farbe statt Browser-Blau.
  - Im Dunkelmodus sind Kalender-Symbol und Auswahlpfeile hell.
  - Bisherige Abschläge stehen mit Betrag und ✕ auf einer Höhe.
  - Bricht „Anbieter · seit …“ (Vertragskarte) oder „Zuletzt … · seit …“ (Geräte) um, hängt kein Punkt mehr am Zeilenende.
  - Bei 320 px Breite rutscht „Dieses Gerät“ unter den Gerätenamen, statt über den Kartenrand zu ragen.

## 7.14.0 – 19.12.2026

**Sicherheit: Browser-Schutz und angemeldete Geräte.**
- Die Seite bringt eine Content-Security-Policy mit: Es laufen nur die eigenen Skripte (feste Prüfsummen), Daten gehen
  nur an die eigene Supabase-Datenbank. Eingeschleuster Code kann so weder starten noch Daten nach außen schicken.
- AllTrack läuft nicht mehr in fremden Rahmen (Schutz vor Klickfallen) und verschickt keine Herkunftsadresse mehr.
- Mehr › Konto › **Angemeldete Geräte**: jede Anmeldung (auch aus All-Home) mit Gerät und letzter Nutzung; einzeln
  oder alle anderen auf einmal abmelden. Anmeldungen, die 90 Tage nicht benutzt wurden, beendet die Datenbank nachts selbst.

## 7.13.1 – 10.12.2026

- Mehr › Einstellungen › Intelligente Vorschläge: Die Schalter haben eigene Symbole (Ablesen, Geld, Verträge,
  Auffälligkeiten, Bitte prüfen, Datensicherung) statt leerer grauer Kästchen.

## 7.13.0 – 08.12.2026

**Später für Hinweise, Tarif als eigene Seite, Dokument-Blatt – wie in All-Home.**
- Hinweise auf der Startseite und unter „Bitte prüfen“ haben „Später“: Morgen oder In einer Woche. Das gilt nur für
  dich, nicht für den ganzen Haushalt. Hat der Hinweis eine Frist, kommt er spätestens 7 Tage vorher wieder (dann
  steht dort z. B. „Bis 13.12.2026“). Die Meldung „Kommt am … wieder“ hat „Rückgängig“. Das Kreuz blendet wie bisher
  dauerhaft aus. Mehr › Einstellungen › Intelligente Vorschläge zeigt verschobene Hinweise unter „Später“ mit dem
  Datum; das Symbol daneben und danach „Wieder zeigen“ holt sie sofort zurück.
- Tarif anlegen und bearbeiten ist eine eigene Seite statt eines Fensters. Die Angaben stehen in drei Karten (Vertrag,
  Preise, Laufzeit und Kündigung). Speichern und Abbrechen kleben unten, die untere Leiste ist ausgeblendet. Eingaben
  bleiben erhalten, wenn man zurück- und wieder vorblättert oder im Hintergrund neu geladen wird. Abbrechen führt zur
  Seite davor. „Ergänzen“ auf der Vertragskarte springt zum ersten leeren Laufzeitfeld. Geht man zurück, während die KI
  ein Dokument liest, holt das Ergebnis einen nicht zurück, sondern bietet „Öffnen“ an.
- Dokumente öffnen ein Dokument-Blatt: Vorschau (Fotos verkleinert, PDFs in der Android-App als erste Seite) mit
  Name, Bereich, Art und Datum. „Öffnen“ ist der große Knopf, darunter Laden, Teilen und Prüfen (als Jahresabrechnung).
  Löschen steht abgesetzt am Ende und fragt nach. In der Dokumentliste öffnet die Zeile das Blatt, das Auge zeigt die
  Datei gleich an, der Pfeil lädt sie herunter.
- Teilen gibt die Datei in der Android-App an Androids Teilen-Blatt, im Browser an das Teilen des Browsers. Verfällt
  die Erlaubnis während des Ladens (Safari), bietet die Meldung „Teilen“ noch einmal an.
- Eine noch sichtbare Meldung rückt nach oben, sobald ein Fenster aufgeht, und verdeckt dort keine Knöpfe mehr.

## 7.12.0 – 08.12.2026

**Regeln aus All-Home übernommen.**
- KI: Mehr › Einstellungen › KI heißt jetzt „Genauigkeit“. Die Stufen Schnell · Gründlich · Maximal stehen dort ohne
  Modellnamen und ohne Preise. Welche Stufe welches Modell nutzt, sehen nur noch Admins unter Mehr › Verwaltung ›
  KI-Kosten.
- Dokument hochladen, „Aus Dokument (KI)“ und Jahresabrechnung lesen immer mindestens mit „Gründlich“. Die Zeile
  „Genauigkeit: …“ klappt die Wahl Gründlich · Maximal auf. Die Wahl gilt nur für dieses Dokument („nur diesmal“).
  Nach dem Lesen liest „Genauer lesen“ denselben Beleg noch einmal mit Maximal.
- Die eigens gemerkten Stufen für Dokumente und Abrechnungen entfallen. Wer dort Maximal eingestellt hatte, liest jetzt
  mit dem eigenen Standard und wählt Maximal bei Bedarf mit einem Tipp.
- Mehr ist gegliedert wie in All-Home: Haushalt · Einstellungen · App · Daten · Verwaltung · Info · Konto. Auf dem
  Rechner stehen die Gruppen in zwei Spalten.
- Erfolgsmeldungen zeigen ein Häkchen. Fehler bleiben 6 Sekunden stehen. „Rückgängig“ ist 44 px hoch.
  „Beleg wird gespeichert …“ (Jahresabrechnung) und „Scanner wird geöffnet …“ verschwinden, sobald es fertig ist.
  Bisher standen sie noch einige Sekunden über den Knöpfen.
- Tippflächen mindestens 44 × 44 px wie in All-Home. Das betrifft kleine Knöpfe, Textknöpfe wie „Überspringen“,
  die Umschalter und die Zeitraum-Auswahl im Verlauf, das Ausblenden-Kreuz, das Ablesedatum und die Aufklapp-Zeilen
  wie „Laufzeit, Kündigung, Kundennummer“. Kleine Knöpfe sehen gleich aus, nur die Trefferfläche wächst.
- Verlauf: Ein Tipp auf die Vorjahres- oder Abschlag-Linie im Diagramm wählt jetzt den Monat darunter. Bisher ging
  der Tipp verloren.
- Vertragskarte: Stift (Tarif bearbeiten) und ⋯ (weitere Aktionen) oben rechts, beide 44 × 44 px. Fehlen bei Strom
  oder Gas Laufzeit und Kündigungsfrist, steht auf der Karte „Laufzeit und Frist fehlen · Ergänzen“. Antippbare
  Hinweiszeilen auf der Karte sind 44 px hoch.
- Wörter wie in All-Home: „Öffnen“ statt „Ansehen“, „Von Hand eintragen“ statt „Selbst eingeben“. Keine Emoji mehr
  im Dokumentstatus und in den Überschriften des PDF-Berichts.
- Bereiche aus der KI-Antwort zählen nur noch, wenn es sie wirklich gibt („constructor“ und Ähnliches nicht).

## 7.11.0 – 08.12.2026

**Ein Design mit All-Home, Weg zurück zu All-Home.**
- Startseite: kompakte Kopfzeile wie in All-Home. Links steht der Haushalt (bei mehreren Haushalten zum Wechseln),
  rechts „All-Home“. Der Gruß fällt weg.
- „Zu All-Home“ (Kopfzeile und Mehr › Info): Im Browser öffnet es die All-Home-Seite. In der Android-App öffnet es
  die All-Home-App (ab All-Home-App 1.0.6), sonst nach 1,5 s die All-Home-Seite im Browser.
- Mehr › Darstellung: Automatisch · Hell · Dunkel statt des Schalters „Dunkles Design“. Automatisch folgt dem Gerät
  und ist Standard. Eine auf dem Gerät gewählte Darstellung bleibt, auch wenn das Konto „Automatisch“ hat.
  Die Leistenfarbe stimmt jetzt schon beim Laden.
- Kündigungsfrist: Der späteste Kündigungstag wird vom letzten Tag der Laufzeit aus gerechnet, wie in All-Home.
  Bisher nannte AllTrack meist einen Tag zu spät (Laufzeit bis 31.12., Frist 3 Monate: jetzt 30.09. statt 01.10.).
  Eine Frist zum Monatsende endet wieder an einem Monatsende (28.02. − 3 Monate = 30.11.).
- Gemeinsame Design-Variablen mit All-Home (Farben, Rundungen, Schatten, Schrift, Knopfmaße) in einem Block, der in
  beiden Apps gleich ist. Schrift in sieben Größen und fünf Stärken wie All-Home. Große Zahlen (Saldo, Ablese-Eingabe)
  bleiben groß.
- Sechs Symbole (Schloss, Download, Extern, Schild, Glocke, Teilen) sind jetzt wie in All-Home gezeichnet, „Teilen“
  zeigt jetzt den Pfeil aus der Box statt der drei Punkte.

## 7.10.1 – 05.12.2026

**Gesamtprüfung nach 7.10.0.**
- Download-Knöpfe (Zeile und App-Ansicht) sperren sich bis zum Ende – Doppeltippen lädt nicht zweimal.
- Downloads und CSV-Export brechen in Safari nicht mehr ab: Die Datei bleibt länger bereit, bis der Browser sie übernommen hat.

## 7.10.0 – 05.12.2026

**Dokumente direkt herunterladen.**
- Verträge › Dokumente: Jede Zeile hat ein Download-Symbol. Die Datei wird ohne Umweg über die Ansicht als lokale Kopie gespeichert
  (Browser: Download, Android-App: „Speichern unter“).
- Android-App, Dokument-Ansicht: Download-Symbol im Kopf neben „Öffnen mit“ und „Teilen“.

## 7.9.1 – 27.11.2026

**Gesamtprüfung nach 7.9.0.**
- Knöpfe, die etwas speichern oder löschen, sperren sich sofort bis zum Ende. Doppeltippen legt nichts mehr doppelt an
  (Abrechnung übernehmen, Korrektur-Knöpfe im Bericht, Ablesung/Tarif/Abschlag/Dokument löschen, Abschlag, Haushalt anlegen,
  beitreten und umbenennen, Mitglieder, Sicherung, Import, Vorschläge wieder einblenden).
- Android-App, Teilen an AllTrack: „Vertrag oder Schreiben“ läuft jetzt durch die neue Dokument-Analyse mit Vorschlag
  und geht auch für Bereiche ohne Tarif.
- KI-Kosten: Auswertungen von Dokumenten heißen „Dokument“ statt „dokument“.
- KI-Funktion tarif-extract v18 (Plattform 19): Gespeicherte Dateien werden nur aus dem Ordner ihres eigenen Haushalts gelesen.
- Datenbank: Zugriffsregeln rechnen die Anmeldung einmal je Abfrage statt je Zeile, zwei fehlende Indizes ergänzt.

## 7.9.0 – 26.11.2026

**Vertragsdokumente hochladen und auswerten.**
- Verträge: neuer Knopf „Dokument hochladen“ oben. Der Eintrag „Dokument hochladen“ im Menü einer Sparte wertet jetzt ebenfalls aus.
  Vor der Auswertung wählst du das Modell (Gründlich = Sonnet 5.5, Maximal = Opus 5.5).
- Die KI erkennt die Art des Schreibens (neuer Vertrag, Preisänderung, Abschlagsänderung, Jahresabrechnung, Kündigung, Sonstiges)
  und die Sparte und liest alle Werte aus. Danach siehst du einen Vorschlag. Art und Bereich lassen sich dort ändern.
  Gespeichert wird erst mit „Übernehmen“:
  - Neuer Vertrag oder Preisänderung: Das vorausgefüllte Tarif-Formular gilt ab dem Datum aus dem Brief, und der bisherige
    Tarif bleibt als Verlauf. Bei einer Preisänderung kommen fehlende Werte aus dem bisherigen Tarif. Das Dokument wird
    erst beim Speichern abgelegt und mit dem Tarif verknüpft.
  - Abschlagsänderung: neuer Abschlag ab Datum.
  - Jahresabrechnung: Die Prüfung startet direkt mit dem gewählten Modell.
  - Sonst: „Ablegen“. „Nur ablegen“ gibt es bei jeder Art.
- Hinweise im Vorschlag: Mehrkosten pro Jahr, Sonderkündigungsrecht bei einer Preiserhöhung, ob der Abschlag zum Bedarf passt,
  Kündigungsfrist bzw. Vertragsende und „Lohnt sich ein Wechsel?“ mit dem Weg zurück zum Vorschlag.
- Startseite: neuer Vorschlag „Preiserhöhung ab …“, wenn beim selben Anbieter in den nächsten 120 Tagen ein Preis mit
  mindestens 10 € Mehrkosten pro Jahr ansteht. Er nennt die Sonderkündigungsfrist aus dem Brief und bietet „Wechsel prüfen“ an.
- Künftige Tarife stehen auf der Vertragskarte als „Ab …“ und nicht mehr unter „frühere Tarife“. Ihre Dokumente zeigen „Gilt ab …“.
- Der Wechsel-Rechner vergleicht mit dem kommenden Preis, wenn einer ansteht.
- Tarif speichern: Der Knopf sperrt sich während des Speicherns (kein doppelter Tarif durch Doppelklick).
- KI-Funktion tarif-extract v17 (Plattform 18): neue Betriebsart „dokument“.

## 7.8.3 – 17.11.2026

- Abrechnungsbericht: Hat der Unterschied nur eine Ursache, steht der Betrag nicht mehr doppelt da
  („Unterschied −11,39 € durch höhere Kosten“ statt „−11,39 €: −11,39 € durch höhere Kosten“).

## 7.8.2 – 16.11.2026

**Durchsicht der Oberfläche.**
- Startseite auf dem Handy: Sind drei Zähler fällig, steht der Knopf „Ablesen“ in einer eigenen Zeile. Vorher brach
  „3 Zähler fällig für November 2026“ in fünf Zeilen um.
- Symbol: Die drei Balken stehen mittig im Haus (vorher leicht nach rechts versetzt), auch in den Symbolen für den
  Startbildschirm.

## 7.8.1 – 16.11.2026

**Gesamtprüfung: Korrekturen bei Haushaltswechsel, Import, Export und Bedienung.**
- Haushalt wechseln oder abmelden nimmt nichts mehr mit. Ein angefangenes Ablesen, ein angezeigter Einladungs-Code,
  offene Fenster und die Dokumentliste des bisherigen Haushalts werden verworfen. Vorher konnte ein angefangener
  Stand im anderen Haushalt landen, und der Einladungs-Code des alten Haushalts blieb sichtbar.
- „Alles abgelesen“ nennt den richtigen nächsten Termin. Ein Stand ab dem 16. zählt schon für den laufenden Monat,
  dann ist die nächste Ablesung erst einen Monat später fällig.
- Die Zusammenfassung nach dem Ablesen nennt den Monat („Kosten Oktober 2026“) statt „diesen Monat“, weil ein Stand
  vom 2.11. für Oktober zählt.
- Tabellen-Import: Zählerstände werden wie beim Ablesen gelesen (Strom „12.345“ = 12.345 kWh, Wasser bleibt
  12,345 m³). Unmögliche Daten wie der 31.02. werden übersprungen statt in den März verschoben.
- Mehr → Vorschläge zeigt unter „Ausgeblendet“ nur die Hinweise des aktiven Haushalts, „Alle wieder einblenden“
  wirkt nur dort. Die Texte erscheinen ohne doppelt maskierte Zeichen.
- Export: Meldung und Sicherungs-Datum kommen erst, wenn die Datei wirklich gespeichert ist. In der App lässt sich
  der Speichern-Dialog abbrechen, dann gilt die Sicherung nicht als gemacht.
- Die Ablese-Erinnerung (App) wird neu geplant, sobald sich Tarife, Bereiche oder Stände ändern, auch nach Löschen,
  Wiederherstellen und Import.
- Dokumente: Der Eintrag bleibt stehen, wenn die Datei im Speicher nicht gelöscht werden konnte. Im Browser geöffnete
  Dokumente haben keinen Zugriff zurück auf AllTrack.
- Fenster: Der Fokus springt beim Öffnen hinein und beim Schließen zurück, Tab bleibt im Fenster, Vorleseprogramme
  lesen den Titel vor.
- Auffälliger Verbrauch wird nur noch gemeldet, wenn auch der Verbrauch je Tag um mindestens 25 % abweicht.
  Bisher zählte allein die Monatsmenge. Liegt ein Stand ein paar Tage neben dem Monatswechsel, ist ein Monat
  länger und der nächste kürzer. Bei CSN Beratershop meldete die App deshalb „Strom im September −32 %“,
  obwohl der September dort nur 23 Tage hatte (je Tag −8 %).
- Kündigungsfrist am Monatsende: „1 Monat“ vor dem 31.03. ist der 28.02. Die App zeigte den 03.03., also drei
  Tage zu spät. Betroffen waren nur Verträge, deren Verlängerungstag auf den 29. bis 31. fällt.
- Tabellen-Export: Ein Anbietername, der wie eine Formel beginnt (=, +, −, @), wird als Text ausgegeben und
  in Excel nicht mehr ausgeführt. Zahlen bleiben Zahlen.
- Wer den Haushalt wechselt, während noch geladen wird oder die KI ein Dokument liest, bekommt das alte
  Ergebnis nicht mehr in den neuen Haushalt geschrieben.
- Kleinigkeiten: doppelte Datumsfunktion entfernt, Adressen in Knöpfen zusätzlich maskiert.

## 7.8.0 – 02.11.2026

**Ablesung bis zum 15. zählt zum Vormonat** (bisher nur am 1.). Wer in den ersten Tagen des Monats abliest, meint den
Stand zum Monatsende davor. Die App hatte solche Stände dem neuen Monat zugeordnet. Im Haushalt CSN Beratershop
(Stände 03.07., 03.08., 09.09., 02.10.) lag sie dadurch überall einen Monat daneben:
- Am 01.11. stand „Alles abgelesen“, obwohl der Oktober fehlte (der Stand vom 02.10. galt als Oktober).
  Jetzt: „1 Zähler fällig · für Oktober“, und die Ablese-Erinnerung kommt.
- Der Abrechnungsbericht zählte 12 Monate statt 11 und meldete unter „Bitte prüfen“ fälschlich
  „Beleg 11 Abschläge, App 12 Monate“. Jetzt zählt die App wie der Beleg 11 Abschläge (1.210 €), das App-Ergebnis
  liegt bei 173 € statt 268 € (Beleg: 161,53 €).
- Im Verlauf heißen die Monate jetzt Juni bis September statt Juli bis Oktober.

Die Stände anderer Haushalte (Ablesung am 1. oder zum Monatsende) bleiben, wo sie waren; Saldo und Monate von Solms
ändern sich nicht. Die Startkarte nennt den Monat, in den ein heutiger Stand fällt. Die Ablese-Erinnerung lässt
sich nur noch ab dem 1. bis 15. einstellen; später würde sie nie an den Vormonat erinnern.

## 7.7.0 – 02.11.2026

**Ablese-Erinnerung täglich, bis abgelesen ist** (Android-App): Ab dem eingestellten Tag kommt die Erinnerung jeden
Tag zur eingestellten Uhrzeit, solange für den Vormonat noch ein Stand fehlt, auch über das Monatsende hinaus.
Sobald der Stand eingetragen ist, hört sie auf.
- Je Haushalt eine Meldung am Tag. Fehlt nur noch ein Teil (z. B. Strom ist da, Gas fehlt), nennt sie nur noch den Rest.
- Nach dem Eintragen verschwinden die schon angezeigten Meldungen dieses Haushalts. Bei mehreren unerledigten
  Tagen bleibt nur die neueste stehen.
- Geplant wird 62 Tage im Voraus, bei jedem Öffnen der App neu.
- Trägt jemand den Stand auf einem anderen Gerät ein, merkt dieses Handy das erst beim nächsten Öffnen der App.
- Texte angepasst: „Täglich, bis der Vormonat abgelesen ist“, „Ab dem 1. um 09:00 Uhr“.

## 7.6.1 – 02.11.2026

**Ablese-Erinnerung nachprüfbar** (Android-App): Unter *Mehr → App* steht jetzt, wann die nächste Erinnerung kommt
und für welche Haushalte und Zähler, z. B. „01.12.2026 um 09:00 · Solms (Strom, Wasser, Gas), CSN Beratershop (Strom)“.
Ist gerade nichts fällig, steht dort „Gerade ist kein Zähler fällig“.
- **Android blockiert die Erinnerung:** Sind die Benachrichtigungen für AllTrack in Android ausgeschaltet, zeigt
  *Mehr → App* eine rote Zeile mit „Erlauben“, und auf der Startseite erscheint unter „Bitte prüfen“ die Karte
  „Ablese-Erinnerung blockiert“.
- Hintergrund: Erinnert wird nur, wenn für den Vormonat noch kein Stand da ist. Ein Stand vom 2. eines Monats zählt
  schon für diesen Monat; am 1. des Folgemonats ist dann nichts fällig.
- Korrektur: Der Hinweis „Benachrichtigungen ausgeschaltet“ wird nicht mehr sofort von „Ablese-Erinnerung aus“
  überdeckt, und nach dem Speichern der Uhrzeit meldet die App bei blockierten Benachrichtigungen nicht mehr
  „Erinnerung am …“.

## 7.6.0 – 31.10.2026

**„Bitte prüfen“ auf der Startseite**: Widersprüche in den Daten stehen jetzt ganz oben, vor „Für dich“
(bis zu drei, sonst „Alle“). Jede Karte führt mit einem Knopf direkt zur Stelle, an der man prüft oder korrigiert.
Mit dem × blendest du einen Punkt aus, wenn er so stimmt.
- **Zwei Abschläge:** Bis drei Monate nach Tarifbeginn wurde der Abschlag auf einen anderen Betrag geändert als im
  Tarif steht. Der Knopf öffnet das Abschlag-Fenster, das jetzt auch den Betrag laut Tarif zeigt.
- **Offene Punkte der letzten Jahresabrechnung:** Warnungen und Korrekturen aus dem Abrechnungsbericht
  (z. B. andere Zahl an Abschlägen, neuer Abschlag mit anderem Beginn). Der Knopf öffnet den Bericht. Ist ein Punkt
  dort korrigiert, verschwindet er auch auf der Startseite.
- Dieselben Punkte erscheinen als Zeile in der Vertragskarte.
- Abschaltbar unter *Mehr → Intelligente Vorschläge → Bitte prüfen*.

## 7.5.4 – 31.10.2026

Ergebnis eines Gesamttests mit echten Daten (alle Ansichten auf Handy, Tablet und PC, hell und dunkel, alle Rechnungen
unabhängig nachgerechnet).
- Prognose, erwarteter Zählerstand und Verbrauchs-Auffälligkeiten vergleichen nur noch mit demselben Monat der
  **letzten zwei Jahre**. Vorher zählten auch Jahre vor dem Heizungswechsel mit: Die Gas-Prognose kam so auf eine
  Nachzahlung, obwohl ein Guthaben zu erwarten ist.
- Der empfohlene Abschlag rechnet jetzt mit dem **aktuellen Tarif** und dem Verbrauch der letzten 12 Monate.
  Vorher galten noch alte, teurere Preise.
- Vertragskarte: „Saldo seit Beginn“ nennt jetzt den Monat, ab dem gerechnet wird.
- Besser lesbar im hellen Modus: Grau-, Rot-, Grün-, Orange- und Blautöne etwas dunkler (wie in All-Home).
- Kleine Text-Knöpfe („Alle“, „Bericht“, „frühere Tarife“ …) und die Schalter unter *Mehr* haben eine größere,
  unsichtbare Tippfläche.
- Lange Dokumentnamen werden umbrochen statt abgeschnitten (in den Vertragskarten bis zu drei Zeilen).
  „+50 %“ in Auffälligkeiten bricht nicht mehr zwischen Zahl und Prozentzeichen um.
- *Mehr → Rechenweg* erklärt jetzt auch Prognose und empfohlenen Abschlag. Im Abrechnungsbericht und in der Vertragskarte stehen die
  Beträge auf einer Höhe, auch wenn eine Beschriftung zwei Zeilen braucht.
- Haushalts-Eingabefelder sind für Bildschirmleser beschriftet.

## 7.5.3 – 30.10.2026

- KI-Stufe „Schnell“ nutzt jetzt Claude Haiku 5.5 statt Haiku 4.5: rund ein Zehntel der Kosten, und das Modell
  prüft vor der Antwort mit. Nimmt es ein Dokument nicht an, springt wie bisher Haiku 4.5 ein; lehnt es ab, einmal Sonnet 5.5.
- „Gründlich“ und „Maximal“: Lehnt das Modell eine Anfrage ab, rechnet Anthropic selbst mit einem Ersatzmodell weiter.
- Edge Function `tarif-extract` v16 (Plattform-Version 17).

## 7.5.2 – 30.10.2026

- Android-App: Beim Öffnen erschien jedes Mal Androids Seite „Alarme und Erinnerungen“ mit einem gesperrten Schalter.
  Die Ablese-Erinnerung braucht keinen sekundengenauen Wecker und fragt jetzt nicht mehr danach.

## 7.5.1 – 25.10.2026

- Download-Eintrag (*Mehr → Android-App*) und der Hinweis in der alten App erscheinen erst, wenn die neue App
  veröffentlicht ist – vorher führte der Link ins Leere.

## 7.5.0 – 25.10.2026

**Android-App** (neu gebaut nach dem Vorbild der All-Home-App; Ordner `android-app/`, Kennung `de.slizex.alltrack`)
- Die App lädt diese Seite live – Web-Änderungen brauchen keine neue APK. Download unter *Mehr → Android-App*.
- In der App unter *Mehr → App*: App-Sperre (Fingerabdruck, Gesicht oder Geräte-PIN, nach 5 Minuten im Hintergrund),
  Bildschirmschutz (Standard aus), Ablese-Erinnerung (Tag 1.–28. und Uhrzeit wählbar, für alle Haushalte, nur wenn Zähler fällig sind),
  App-Version und Update. Beim ersten Start fragt die App einmal nach Sperre und Erinnerung.
- Tarifdokument und Jahresabrechnung lassen sich in der App scannen (Googles Dokumentenscanner, mehrere Seiten werden ein PDF).
- AllTrack steht im Teilen-Menü von Android: Jahresabrechnung, Tarif/Vertrag, Zählerfoto oder nur ablegen – erst nach Rückfrage.
- Dokumente öffnen in der App selbst; Sicherung und Excel-Export gehen über „Speichern unter“, der PDF-Bericht über den Android-Druckdialog.
- Kurzbefehl am App-Symbol: *Zähler ablesen*. All-Home öffnet über `alltrack://` die App statt des Browsers.
- Die alte App vom Juli zeigt auf der Startseite einen Hinweis auf die neue.

**Für alle**
- Registrierung und *Passwort vergessen* arbeiten mit einem Code aus der Mail (der Link in der Mail geht weiterhin).
- Der Offline-Speicher fragt die Seite immer beim Server nach – nach einem Update erscheint sofort die neue Fassung.

## 7.4.1 – 19.10.2026

- Gesperrte Konten: Sperrt der Administrator ein Konto (in All-Home unter *Mehr → Zentrale*), zeigt AllTrack nur noch
  „Konto gesperrt“ – keine Daten, keine KI.
- Die KI-Grenzen (Tages- und Monatsbudget, Aufrufe je Person) gelten jetzt gemeinsam mit All-Home und werden dort eingestellt;
  abgewiesene KI-Aufrufe erscheinen im Ereignisprotokoll der Zentrale (KI-Funktion `tarif-extract` v15).

## 7.4.0 – 17.10.2026

- Neue Konten brauchen eine Freigabe: Die Registrierung fragt Vor- und Nachname ab, danach wartet das Konto,
  bis der Administrator es freigibt (per Mail oder in All-Home unter *Mehr → Zentrale*). Bis dahin sieht es keine Daten.
- *Passwort vergessen*: Die Meldung sagt jetzt ehrlich, dass nur bei einem bestehenden Konto eine Mail kommt,
  und erinnert an Schreibweise und Spam-Ordner.

## 7.3.0 – 17.10.2026

- Die Testumgebung (`/test/` mit eigenem Datenbereich) ist entfernt. AllTrack hat nur noch die Live-Fassung mit deinen echten Daten;
  der Umschalter unter *Mehr → Rechenweg und Version* entfällt.

## 7.2.2 – 17.10.2026

- Offline-Speicher: Ein Update räumt nur noch die eigenen alten Kopien von AllTrack weg.
  Bisher löschte es auch die Offline-Kopie von All-Home, das unter derselben Adresse slizex.github.io läuft.

## 7.2.1 – 10.10.2026

- Große Knöpfe (z. B. *Speichern & weiter*, *Anmelden*, *Analyse starten*) sind wieder rund statt fast eckig.
  Ursache: Die Legende im Verlaufsdiagramm nutzte denselben Klassennamen wie die Knopfgröße; sie heißt jetzt anders, ihr Aussehen bleibt gleich.

## 7.2.0 – 29.09.2026

**Klassisches Design archiviert**
- Das klassische Design wird nicht mehr verwendet. Der Umschalter unter *Mehr* und die automatische Designweiche sind entfernt.
- `/klassisch/` und `/test/klassisch/` leiten auf die App um; Passwort-Reset-Links funktionieren dabei weiter.
- Die letzte Fassung (Stand 7.1.0) liegt als reine Textdatei unter `archive/klassisch/` und läuft nicht mehr als App.
- Offline-Speicher: neuer Cache-Name, damit Geräte die alte klassische Kopie verwerfen.

**Neu im Standard-Design**
- *Lohnt sich ein Wechsel?* (Verträge → ⋯): laufender Tarif gegen ein Angebot, hochgerechnet auf den geschätzten Jahresverbrauch.
  Bisher gab es den Rechner nur im klassischen Design.

**Korrekturen**
- Jahresabrechnung: Ein negativ eingetragenes Ergebnis (z. B. −50) gilt jetzt als Nachzahlung statt als Guthaben.

## 7.1.0 – 29.09.2026

**Jahresabrechnungen**
- Eigene Seite *Jahresabrechnung* (aus Verträgen, dem Dokumenten-Archiv, der Startseite und dem klassischen Design):
  Beleg hochladen oder vorhandenes PDF wählen → Modell wählen → Bericht.
- Modellwahl nur Gründlich · Claude Sonnet 5.5 (≈ 6 ct) und Maximal · Claude Opus 5.5 (≈ 12 ct); die letzte Wahl ist pro Person vorausgewählt.
- Bericht: Beleg und App im Vergleich (Verbrauch, Kosten, Abschläge, Ergebnis), Abweichungen ab 5 % oder 10 €,
  Ursachen mit Korrektur-Knöpfen (Endstand, Arbeits-/Grundpreis, Abschläge, neuer Abschlag), Monatsaufstellung, Hinweise der KI.
- Werte laut Beleg lassen sich vor dem Übernehmen korrigieren; übernehmen und löschen dürfen alle Mitglieder.

**Offener Saldo**
- Der Saldo startet nach einer übernommenen Jahresabrechnung neu (Stichtag: Ende des Abrechnungszeitraums).
- Er läuft pro Anbieter: Preisänderungen beim selben Anbieter laufen weiter, ein Anbieterwechsel beginnt neu.
- Startseite, Verträge, Verlauf, PDF-Bericht und klassisches Design zeigen denselben Wert.
- Verlauf: echte Abrechnungen als eigener Block, berechnete Jahre heißen „Jahressumme (berechnet)“.
- Vorschlag „Jahresabrechnung da?“, sobald 12 oder mehr Monate offen sind.

**Kleinigkeiten**
- Dateien, die nur nach einer Kennung benannt sind, heißen in der Liste jetzt nach Art und Datum (z. B. „Abrechnung 01.03.2026.pdf“).
- Klassisches Design: alte Abrechnungsprüfung entfernt, der Knopf führt zur neuen Seite und wieder zurück.

## 7.0.1 – 29.09.2026

- Ablesen: Das Schließen-Kreuz im Ablese-Formular löste zusätzlich ein Absenden aus (Konsolenfehler, im ungünstigen Fall halber Speichervorgang). Behoben.

## 7.0.0 – 28.09.2026

**Neues Design ist Standard**
- Aufbau nach Aufgaben: Start · Verlauf · Ablesen · Verträge · Mehr; warme Farben, Schrift Nunito (selbst ausgeliefert).
- Das klassische Design bleibt unter `/klassisch/` erreichbar und lässt sich pro Person zurückholen:
  *Mehr → Klassisches Design*; zurück im klassischen Design über *Konto → Neues Design*.
- Alte Adressen (`/neu/`, `/v1/`) leiten automatisch auf die App um.

**Intelligente Vorschläge** (pro Person schaltbar, *Mehr → Intelligente Vorschläge*)
- Ablesen (erwarteter Stand, Ampel), Geld (Abschlag, Prognose), Verträge (Fristen, Preisänderungen),
  Auffälligkeiten (ungewöhnlicher Verbrauch, geschätzte Monate), Datensicherung (Kopie aufs Gerät alle 90 Tage).

**KI**
- Drei Modelle zur Wahl, mit erwarteten Kosten pro Foto: Schnell · Claude Haiku 4.5 (≈ 0,2 ct),
  Gründlich · Claude Sonnet 5.5 (≈ 0,8 ct, Standard), Maximal · Claude Opus 5.5 (≈ 1,6 ct).
- Admins sehen unter *Mehr → KI-Kosten*, wer wann mit welchem Modell welche Kosten verursacht hat.
- Schutz: 60 Auswertungen pro Person und Tag, 5 US-$ pro Tag für alle zusammen.
- Verständliche Fehlermeldungen (z. B. Tageslimit) statt technischer Texte.

**Darstellung**
- Desktop: einheitliche Breite und Kante auf allen Seiten, festes Abstandsraster, größere Schrift,
  Verlauf mit mitlaufendem Diagramm, Jahresvergleich luftiger (auch auf dem Handy ohne Querscrollen),
  Mehr zweispaltig, Verträge auf breiten Bildschirmen dreispaltig.
- Neue App-Symbole (Haus mit Balken), auch als Android-„maskable“-Symbol.

**Korrekturen**
- Abrechnungsprüfung zählt alle 12 Monate (auch im klassischen Design).
- Neuer Haushalt: Zähler ohne ersten Stand gelten als fällig („Startwert eintragen“).
- Klassisches Design lädt keine Google-Schriften mehr.

## Bis 6.x

Stand vor Einführung der Versionsnummern – siehe Git-Verlauf.
