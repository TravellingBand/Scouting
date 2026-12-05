// ============================================================
//  WELTDATEN-BOT  v1.0  (Roll20 Mod/API-Skript)
//  Kampagne: Traveller - Spinward Marches Sudwest
//
//  Installation: Roll20 Kampagne oeffnen -> Einstellungen ->
//  Mod-Skripte (Mod Scripts) -> Neues Skript -> gesamten Inhalt
//  dieser Datei einfuegen -> Speichern.
//
//  Chat-Befehle:
//    !welt <Name>     -> Infos zu einer Welt (z.B. !welt Gram)
//    !welten          -> Liste aller Welten nach Region
//    !route           -> aktuelle Lieferroute + bisherige Route
//  Beim ersten Start legt der Bot automatisch ein Journal-Handout
//  pro Welt an ("Gazetteer: <Name>").
// ============================================================

var WELTEN = [
  {n: "567-908", h: "1230", p: "kamp", u: "E864000-0 (Hausregel)", b: "Forschungsposten", d: "Vom SL erfundene Forschungswelt auf der Route Flamarion → Walston.", c: "HAUSREGEL-WELT (Nummernname wie im Trojan Reach üblich): Keine dauerhaften Bewohner, nur die Graf-Forschungsstation 4 km vom Landeplatz. Niemand bleibt länger als 6 Monate (Prof. Ryerson wurde dort verrückt). Zwischenstopp auf dem Hin- und Rückflug zwischen Flamarion und Walston."},
  {n: "Hrunting", h: "0921", p: "sw", u: "B563747-9", b: "30 Mio", d: "Repräsentative Demokratie – ungewöhnlich für die Sword Worlds. Standard-Atmosphäre, nur 30% Wasser, Tech-Level 9 (Fusionskraft).", c: ""},
  {n: "Tizon", h: "0922", p: "sw", u: "B586887-A", b: "300 Mio", d: "Zivile Beamtenherrschaft mit strengen Waffengesetzen. Wichtige Sword-World und Heimat vieler alter Familien. Ressourcen: äußerst reichhaltig (F), Infrastruktur D, Armee 1.500 BE.", c: ""},
  {n: "Narsil", h: "0927", p: "sw", u: "B574A55-A", b: "20 Mrd", d: "Feudale Technokratie mit gewaltiger Bevölkerung (20 Milliarden!) und dem größten Heer der Sword Worlds (15.000 BE). Atembare, aber verunreinigte Atmosphäre.", c: ""},
  {n: "Flamarion", h: "0930", p: "sw", u: "A623514-B", b: "700 Tsd", d: "Vakuumwelt unter Kontrolle einer Firma/Corporation. Sternenhafen der Klasse A. In der Kampagne: Basis von Scout-Commander Anders Cesari.", c: "STARTPUNKT DER KAMPAGNE: Helli (Hellcroft Ganter) schickte uns zum Scout-Commander Anders Cesari (Solomani, ~70, blaue Uniform, Zigarre). Detached-Duty-Station der Scouts am Sternenhafen. Auftrag 'HighnDry': Ratenkauf 40.000 Cr/Monat (statt 143.000), Software für 1 Monat, 1.000 Cr pro Person Anzahlung. Bar 'Pressurized pint' (Besitzer Harlem), Flug mit Michelle Corellis 'Autumn Gold'. AKTUELL (Termin 4): Die HighnDry wird hier repariert, der Charakter liegt im Krankenhaus. Nach der Genesung: Debrief + Briefing für den Mithril-Auftrag bei Anders Cesari (100.000 Cr für die ganze Crew)."},
  {n: "Colada", h: "1022", p: "sw", u: "B564685-B", b: "2 Mio", d: "Beamtenherrschaft, reiche Agrarwelt (Ressourcen A: reichhaltig). Mittelgroßes Militär (12 BE), sehr gutmütiges Gesetz (nur verdeckbare Waffen verboten).", c: ""},
  {n: "Anduril", h: "1026", p: "sw", u: "B985855-B", b: "200 Mio", d: "Große, dicht atmosphärische Welt mit 200 Mio Einwohnern. Feudale Technokratie, Mittel-stellar-Technologie (TL B).", c: ""},
  {n: "Mjolnir", h: "1121", p: "sw", u: "B530544-A", b: "500 Tsd", d: "Wüsten-Vakuumwelt mit 500 Tsd Einwohnern, Repräsentative Demokratie. Eine der jüngeren Sword Worlds.", c: ""},
  {n: "Joyeuse", h: "1123", p: "sw", u: "B564778-A", b: "40 Mio", d: "Balkanisierte Welt mit mehreren konkurrierenden Staaten und scharfen Waffengesetzen (Klingen kontrolliert). Ressourcen reichhaltig (A), Infrastruktur E.", c: ""},
  {n: "Orcrist", h: "1126", p: "sw", u: "B8A6733-A", b: "40 Mio", d: "Exotische Atmosphäre, selbsternannte Oligarchie, niedriges Gesetz (nur Automatikwaffen verboten). Unerwartet offen für eine Sword World.", c: ""},
  {n: "Enos", h: "1130", p: "sw", u: "E35059B-4", b: "700 Tsd", d: "Wüstenwelt unter unpersönlicher Bürokratie mit Bewegungskontrolle, TL 4, kein Sternenhafen.", c: ""},
  {n: "Gungnir", h: "1221", p: "sw", u: "B544779-8", b: "40 Mio", d: "Balkanisierte Agrarwelt mit Potential zur Industrienation. Dünne, giftige Atmosphäre, strenges Waffenrecht, Tech-Level 8 (vor-stellar: Supraleiter).", c: ""},
  {n: "Gram", h: "1223", p: "sw", u: "A895957-C", b: "6 Mrd", d: ">> HAUPTSTADT DER SWORD WORLDS CONFEDERATION. Feudale Technokratie, 6 Milliarden Einwohner, Sternenhafen A (Sternschiffbau!). Äußerst reichhaltige Ressourcen (E), umfassende Infrastruktur (G), Armee 1.200 BE. Robots (TL C).", c: ""},
  {n: "Excalibur", h: "1225", p: "sw", u: "B424755-A", b: "40 Mio", d: "Vakuumwelt (sehr dünn, giftig), feudale Technokratie. Kleine Welt (0,32–0,46 g), 40% Wasser als Eis.", c: ""},
  {n: "Tyrfing (Tyr)", h: "1324", p: "sw", u: "B637735-A", b: "70 Mio", d: "Vakuumwelt (very thin) mit 70% Wasser als Eis. Oligarchie, 70 Mio Einwohner – eine der größeren Sword Worlds.", c: ""},
  {n: "Sacnoth", h: "1325", p: "sw", u: "A775956-C", b: "8 Mrd", d: "Industriewelt mit 8 Milliarden Einwohnern und Sternenhafen A! Hauptkonkurrent von Gram um die Vorherrschaft in den Sword Worlds (historisch: 'Sacnoth Dominion').", c: ""},
  {n: "Caladbolg", h: "1329", p: "sw", u: "B565776-A", b: "70 Mio", d: "Balkanisierte Agrarwelt ohne Zentralregierung, Sternenhafen B. Exportiert Nahrungsmittel, importiert Industriegüter – idealer Handelsstopp für die HighnDry.", c: "Zwischenstopp auf der aktuellen Lieferroute (Termin 4). SL-Angabe: Tech-Level 10, dünn besiedelt, ohne Zentralregierung, Sternenhafen B, produziert landwirtschaftliche Güter und braucht industrielle Güter – passt gut zur canon-Balkanisierung (mehrere Staaten)."},
  {n: "Beater", h: "1424", p: "sw", u: "B685686-A", b: "6 Mio", d: "Beamtenherrschaft, dichte Atmosphäre, agrarisch geprägt.", c: ""},
  {n: "Caliburn", h: "1430", p: "sw", u: "E000514-A", b: "900 Tsd", d: "Asteroidengürtel ('ring of many small worldlets'), von einer Corporation betrieben. Vakuum, keine Atmosphäre – Raumanzug nötig. Bergbau im Gürtel.", c: ""},
  {n: "Dyrnwyn", h: "1522", p: "sw", u: "B958812-A", b: "200 Mio", d: "Große Welt unter Kontrolle einer Corporation, dünne Atmosphäre, 80% Wasser. Lockeres Recht (nur Energiewaffen verboten).", c: ""},
  {n: "Durendal", h: "1523", p: "sw", u: "B687734-B", b: "70 Mio", d: "Dichte Atmosphäre, 70% Wasser, oligarchisch regiert. Mittel-stellar (TL B).", c: ""},
  {n: "Hofud", h: "1524", p: "sw", u: "B666853-A", b: "600 Mio", d: "Gemütliche Agrarwelt mit normaler, atembarer Atmosphäre und 60% Wasser. Feudale Technokratie, lockeres Waffenrecht.", c: ""},
  {n: "Sting", h: "1525", p: "sw", u: "B645796-A", b: "70 Mio", d: "Unpersönliche Bürokratie. Dünne, giftige Atmosphäre, dennoch gut besiedelt (70 Mio). Nur Schrotflinten erlaubt.", c: ""},
  {n: "Biter", h: "1526", p: "sw", u: "B354623-A", b: "3 Mio", d: "Kleine Welt (0,24–0,34 g), dünne Atmosphäre. Beteiligende Demokratie, niedriges Waffenrecht.", c: ""},
  {n: "Steel", h: "1529", p: "sw", u: "E655000-0", b: "0 (unbewohnt)", d: "Steriler Gartenwelt-Traum ohne Menschen: keine Bevölkerung, keine Regierung, kein Sternenhafen. Fast zu schön, um wahr zu sein.", c: "Vorletzte Station der aktuellen Lieferroute (Termin 4). Canon: steril – ein Zwischenstopp zum Tanken/Verstecken."},
  {n: "Mithril", h: "1628", p: "sw", u: "E568000-0", b: "0 (unbewohnt)", d: "Öde, steril: keine dauerhafte Bevölkerung, keine Regierung, kein Gesetz, kein Sternenhafen (E). In der Kampagne trotzdem aktiv: Bergbaukolonie mit Minenarbeitern.", c: "AKTUELLER AUFTRAG (Termin 4): Lieferung des Scout-Service nach Mithril – Kleidung & Computerkomponenten für die Wartung. Bezahlung: 100.000 Credits für die gesamte Crew. Ansprechpartner vor Ort: Egil Thedorson, Vorsteher der Landebahn. Auf Mithril gibt es hauptsächlich Minenarbeiter. Flugroute: Flammarion – Faldor – Datrillian – Caladbolg – Steel – Mithril."},
  {n: "Garoo", h: "0130", p: "dar", u: "A2008CB-A", b: "200 Mio", d: "Kleine Vakuumwelt mit überraschend vielen 200 Mio Einwohnern: charismatische Oligarchie mit extremstem Recht (kontrollierte Bewegungsfreiheit). Klasse-A-Hafen.", c: ""},
  {n: "Bularia", h: "0430", p: "dar", u: "C774622-5", b: "3 Mio", d: "Beteiligende Demokratie, tainted Atmosphäre, TL 5 (Massenproduktion).", c: ""},
  {n: "Mire", h: "0527", p: "dar", u: "A665A95-C", b: "10 Mrd", d: "Bevölkerungsreichste Welt der Darrian Confederation (10 Mrd). Gartenwelt, Sternenhafen A, Robotik (TL C), gewaltige Armee (120.000 BE).", c: ""},
  {n: "Condaria", h: "0528", p: "dar", u: "E54779B-5", b: "90 Mio", d: "90 Mio Einwohner unter unpersönlicher Bürokratie und Bewegungskontrolle. Kein Sternenhafen (E), TL 5.", c: ""},
  {n: "Dorannia", h: "0530", p: "dar", u: "E42158A-8", b: "500 Tsd", d: "Vakuum-Wüstenwelt, Beamtenherrschaft, kein Waffenrecht (extrem). Kein Sternenhafen (E).", c: ""},
  {n: "Darrian", h: "0627", p: "dar", u: "A463955-G", b: "mehrere Mrd", d: ">> HAUPTSTADT DER DARRIAN CONFEDERATION. Tech-Level G – überlegen gegenüber dem Rest der charted space! Heimat der hochtechnologischen, friedlichen Darrianer. Archäologische Fundstelle mit Artefakten der Ancients. Sternenhafen A mit 51.140 Mitarbeitern.", c: ""},
  {n: "Torment", h: "0721", p: "dar", u: "X433268-6", b: "800", d: "Name ist Programm: Kapernhafte Kolonialregierung, kein Sternenhafen (X), nur 800 Einwohner, strengstes Recht. Praktisch gesperrt.", c: ""},
  {n: "Nosea", h: "0724", p: "dar", u: "B4326BB-C", b: "6 Mio", d: "Vakuumwelt unter nicht-charismatischem Diktator mit Bewegungskontrolle, aber Klasse-B-Hafen und TL C.", c: ""},
  {n: "Spume", h: "0727", p: "dar", u: "C540200-A", b: "400", d: "Fast leere Wüstenwelt (400 Einwohner, keine Regierung, kein Gesetz) – nur ein Forschungsaußenposten der Darrianer.", c: ""},
  {n: "Debarre", h: "0830", p: "dar", u: "B854123-9", b: "80 (!)", d: "Praktisch unbesiedelte Welt (80 Einwohner!), beteiligende Demokratie, Klasse-B-Hafen.", c: ""},
  {n: "Asteltine", h: "0931", p: "d268", u: "B7A7402-A", b: "–", d: "Exotische Atmosphäre, Klasse-B-Hafen, dünn besiedelt. Wenig dokumentiert.", c: ""},
  {n: "Inchin", h: "0938", p: "d268", u: "D42035A-A", b: "8 Tsd", d: "Vakuum-Wüstenwelt, feudale Technokratie mit extremes Waffenrecht, 8 Tsd Einwohner.", c: ""},
  {n: "Singer", h: "0940", p: "d268", u: "D553774-6", b: "90 Mio", d: "Balkanisierte, dicht besiedelte Welt (90 Mio) mit TL 6 – ein Pulverfass.", c: ""},
  {n: "Avastan", h: "1037", p: "d268", u: "C433520-A", b: "700 Tsd", d: "Beteiligende Demokratie ohne jedes Waffenrecht, Vakuumwelt, Klasse-C-Hafen.", c: ""},
  {n: "Faldor", h: "1131", p: "d268", u: "E5936A7-5", b: "5 Mio", d: "Nichtindustrielle Welt mit charismatischem Diktator und 5 Mio Einwohnern, TL 5 (Massenproduktion). Braucht Importe von Außentechnologie.", c: "ERSTER ZWISCHENSTOPP der aktuellen Lieferroute (Termin 4). SL-Angabe: kaum Wasser, Tech-Level 5, Diktatur – canon: charismatische Diktatur, dichte tainted Atmosphäre, nur 30% Wasser. Kein Sternenhafen (E)!"},
  {n: "Bowman", h: "1132", p: "d268", u: "D000300-9", b: "8 Tsd", d: "Asteroidengürtel ohne Regierung und Gesetz, 8 Tsd Bewohner – der Namensgeber des Bowman-Arm!", c: ""},
  {n: "Squallia", h: "1133", p: "d268", u: "C438679-9", b: "3 Mio", d: "Vakuumwelt mit 80% Wasser, Klasse-C-Hafen.", c: ""},
  {n: "Tarsus", h: "1138", p: "d268", u: "B584620-A", b: "2 Mio", d: "Beteiligende Demokratie ohne jedes Waffenrecht (Law 0!). Dichte Atmosphäre, 40% Wasser. In District 268, grenznah zu den Sword Worlds.", c: ""},
  {n: "Walston", h: "1232", p: "d268", u: "C544338-8", b: "3.000", d: "Kleine, kalte Welt mit 3.000 Einwohnern, oligarchisch, strenges Gesetz, Tech-Level 8, Downport ohne Highport. Genau wie in der Kampagne beschrieben!", c: "ZENTRALER KAMPAGNENORT: Bewohnt von den Varga – hundeartige Humanoide, denen die Ancients vor 300.000 Jahren Bewusstsein schenkten (darauf sind sie sehr stolz). Boss Gana erteilt die Landederlaubnis. Hier lag die 'HighnDry' im Vulkan Mount Salibari, bewacht vom Wachwolf Kimberly. Orte: Smalltown (Zug nach Central Lake), Central Lake (Hauptstadt, Minister Allen Greener, Verwaltungspalast), Dorf Salibari, Siedlung Barwin (evakuiert!), Vulkan Mount Salibari mit Alderson's Huntern (bis 4 m Monster). Heldentat: Vulkanausbruch abgewendet/Bevölkerung evakuiert, 6.000 Cr Belohnung. Strikte Waffenregeln – Waffenmitnahme muss abgesprochen werden."},
  {n: "Flexos", h: "1233", p: "d268", u: "E5A1422-8", b: "60 Tsd", d: "Exotische Atmosphäre, beteiligende Demokratie, kein Sternenhafen (E).", c: ""},
  {n: "Collace", h: "1237", p: "d268", u: "B628943-D", b: "1 Mrd", d: "Industriewelt und wirtschaftliches Zentrum von District 268: 1 Mrd Einwohner, Repräsentative Demokratie, Vakuum (very thin, tainted), 80% Wasser, TL D.", c: ""},
  {n: "Pavabid", h: "1238", p: "d268", u: "C6678D8-6", b: "700 Mio", d: "Religiöse Diktatur! Prä-Agrar-Gartenwelt mit 700 Mio Gläubigen, Tech-Level 6 (nur Kernkraft), strenge Gesetze. In der Kampagnenregion bekannt für fanatische Sekten.", c: ""},
  {n: "Datrillian", h: "1331", p: "d268", u: "E427633-8", b: "8 Mio", d: "Vakuumwelt (very thin, tainted) mit 70% Wasser. Selbsternannte Oligarchie, Tech-Level 8 (Supraleiter), kein Sternenhafen (E).", c: "ZWEITER ZWISCHENSTOPP der Lieferroute (Termin 4). SL-Angabe: E-Klasse-Sternenhafen, Oligarchie, TL 8 – deckt sich mit canon. Vorsicht: E-Hafen bedeutet keine Einrichtungen!"},
  {n: "Judice", h: "1337", p: "d268", u: "E9B2000-0", b: "0 (unbewohnt)", d: "Sterile Höllenwelt mit ätzender Atmosphäre, komplett unbewohnt.", c: ""},
  {n: "Trexalon", h: "1339", p: "d268", u: "B561851-C", b: "900 Mio", d: "Feudale Technokratie über 900 Mio Einwohner, TL C (Roboter), minimales Recht. Große Macht in District 268.", c: ""},
  {n: "Motmos", h: "1340", p: "d268", u: "B68468B-5", b: "7 Mio", d: "Beamtenherrschaft mit Bewegungskontrolle, TL 5, Klasse-B-Hafen.", c: ""},
  {n: "Noctocol", h: "1433", p: "d268", u: "E7A5747-8", b: "60 Mio", d: "Exotische Atmosphäre, Repräsentative Demokratie über 60 Mio Einwohner, kein Sternenhafen (E).", c: ""},
  {n: "Tarkine", h: "1434", p: "d268", u: "C566662-7", b: "3 Mio", d: "Gemäßigte Welt, Klasse-C-Hafen, TL 7.", c: ""},
  {n: "Talos", h: "1436", p: "d268", u: "E433532-9", b: "800 Tsd", d: "Vakuumwelt, oligarchisch, kein Sternenhafen (E), TL 9.", c: ""},
  {n: "Dawnworld", h: "1531", p: "d268", u: "E885000-0", b: "0 (unbewohnt)", d: "Sterile Gartenwelt – groß, dichte Atmosphäre, 50% Wasser, aber niemand da. Vielversprechend für Kolonisation.", c: ""},
  {n: "Elixabeth", h: "1532", p: "d268", u: "B426467-8", b: "20 Tsd", d: "Vakuumwelt unter Kolonialverwaltung, Klasse-B-Hafen, nur 20 Tsd Einwohner.", c: ""},
  {n: "Forine", h: "1533", p: "d268", u: "D3129B8-A", b: "6 Mrd", d: "Überraschend bevölkerungsreiche (6 Mrd!) Diktatur auf einer eisigen Kleinswelt, nur spurengasige Atmosphäre. Schlechter Sternenhafen (D).", c: ""},
  {n: "Mertactor", h: "1537", p: "d268", u: "B562732-B", b: "10 Mio", d: ">> HAUPTSTADT VON DISTRICT 268. Reiche Welt, oligarchisch, sehr lockeres Waffenrecht (nur Energiewaffen verboten). Klasse-B-Hafen.", c: ""},
  {n: "Talchek", h: "1631", p: "d268", u: "C7B1442-8", b: "60 Tsd", d: "Fluid-Höllenwelt mit ätzender (corrosive) Atmosphäre – nur mit Vollschutzanzug begehbar. Nichtindustriell, Demokratie.", c: ""},
  {n: "Milagro", h: "1632", p: "d268", u: "E31178A-7", b: "90 Mio", d: "Vakuumwelt mit 90 Mio Einwohnern unter strengstem Waffenrecht, kein Sternenhafen (E).", c: ""},
  {n: "Pagaton", h: "1634", p: "d268", u: "C769873-4", b: "900 Mio", d: "Balkanisierte Welt mit 900 Mio Einwohnern und TL 4 – gefährlich voll und rückständig.", c: ""},
  {n: "Binges", h: "1635", p: "d268", u: "A500231-A", b: "700", d: "Vakuumwelt mit Klasse-A-Hafen (Sternschiffbau!) aber nur 700 Einwohnern – ein Geheimtipp für Reparaturen.", c: ""},
  {n: "Emape", h: "0133", p: "imp", u: "B564500-B", b: "500 Tsd", d: "Staatenlose Grenzwelt: keine Regierung, kein Gesetz, aber Klasse-B-Hafen und TL B.", c: ""},
  {n: "Raweh", h: "0139", p: "imp", u: "B430300-B", b: "9 Tsd", d: "Wüsten-Vakuumwelt ohne Regierung und Gesetz, Klasse-B-Hafen. Typischer Frontier-Außenposten.", c: ""},
  {n: "Saxe", h: "0231", p: "imp", u: "EAA5543-8", b: "900 Tsd", d: "Riesige Welt mit exotischer Atmosphäre, Repräsentative Demokratie, kein Sternenhafen (E).", c: ""},
  {n: "Andor", h: "0236", p: "imp", u: "C695735-9", b: "60 Mio", d: "Oligarchie in der Five-Sisters-Frontier, dichte tainted Atmosphäre, Klasse-C-Hafen.", c: ""},
  {n: "Gothe", h: "0332", p: "imp", u: "E42159B-7", b: "300 Tsd", d: "Vakuum-Wüstenwelt unter unpersönlicher Bürokratie mit extremstem Recht (Kontrollierte Bewegungsfreiheit). Kein Sternenhafen (E).", c: ""},
  {n: "Mirriam", h: "0333", p: "imp", u: "B9998A6-A", b: "500 Mio", d: "Charismatischer Diktator über 500 Mio Einwohner. Dichte tainted Atmosphäre, 90% Wasser, Klasse-B-Hafen.", c: ""},
  {n: "Candory", h: "0336", p: "imp", u: "C593634-8", b: "9 Mio", d: "Oligarchie, dichte tainted Atmosphäre, Klasse-C-Hafen.", c: ""},
  {n: "Wonderay", h: "0340", p: "imp", u: "E88A47A-4", b: "20 Tsd", d: "Wasserwelt (100%) mit winziger, balkanisierter Bevölkerung, kein Waffenrecht, kein Sternenhafen. TL 4 (Verbrennungsmotor).", c: ""},
  {n: "Jone", h: "0433", p: "imp", u: "B792785-9", b: "80 Mio", d: "Beamtenherrschaft über 80 Mio Einwohner, dichte tainted Atmosphäre, Klasse-B-Hafen.", c: ""},
  {n: "Ucella", h: "0532", p: "imp", u: "D574654-7", b: "4 Mio", d: "Feudale Technokratie, tainted Atmosphäre, armer Sternenhafen (D).", c: ""},
  {n: "Penelope", h: "0533", p: "imp", u: "C560642-4", b: "3 Mio", d: "Wüstenwelt mit Repräsentativer Demokratie, TL 4, Klasse-C-Hafen.", c: ""},
  {n: "Karin", h: "0534", p: "imp", u: "A767768-C", b: "40 Mio", d: "Gartenwelt unter imperialer Kolonialverwaltung, Klasse-A-Hafen, Robotik (TL C).", c: ""},
  {n: "Wonstar", h: "0538", p: "imp", u: "B555741-7", b: "90 Mio", d: "Repräsentative Demokratie mit minimalem Recht, Klasse-B-Hafen, 90 Mio Einwohner.", c: ""},
  {n: "Froin", h: "0539", p: "imp", u: "C535225-9", b: "600 (!)", d: "Kaum besiedelt (600 Einwohner), Vakuumwelt, beteiligende Demokratie.", c: ""},
  {n: "Quhaiathat", h: "0637", p: "imp", u: "C31479B-9", b: "20 Mio", d: "Aslan-Kontrollwelt in der Five-Sisters-Grenzregion: unpersönliche Bürokratie mit Bewegungskontrolle über 20 Mio Einwohner.", c: ""},
  {n: "Lakou", h: "0638", p: "imp", u: "E779454-7", b: "60 Tsd", d: "90% Wasser, feudale Technokratie, kein Sternenhafen (E).", c: ""},
  {n: "Ralhe", h: "0731", p: "imp", u: "E424574-8", b: "800 Tsd", d: "Balkanisierte Vakuumwelt, kein Sternenhafen (E).", c: ""},
  {n: "Iderati", h: "0732", p: "imp", u: "A887798-C", b: "20 Mio", d: ">> HAUPTSTADT DER FIVE SISTERS SUBSECTOR: imperiale Verwaltungswelt, Klasse-A-Hafen, unpersönliche Bürokratie, Robotik (TL C). Turbulente Grenzregion.", c: ""},
  {n: "Tondoul", h: "0739", p: "imp", u: "E5136A7-7", b: "7 Mio", d: "Vakuumwelt unter charismatischem Diktator, kein Sternenhafen (E).", c: ""},
  {n: "Anselhome", h: "0820", p: "imp", u: "C310588-8", b: "600 Tsd", d: "Vakuumwelt der Querion-Subsector (Imperium), Beamtenherrschaft, strenge Gesetze.", c: ""},
  {n: "Ochecate", h: "0837", p: "imp", u: "E747569-7", b: "200 Tsd", d: "Kolonialverwaltung, tainted dünne Atmosphäre, 70% Wasser, kein Sternenhafen.", c: ""},
  {n: "Mewey", h: "0838", p: "imp", u: "D786799-5", b: "70 Mio", d: "Dicht bevölkerte Frontier-Welt (70 Mio) unter unpersönlicher Bürokratie und strengem Waffenrecht, armer Hafen (D), TL 5.", c: ""},
  {n: "Frenzie", h: "1116", p: "imp", u: "A200436-A", b: "10 Tsd", d: "Kleine Vakuumwelt der Vilis-Subsector, oligarchisch regiert. Winzige Bevölkerung, Klasse-A-Hafen – Stützpunkt im Grenzgebiet.", c: ""},
  {n: "Denotam", h: "1413", p: "imp", u: "B739573-A", b: "300 Tsd", d: "Balkanisierte Welt der Vilis-Subsector, 90% Wasser. Nichtindustriell – importiert Außentechnologie, um den Sternenflug zu halten.", c: ""},
  {n: "Mille Falcs", h: "1637", p: "imp", u: "B9A2469-C", b: "–", d: "Imperiale Welt mit exotischer Atmosphäre, Klasse-B-Hafen, TL C.", c: ""},
  {n: "Lunion", h: "2124", p: "imp", u: "A995984-D", b: "8 Mrd", d: ">> Subsector-Hauptstadt der Lunion-Subsector: Industriewelt mit 8 Milliarden Einwohnern, dichter (tainted) Atmosphäre, Klasse-A-Hafen, Holo-Technologie (TL D). Zentrum des Imperialen Handels am Rand der Sword Worlds.", c: ""},
  {n: "Strouden", h: "2327", p: "imp", u: "A745988-D", b: "9 Mrd", d: "Industriewelt unter Beamtenherrschaft, 9 Milliarden Einwohner, dünne tainted Atmosphäre, hohes Waffenrecht. Klasse-A-Hafen.", c: ""}
];

var POLN = {"imp": "Drittes Imperium", "sw": "Sword Worlds Confederation", "dar": "Darrian Confederation", "d268": "District 268", "kamp": "Kampagnenwelt (Hausregel)"};
var POLCOL = {"imp": "#a0673f", "sw": "#8b5cf6", "dar": "#6b7480", "d268": "#22c58b", "kamp": "#b8912e"};
var ROUTE_NEW = ["Flammarion", "Faldor", "Datrillian", "Caladbolg", "Steel", "Mithril"];
var ROUTE_OLD = ["Flammarion", "567-908", "Walston"];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function findWelt(q) {
  q = q.toLowerCase().trim();
  var hits = WELTEN.filter(function (w) { return w.n.toLowerCase().indexOf(q) === 0; });
  if (!hits.length) {
    hits = WELTEN.filter(function (w) { return w.n.toLowerCase().indexOf(q) !== -1; });
  }
  return hits;
}

function weltCard(w, details) {
  var col = POLCOL[w.p] || "#555";
  var s = '<div style="background:#0b1020;border:1px solid #2b3a67;border-radius:8px;padding:8px 12px;color:#dbe4f3;font-size:13px;line-height:1.5">';
  s += '<div style="font-size:16px;font-weight:bold;color:#fff">' + esc(w.n) +
       ' <span style="font-weight:normal;color:#93a3c8;font-size:12px">(SM ' + esc(w.h) + ')</span></div>';
  s += '<div style="margin:2px 0 6px 0"><span style="background:' + col + ';color:#fff;border-radius:10px;padding:1px 8px;font-size:11px">' +
       esc(POLN[w.p] || w.p) + '</span></div>';
  s += '<div style="font-family:monospace;color:#ffd166">UWP: ' + esc(w.u) +
       ' &nbsp;|&nbsp; Bevoelkerung: ' + esc(w.b) + '</div>';
  if (details && w.d) {
    s += '<div style="margin-top:4px;color:#c7d2e8">' + esc(w.d) + '</div>';
  }
  if (details && w.c) {
    s += '<div style="margin-top:6px;background:rgba(255,209,102,0.12);border-left:3px solid #ffd166;padding:5px 8px;color:#ffe9b3;font-size:12px"><b style="color:#ffd166">Kampagne:</b> ' + esc(w.c) + '</div>';
  }
  s += '</div>';
  return s;
}

function createHandouts() {
  var existing = {};
  findObjs({ type: "handout" }).forEach(function (h) {
    var n = h.get("name") || "";
    if (n.indexOf("Gazetteer: ") === 0) {
      existing[n.slice(11).toLowerCase()] = true;
    }
  });
  var created = 0;
  WELTEN.forEach(function (w) {
    if (existing[w.n.toLowerCase()]) return;
    var h = createObj("handout", { name: "Gazetteer: " + w.n, inplayerjroster: true });
    h.set("notes", weltCard(w, true) +
      '<div style="color:#555;font-size:11px;margin-top:6px">Automatisch vom Weltdaten-Bot erstellt.</div>');
    created++;
  });
  log("Weltdaten-Bot: " + created + " Handouts angelegt.");
  sendChat("Weltdaten-Bot", '/w gm Gazetteer angelegt: ' + created + ' neue Handouts.');
}

on("ready", function () {
  createHandouts();
  log("Weltdaten-Bot bereit. Befehle: !welt <Name>, !welten, !route");
});

on("chat:message", function (msg) {
  if (msg.type !== "api") return;
  var t = msg.content.trim();
  if (t.indexOf("!welt ") === 0) {
    var q = t.slice(6);
    var hits = findWelt(q);
    if (hits.length === 0) {
      sendChat("Weltdaten-Bot", '<div style="color:#f88">Keine Welt gefunden fuer "' + esc(q) + '".</div>');
    } else if (hits.length > 3) {
      sendChat("Weltdaten-Bot", '<div style="color:#ffd166">' + hits.length + ' Treffer: ' +
        hits.slice(0, 12).map(function (w) { return w.n; }).join(", ") + '</div>');
    } else {
      hits.forEach(function (w) { sendChat("Weltdaten-Bot", weltCard(w, true)); });
    }
  } else if (t === "!welten") {
    var last = null, out = '<div style="background:#0b1020;border:1px solid #2b3a67;border-radius:8px;padding:8px 12px;color:#dbe4f3;font-size:12px;line-height:1.6">';
    WELTEN.forEach(function (w) {
      if (w.p !== last) {
        last = w.p;
        out += '<div style="margin-top:6px;font-weight:bold;color:' + (POLCOL[w.p] || "#fff") + '">' + esc(POLN[w.p] || w.p) + '</div>';
      }
      out += esc(w.n) + ' <span style="color:#5b6b8c">(' + esc(w.h) + ')</span>; ';
    });
    out += '</div>';
    sendChat("Weltdaten-Bot", out);
  } else if (t === "!route") {
    var out2 = '<div style="background:#0b1020;border:1px solid #2b3a67;border-radius:8px;padding:8px 12px;color:#dbe4f3;font-size:13px;line-height:1.7">';
    out2 += '<div style="color:#ffd166;font-weight:bold">Aktuelle Route (Mithril-Lieferung, 100.000 Cr):</div>';
    out2 += '<span style="color:#ffd166">' + ROUTE_NEW.join('</span> <span style="color:#7f93c4">&#8594;</span> <span style="color:#ffd166">') + '</span>';
    out2 += '<div style="margin-top:6px;color:#93a3c8">Bisherige Route (Walston-Auftrag):</div>';
    out2 += '<span style="color:#93a3c8">' + ROUTE_OLD.join('</span> <span style="color:#4a5878">&#8594;</span> <span style="color:#93a3c8">') + '</span>';
    out2 += '</div>';
    sendChat("Weltdaten-Bot", out2);
  }
});
