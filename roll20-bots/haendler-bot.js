// ============================================================
//  HAENDLER-BOT  v1.0  (Roll20 Mod/API-Skript)
//  Kampagne: Traveller - Spinward Marches Sudwest
//
//  Chat-Befehle:
//    !trade <Von> <Nach>   -> Handelsanalyse: Dauer, Preise,
//                             Marge/t, Gewinn fuer 12 t Laderaum
//    !trade <Von> <Nach> <Tonnen>
//    !waren <Welt>        -> Handelsklassen & UWP einer Welt
//
//  Preismodell: an Mongoose angelehnt, Konstanten oben im
//  GUETER-Array anpassbar. Der SL kann Preise frei
//  ueberschreiben - das Modell liefert nur Orientierung.
// ============================================================

// WELTDATEN (aus der Kampagnenkarte generiert)
var WORLDS = [{"n": "Asteltine", "h": "0931", "pol": "d268", "uwp": "B7A7402-A", "port": "B", "tl": 10, "law": 2, "pop": 4, "codes": ["Ni"]}, {"n": "Avastan", "h": "1037", "pol": "d268", "uwp": "C433520-A", "port": "C", "tl": 10, "law": 0, "pop": 5, "codes": ["Ni", "Po"]}, {"n": "Binges", "h": "1635", "pol": "d268", "uwp": "A500231-A", "port": "A", "tl": 10, "law": 1, "pop": 2, "codes": ["Va"]}, {"n": "Bowman", "h": "1132", "pol": "d268", "uwp": "D000300-9", "port": "D", "tl": 9, "law": 0, "pop": 3, "codes": ["Va"]}, {"n": "Collace", "h": "1237", "pol": "d268", "uwp": "B628943-D", "port": "B", "tl": 13, "law": 3, "pop": 9, "codes": ["In"]}, {"n": "Datrillian", "h": "1331", "pol": "d268", "uwp": "E427633-8", "port": "E", "tl": 8, "law": 3, "pop": 6, "codes": ["Ni"]}, {"n": "Dawnworld", "h": "1531", "pol": "d268", "uwp": "E885000-0", "port": "E", "tl": 0, "law": 0, "pop": 0, "codes": []}, {"n": "Elixabeth", "h": "1532", "pol": "d268", "uwp": "B426467-8", "port": "B", "tl": 8, "law": 7, "pop": 4, "codes": ["Ni"]}, {"n": "Faldor", "h": "1131", "pol": "d268", "uwp": "E5936A7-5", "port": "E", "tl": 5, "law": 7, "pop": 6, "codes": ["Ni"]}, {"n": "Flexos", "h": "1233", "pol": "d268", "uwp": "E5A1422-8", "port": "E", "tl": 8, "law": 2, "pop": 4, "codes": ["Ni", "De"]}, {"n": "Forine", "h": "1533", "pol": "d268", "uwp": "D3129B8-A", "port": "D", "tl": 10, "law": 8, "pop": 9, "codes": ["In", "Va"]}, {"n": "Inchin", "h": "0938", "pol": "d268", "uwp": "D42035A-A", "port": "D", "tl": 10, "law": 10, "pop": 3, "codes": ["Po"]}, {"n": "Judice", "h": "1337", "pol": "d268", "uwp": "E9B2000-0", "port": "E", "tl": 0, "law": 0, "pop": 0, "codes": ["De"]}, {"n": "Mertactor", "h": "1537", "pol": "d268", "uwp": "B562732-B", "port": "B", "tl": 11, "law": 2, "pop": 7, "codes": ["De"]}, {"n": "Milagro", "h": "1632", "pol": "d268", "uwp": "E31178A-7", "port": "E", "tl": 7, "law": 10, "pop": 7, "codes": ["Va"]}, {"n": "Motmos", "h": "1340", "pol": "d268", "uwp": "B68468B-5", "port": "B", "tl": 5, "law": 11, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Noctocol", "h": "1433", "pol": "d268", "uwp": "E7A5747-8", "port": "E", "tl": 8, "law": 7, "pop": 7, "codes": []}, {"n": "Pagaton", "h": "1634", "pol": "d268", "uwp": "C769873-4", "port": "C", "tl": 4, "law": 3, "pop": 8, "codes": []}, {"n": "Pavabid", "h": "1238", "pol": "d268", "uwp": "C6678D8-6", "port": "C", "tl": 6, "law": 8, "pop": 8, "codes": ["Ag", "Ri"]}, {"n": "Singer", "h": "0940", "pol": "d268", "uwp": "D553774-6", "port": "D", "tl": 6, "law": 4, "pop": 7, "codes": ["Po"]}, {"n": "Squallia", "h": "1133", "pol": "d268", "uwp": "C438679-9", "port": "C", "tl": 9, "law": 9, "pop": 6, "codes": ["Ni"]}, {"n": "Talchek", "h": "1631", "pol": "d268", "uwp": "C7B1442-8", "port": "C", "tl": 8, "law": 2, "pop": 4, "codes": ["Ni", "De"]}, {"n": "Talos", "h": "1436", "pol": "d268", "uwp": "E433532-9", "port": "E", "tl": 9, "law": 2, "pop": 5, "codes": ["Ni", "Po"]}, {"n": "Tarkine", "h": "1434", "pol": "d268", "uwp": "C566662-7", "port": "C", "tl": 7, "law": 2, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Tarsus", "h": "1138", "pol": "d268", "uwp": "B584620-A", "port": "B", "tl": 10, "law": 0, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Trexalon", "h": "1339", "pol": "d268", "uwp": "B561851-C", "port": "B", "tl": 12, "law": 1, "pop": 8, "codes": ["De"]}, {"n": "Walston", "h": "1232", "pol": "d268", "uwp": "C544338-8", "port": "C", "tl": 8, "law": 8, "pop": 3, "codes": []}, {"n": "Bularia", "h": "0430", "pol": "dar", "uwp": "C774622-5", "port": "C", "tl": 5, "law": 2, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Condaria", "h": "0528", "pol": "dar", "uwp": "E54779B-5", "port": "E", "tl": 5, "law": 11, "pop": 7, "codes": ["Ag"]}, {"n": "Darrian", "h": "0627", "pol": "dar", "uwp": "A463955-G", "port": "A", "tl": 16, "law": 5, "pop": 9, "codes": []}, {"n": "Debarre", "h": "0830", "pol": "dar", "uwp": "B854123-9", "port": "B", "tl": 9, "law": 3, "pop": 1, "codes": []}, {"n": "Dorannia", "h": "0530", "pol": "dar", "uwp": "E42158A-8", "port": "E", "tl": 8, "law": 10, "pop": 5, "codes": ["Ni", "Po"]}, {"n": "Garoo", "h": "0130", "pol": "dar", "uwp": "A2008CB-A", "port": "A", "tl": 10, "law": 11, "pop": 8, "codes": ["Va"]}, {"n": "Mire", "h": "0527", "pol": "dar", "uwp": "A665A95-C", "port": "A", "tl": 12, "law": 5, "pop": 10, "codes": ["Ag"]}, {"n": "Nosea", "h": "0724", "pol": "dar", "uwp": "B4326BB-C", "port": "B", "tl": 12, "law": 11, "pop": 6, "codes": ["Ni", "Po", "De"]}, {"n": "Spume", "h": "0727", "pol": "dar", "uwp": "C540200-A", "port": "C", "tl": 10, "law": 0, "pop": 2, "codes": ["Po", "De"]}, {"n": "Torment", "h": "0721", "pol": "dar", "uwp": "X433268-6", "port": "E", "tl": 6, "law": 8, "pop": 2, "codes": ["Po"]}, {"n": "Andor", "h": "0236", "pol": "imp", "uwp": "C695735-9", "port": "C", "tl": 9, "law": 5, "pop": 7, "codes": ["Ag"]}, {"n": "Anselhome", "h": "0820", "pol": "imp", "uwp": "C310588-8", "port": "C", "tl": 8, "law": 8, "pop": 5, "codes": ["Ni", "Va"]}, {"n": "Candory", "h": "0336", "pol": "imp", "uwp": "C593634-8", "port": "C", "tl": 8, "law": 4, "pop": 6, "codes": ["Ni"]}, {"n": "Denotam", "h": "1413", "pol": "imp", "uwp": "B739573-A", "port": "B", "tl": 10, "law": 3, "pop": 5, "codes": ["Ni"]}, {"n": "Emape", "h": "0133", "pol": "imp", "uwp": "B564500-B", "port": "B", "tl": 11, "law": 0, "pop": 5, "codes": ["Ag", "Ni"]}, {"n": "Frenzie", "h": "1116", "pol": "imp", "uwp": "A200436-A", "port": "A", "tl": 10, "law": 6, "pop": 4, "codes": ["Ni", "Va"]}, {"n": "Froin", "h": "0539", "pol": "imp", "uwp": "C535225-9", "port": "C", "tl": 9, "law": 5, "pop": 2, "codes": []}, {"n": "Gothe", "h": "0332", "pol": "imp", "uwp": "E42159B-7", "port": "E", "tl": 7, "law": 11, "pop": 5, "codes": ["Ni", "Po"]}, {"n": "Iderati", "h": "0732", "pol": "imp", "uwp": "A887798-C", "port": "A", "tl": 12, "law": 8, "pop": 7, "codes": ["Ag", "Ri"]}, {"n": "Jone", "h": "0433", "pol": "imp", "uwp": "B792785-9", "port": "B", "tl": 9, "law": 5, "pop": 7, "codes": ["De"]}, {"n": "Karin", "h": "0534", "pol": "imp", "uwp": "A767768-C", "port": "A", "tl": 12, "law": 8, "pop": 7, "codes": ["Ag", "Ri"]}, {"n": "Lakou", "h": "0638", "pol": "imp", "uwp": "E779454-7", "port": "E", "tl": 7, "law": 4, "pop": 4, "codes": ["Ni"]}, {"n": "Lunion", "h": "2124", "pol": "imp", "uwp": "A995984-D", "port": "A", "tl": 13, "law": 4, "pop": 9, "codes": ["Ag", "In"]}, {"n": "Mewey", "h": "0838", "pol": "imp", "uwp": "D786799-5", "port": "D", "tl": 5, "law": 9, "pop": 7, "codes": ["Ag", "Ri"]}, {"n": "Mille Falcs", "h": "1637", "pol": "imp", "uwp": "B9A2469-C", "port": "B", "tl": 12, "law": 9, "pop": 4, "codes": ["Ni", "De"]}, {"n": "Mirriam", "h": "0333", "pol": "imp", "uwp": "B9998A6-A", "port": "B", "tl": 10, "law": 6, "pop": 8, "codes": []}, {"n": "Ochecate", "h": "0837", "pol": "imp", "uwp": "E747569-7", "port": "E", "tl": 7, "law": 9, "pop": 5, "codes": ["Ag", "Ni"]}, {"n": "Penelope", "h": "0533", "pol": "imp", "uwp": "C560642-4", "port": "C", "tl": 4, "law": 2, "pop": 6, "codes": ["Ni", "De"]}, {"n": "Quhaiathat", "h": "0637", "pol": "imp", "uwp": "C31479B-9", "port": "C", "tl": 9, "law": 11, "pop": 7, "codes": ["Va"]}, {"n": "Ralhe", "h": "0731", "pol": "imp", "uwp": "E424574-8", "port": "E", "tl": 8, "law": 4, "pop": 5, "codes": ["Ni"]}, {"n": "Raweh", "h": "0139", "pol": "imp", "uwp": "B430300-B", "port": "B", "tl": 11, "law": 0, "pop": 3, "codes": ["Po", "De"]}, {"n": "Saxe", "h": "0231", "pol": "imp", "uwp": "EAA5543-8", "port": "E", "tl": 8, "law": 3, "pop": 5, "codes": ["Ni"]}, {"n": "Strouden", "h": "2327", "pol": "imp", "uwp": "A745988-D", "port": "A", "tl": 13, "law": 8, "pop": 9, "codes": ["Ag", "In"]}, {"n": "Tondoul", "h": "0739", "pol": "imp", "uwp": "E5136A7-7", "port": "E", "tl": 7, "law": 7, "pop": 6, "codes": ["Ni", "Va"]}, {"n": "Ucella", "h": "0532", "pol": "imp", "uwp": "D574654-7", "port": "D", "tl": 7, "law": 4, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Wonderay", "h": "0340", "pol": "imp", "uwp": "E88A47A-4", "port": "E", "tl": 4, "law": 10, "pop": 4, "codes": ["Ni", "Wa"]}, {"n": "Wonstar", "h": "0538", "pol": "imp", "uwp": "B555741-7", "port": "B", "tl": 7, "law": 1, "pop": 7, "codes": ["Ag"]}, {"n": "567-908", "h": "1230", "pol": "kamp", "uwp": "E864000-0 (Hausregel)", "port": "E", "tl": 0, "law": 0, "pop": 0, "codes": []}, {"n": "Anduril", "h": "1026", "pol": "sw", "uwp": "B985855-B", "port": "B", "tl": 11, "law": 5, "pop": 8, "codes": ["Ag", "Ri"]}, {"n": "Beater", "h": "1424", "pol": "sw", "uwp": "B685686-A", "port": "B", "tl": 10, "law": 6, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Biter", "h": "1526", "pol": "sw", "uwp": "B354623-A", "port": "B", "tl": 10, "law": 3, "pop": 6, "codes": ["Ag", "Ni"]}, {"n": "Caladbolg", "h": "1329", "pol": "sw", "uwp": "B565776-A", "port": "B", "tl": 10, "law": 6, "pop": 7, "codes": ["Ag", "Ri"]}, {"n": "Caliburn", "h": "1430", "pol": "sw", "uwp": "E000514-A", "port": "E", "tl": 10, "law": 4, "pop": 5, "codes": ["Ni", "Va"]}, {"n": "Colada", "h": "1022", "pol": "sw", "uwp": "B564685-B", "port": "B", "tl": 11, "law": 5, "pop": 6, "codes": ["Ag", "Ni", "Ri"]}, {"n": "Durendal", "h": "1523", "pol": "sw", "uwp": "B687734-B", "port": "B", "tl": 11, "law": 4, "pop": 7, "codes": ["Ag", "Ri"]}, {"n": "Dyrnwyn", "h": "1522", "pol": "sw", "uwp": "B958812-A", "port": "B", "tl": 10, "law": 2, "pop": 8, "codes": ["Ag"]}, {"n": "Enos", "h": "1130", "pol": "sw", "uwp": "E35059B-4", "port": "E", "tl": 4, "law": 11, "pop": 5, "codes": ["Ni", "Po", "De"]}, {"n": "Excalibur", "h": "1225", "pol": "sw", "uwp": "B424755-A", "port": "B", "tl": 10, "law": 5, "pop": 7, "codes": []}, {"n": "Flamarion", "h": "0930", "pol": "sw", "uwp": "A623514-B", "port": "A", "tl": 11, "law": 4, "pop": 5, "codes": ["Ni", "Po"]}, {"n": "Gram", "h": "1223", "pol": "sw", "uwp": "A895957-C", "port": "A", "tl": 12, "law": 7, "pop": 9, "codes": ["Ag", "In"]}, {"n": "Gungnir", "h": "1221", "pol": "sw", "uwp": "B544779-8", "port": "B", "tl": 8, "law": 9, "pop": 7, "codes": ["Ag"]}, {"n": "Hofud", "h": "1524", "pol": "sw", "uwp": "B666853-A", "port": "B", "tl": 10, "law": 3, "pop": 8, "codes": ["Ag", "Ri"]}, {"n": "Hrunting", "h": "0921", "pol": "sw", "uwp": "B563747-9", "port": "B", "tl": 9, "law": 7, "pop": 7, "codes": []}, {"n": "Joyeuse", "h": "1123", "pol": "sw", "uwp": "B564778-A", "port": "B", "tl": 10, "law": 8, "pop": 7, "codes": ["Ag", "Ri"]}, {"n": "Mithril", "h": "1628", "pol": "sw", "uwp": "E568000-0", "port": "E", "tl": 0, "law": 0, "pop": 0, "codes": []}, {"n": "Mjolnir", "h": "1121", "pol": "sw", "uwp": "B530544-A", "port": "B", "tl": 10, "law": 4, "pop": 5, "codes": ["Ni", "Po", "De"]}, {"n": "Narsil", "h": "0927", "pol": "sw", "uwp": "B574A55-A", "port": "B", "tl": 10, "law": 5, "pop": 10, "codes": ["Ag", "In"]}, {"n": "Orcrist", "h": "1126", "pol": "sw", "uwp": "B8A6733-A", "port": "B", "tl": 10, "law": 3, "pop": 7, "codes": []}, {"n": "Sacnoth", "h": "1325", "pol": "sw", "uwp": "A775956-C", "port": "A", "tl": 12, "law": 6, "pop": 9, "codes": ["Ag", "In"]}, {"n": "Steel", "h": "1529", "pol": "sw", "uwp": "E655000-0", "port": "E", "tl": 0, "law": 0, "pop": 0, "codes": []}, {"n": "Sting", "h": "1525", "pol": "sw", "uwp": "B645796-A", "port": "B", "tl": 10, "law": 6, "pop": 7, "codes": ["Ag"]}, {"n": "Tizon", "h": "0922", "pol": "sw", "uwp": "B586887-A", "port": "B", "tl": 10, "law": 7, "pop": 8, "codes": ["Ag", "Ri"]}, {"n": "Tyrfing (Tyr)", "h": "1324", "pol": "sw", "uwp": "B637735-A", "port": "B", "tl": 10, "law": 5, "pop": 7, "codes": []}];

// Handelsmodell (an Mongoose Traveller angelehnt, anpassbar):
// Basispreise in Cr/Tonne; Faktoren nach Handelsklasse der Welt.
var GUETER = [
  {g:"Nahrungsmittel", base:500,
   buy:{Ag:0.6, Ri:0.8}, buyDef:1.1,
   sell:{Ag:0.5, In:1.6, Ni:1.3, Wa:1.1}, sellDef:0.9},
  {g:"Textilien & Konsumgueter", base:800,
   buy:{Ag:0.7, Ri:0.9}, buyDef:1.1,
   sell:{In:1.4, Ni:1.2}, sellDef:0.9},
  {g:"Medizinprodukte", base:5000,
   buy:{In:0.8, Ri:0.9}, buyDef:1.2,
   sell:{Ni:1.8}, sellDef:1.0},
  {g:"Industrieprodukte", base:2000,
   buy:{In:0.7}, buyDef:1.15,
   sell:{Ni:1.5, Ag:1.3, Ri:1.1}, sellDef:0.9},
  {g:"Maschinen & Ersatzteile", base:3500,
   buy:{In:0.75}, buyDef:1.15,
   sell:{Ni:1.4}, sellDef:0.95},
  {g:"Hightech-Komponenten", base:9000,
   buy:{In:0.85}, buyDef:1.2,
   sell:{}, sellDef:1.0},
  {g:"Rohstoffe & Erze", base:400,
   buy:{Ni:0.7, Po:0.7, Va:0.8}, buyDef:1.1,
   sell:{In:1.6}, sellDef:0.85},
  {g:"Luxusgueter", base:8000,
   buy:{Ri:0.9, In:0.95}, buyDef:1.15,
   sell:{Ag:1.4, Ni:1.3}, sellDef:0.9},
  {g:"Waffen & Ruestung", base:4000,
   buy:{In:0.9}, buyDef:1.1,
   sell:{}, sellDef:1.0}
];

// TL-abhaengige Zuschlaege auf Verkaufsfaktor
function tlSellBonus(w) {
  if (w.tl >= 12) return 1.0;
  if (w.tl >= 9) return 1.0;
  if (w.tl >= 6) return 1.15;
  return 1.3;  // technologierueckstaendige Welten zahlen Aufschlag
}

function preis(gut, w, kauf) {
  var m = kauf ? gut.buy : gut.sell;
  var f = gut.buyDef, hit = false;
  for (var c in m) { if (w.codes.indexOf(c) !== -1) { f = m[c]; hit = true; break; } }
  if (!kauf) f = f * tlSellBonus(w);
  return gut.base * f;
}

function analyse(von, nach) {
  var rows = [];
  GUETER.forEach(function (gut) {
    var einkauf = preis(gut, von, true);
    var verkauf = preis(gut, nach, false);
    var marge = verkauf - einkauf;
    var erlaubt = true, hinweis = "";
    if (gut.g.indexOf("Waffen") === 0) {
      if (nach.law >= 8) { erlaubt = false; hinweis = "Law " + nach.law + ": Einfuhr verboten (Schmuggel-Risiko)"; }
      else if (nach.law <= 3) hinweis = "Law " + nach.law + ": freier Markt, Aufschlag";
    }
    if (gut.g.indexOf("Hightech") === 0 && von.tl < 10) { erlaubt = false; hinweis = "Quellwelt TL " + von.tl + " produziert keine Hightech"; }
    rows.push({gut: gut.g, einkauf: Math.round(einkauf), verkauf: Math.round(verkauf),
               marge: Math.round(marge), erlaubt: erlaubt, hinweis: hinweis});
  });
  rows.sort(function (a, b) { return (b.erlaubt ? b.marge : -1e9) - (a.erlaubt ? a.marge : -1e9); });
  return rows;
}

function hexDist(h1, h2) {
  function axial(h) {
    var col = parseInt(h.slice(0, 2), 10), row = parseInt(h.slice(2), 10);
    return [col - (row - (row % 2)) / 2, row];
  }
  var a = axial(h1), b = axial(h2);
  var dx = a[0] - b[0], dz = a[1] - b[1], dy = -dx - dz;
  return Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
}

function route(vonW, nachW) {
  var d = hexDist(vonW.h, nachW.h);
  var jumps = Math.ceil(d / 2);
  var tage = jumps * 7 + 2;   // 1 Woche pro Sprung + 2 Tage Hafen/Manoever
  return {dist: d, jumps: jumps, tage: tage};
}


function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function findW(q) {
  q = q.toLowerCase().trim();
  return WORLDS.filter(function (w) { return w.n.toLowerCase() === q; })[0] ||
         WORLDS.filter(function (w) { return w.n.toLowerCase().indexOf(q) === 0; })[0] ||
         WORLDS.filter(function (w) { return w.n.toLowerCase().indexOf(q) !== -1; })[0];
}

function tradeCard(von, nach, t) {
  var r = route(von, nach);
  var rows = analyse(von, nach);
  var best = null;
  rows.forEach(function (x) { if (x.erlaubt && x.marge > 0 && (!best || x.marge > best.marge)) best = x; });
  var s = '<div style="background:#0b1020;border:1px solid #2b3a67;border-radius:8px;padding:8px 12px;color:#dbe4f3;font-size:13px;line-height:1.55">';
  s += '<div style="font-size:15px;font-weight:bold;color:#fff">&#128176; Handelsanalyse: ' + esc(von.n) + ' &#8594; ' + esc(nach.n) + '</div>';
  s += '<div style="color:#93a3c8;font-size:11.5px;margin:2px 0 6px 0">' +
       'Distanz ' + r.dist + ' Hexe(n) · ' + r.jumps + ' Sprung/Spr&uuml;nge (Jump 2) · Dauer ca. ' + r.tage + ' Tage · ' +
       'Klassen: ' + (von.codes.join(", ") || "-") + ' &#8594; ' + (nach.codes.join(", ") || "-") + '</div>';
  s += '<table style="border-collapse:collapse;width:100%;font-size:12px">';
  s += '<tr style="color:#8ea0cc"><td>Gut</td><td>EK Cr/t</td><td>VK Cr/t</td><td><b>Marge/t</b></td><td>' + t + ' t</td></tr>';
  rows.slice(0, 6).forEach(function (x) {
    var c = x.marge > 0 ? "#22c58b" : "#f87";
    var star = (best && x.gut === best.gut) ? " &#11088;" : "";
    s += '<tr><td style="padding:2px 10px 2px 0">' + esc(x.gut) + star + '</td><td>' + fmt(x.einkauf) +
         '</td><td>' + fmt(x.verkauf) + '</td><td style="color:' + c + ';font-weight:bold">' + fmt(x.marge) +
         '</td><td>' + (x.erlaubt ? fmt(x.marge * t) : "verboten") + '</td></tr>';
    if (!x.erlaubt) s += '<tr><td colspan="5" style="color:#fbbf24;font-size:10.5px;padding:0 0 4px 0">&#9888; ' + esc(x.hinweis) + '</td></tr>';
  });
  s += '</table>';
  if (best) {
    s += '<div style="margin-top:6px;color:#ffd166">Beste Fracht: <b>' + esc(best.gut) + '</b> – Gewinn mit ' + t + ' t: <b>' + fmt(best.marge * t) + ' Cr</b></div>';
  }
  s += '<div style="color:#7f93c4;font-size:10.5px;margin-top:4px">Hausmodell (an Mongoose angelehnt) – SL kann Preise frei ueberschreiben.</div>';
  s += '</div>';
  return s;
}

on("chat:message", function (msg) {
  if (msg.type !== "api") return;
  var t = msg.content.trim();
  var m = t.match(/^!trade\s+(\S+)(?:\s+|-&#8594;|&#8594;|\s+&#8594;\s+)?\s*([\w\d-]+)?\s*(\d+)?$/i);
  if (t.indexOf("!trade") === 0) {
    var parts = t.split(/\s+/);
    if (parts.length < 3) { sendChat("H&auml;ndler-Bot", "Benutzung: !trade <Von> <Nach> [Tonnen]"); return; }
    var von = findW(parts[1]), nach = findW(parts[2]);
    var tonnen = parseInt(parts[3], 10) || 12;
    if (!von || !nach) {
      sendChat("H&auml;ndler-Bot", '<span style="color:#f88">Welt nicht gefunden.</span>');
      return;
    }
    if (von === nach) {
      sendChat("H&auml;ndler-Bot", "Start und Ziel identisch.");
      return;
    }
    sendChat("H&auml;ndler-Bot", tradeCard(von, nach, tonnen));
    return;
  }
  if (t.indexOf("!waren") === 0) {
    var parts2 = t.split(/\s+/);
    var w = findW(parts2[1] || "");
    if (!w) { sendChat("H&auml;ndler-Bot", '<span style="color:#f88">Welt nicht gefunden.</span>'); return; }
    sendChat("H&auml;ndler-Bot",
      '<div style="background:#0b1020;border:1px solid #2b3a67;border-radius:8px;padding:8px 12px;color:#dbe4f3;font-size:13px">' +
      '<b style="color:#fff">' + esc(w.n) + '</b> (SM ' + w.h + ') · UWP ' + esc(w.uwp) +
      '<br>Port ' + w.port + ' · TL ' + w.tl + ' · Law ' + w.law +
      '<br>Handelsklassen: <b style="color:#ffd166">' + (w.codes.join(", ") || "-") + '</b></div>');
    return;
  }
});
