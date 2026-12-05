// ============================================================
//  HIGHNDRY-SCHIFFSBOT  v1.0  (Roll20 Mod/API-Skript)
//  Kampagne: Traveller - Spinward Marches Sudwest
//
//  Verwaltung der "HighnDry" (Typ-S-Scout, Jump 2) direkt im Chat:
//    !ship                -> Statuskarte (Hull, Fuel, Credits, Position)
//    !ship hull -5        -> Huelle aendern
//    !ship fuel +20        -> Treibstoff aendern
//    !ship credits -1000  -> Kasse aendern
//    !ship pos Faldor     -> Position setzen (auch Teilnamen)
//    !jump Mithril        -> Jump-Distanz von aktueller Position,
//                            benoetigte Spruenge (Jump 2), Treibstoff
//    !shippay             -> Monatsrate 40.000 Cr abziehen & protokollieren
//    !shiplog             -> letzte Ereignisse
//    !shipreset           -> Werte zuruecksetzen (nur SL)
//
//  Legt beim Start automatisch einen Charakter "HighnDry" an,
//  den du mit einem Token verknuepfen und auf die Karte setzen
//  kannst. Position & Werte sind im Charakter gespeichert.
// ============================================================

// ----- Konfiguration (anpassen nach Geschmack) -----
var SCHIFF = "HighnDry";
var JUMP_REICHWEITE = 2;          // Jump-2-Antrieb
var FUEL_PRO_SPRUNG = 10;        // Treibstoff (abstrakt) pro Sprung
var MONATSRATE = 40000;           // Credits pro Monat an den Scout-Service

var WORLDS = [
  {n: "Tizon", h: "0922"},
  {n: "Narsil", h: "0927"},
  {n: "Flamarion", h: "0930"},
  {n: "Colada", h: "1022"},
  {n: "Joyeuse", h: "1123"},
  {n: "Orcrist", h: "1126"},
  {n: "Gungnir", h: "1221"},
  {n: "Gram", h: "1223"},
  {n: "Excalibur", h: "1225"},
  {n: "Caliburn", h: "1430"},
  {n: "Hofud", h: "1524"},
  {n: "Sting", h: "1525"},
  {n: "Mithril", h: "1628"},
  {n: "Mire", h: "0527"},
  {n: "Darrian", h: "0627"},
  {n: "Torment", h: "0721"},
  {n: "Spume", h: "0727"},
  {n: "Frenzie", h: "1116"},
  {n: "Denotam", h: "1413"},
  {n: "Lunion", h: "2124"},
  {n: "Strouden", h: "2327"},
  {n: "Tarsus", h: "1138"},
  {n: "Walston", h: "1232"},
  {n: "Collace", h: "1237"},
  {n: "Pavabid", h: "1238"},
  {n: "Forine", h: "1533"},
  {n: "Mertactor", h: "1537"},
  {n: "Talchek", h: "1631"},
  {n: "Hrunting", h: "0921"},
  {n: "Anduril", h: "1026"},
  {n: "Tyrfing (Tyr)", h: "1324"},
  {n: "Sacnoth", h: "1325"},
  {n: "Caladbolg", h: "1329"},
  {n: "Dyrnwyn", h: "1522"},
  {n: "Durendal", h: "1523"},
  {n: "Beater", h: "1424"},
  {n: "Biter", h: "1526"},
  {n: "Steel", h: "1529"},
  {n: "Faldor", h: "1131"},
  {n: "Datrillian", h: "1331"},
  {n: "Iderati", h: "0732"},
  {n: "Mirriam", h: "0333"},
  {n: "Gothe", h: "0332"},
  {n: "Andor", h: "0236"},
  {n: "Mjolnir", h: "1121"},
  {n: "Garoo", h: "0130"},
  {n: "Bularia", h: "0430"},
  {n: "Dorannia", h: "0530"},
  {n: "Condaria", h: "0528"},
  {n: "Nosea", h: "0724"},
  {n: "Anselhome", h: "0820"},
  {n: "Debarre", h: "0830"},
  {n: "Emape", h: "0133"},
  {n: "Raweh", h: "0139"},
  {n: "Saxe", h: "0231"},
  {n: "Candory", h: "0336"},
  {n: "Wonderay", h: "0340"},
  {n: "Jone", h: "0433"},
  {n: "Ucella", h: "0532"},
  {n: "Penelope", h: "0533"},
  {n: "Karin", h: "0534"},
  {n: "Wonstar", h: "0538"},
  {n: "Froin", h: "0539"},
  {n: "Quhaiathat", h: "0637"},
  {n: "Lakou", h: "0638"},
  {n: "Ralhe", h: "0731"},
  {n: "Tondoul", h: "0739"},
  {n: "Ochecate", h: "0837"},
  {n: "Mewey", h: "0838"},
  {n: "Asteltine", h: "0931"},
  {n: "Inchin", h: "0938"},
  {n: "Singer", h: "0940"},
  {n: "Avastan", h: "1037"},
  {n: "Enos", h: "1130"},
  {n: "Bowman", h: "1132"},
  {n: "Squallia", h: "1133"},
  {n: "Flexos", h: "1233"},
  {n: "Judice", h: "1337"},
  {n: "Trexalon", h: "1339"},
  {n: "Motmos", h: "1340"},
  {n: "Noctocol", h: "1433"},
  {n: "Tarkine", h: "1434"},
  {n: "Talos", h: "1436"},
  {n: "Dawnworld", h: "1531"},
  {n: "Elixabeth", h: "1532"},
  {n: "Milagro", h: "1632"},
  {n: "Pagaton", h: "1634"},
  {n: "Binges", h: "1635"},
  {n: "Mille Falcs", h: "1637"},
  {n: "567-908", h: "1230"}
];

// ---- Hex-Distanz (Traveller odd-r: ungerade Zeilen halb verschoben) ----
function hexDist(h1, h2) {
  function axial(h) {
    var col = parseInt(h.slice(0, 2), 10), row = parseInt(h.slice(2), 10);
    return [col - (row - (row % 2)) / 2, row];
  }
  var a = axial(h1), b = axial(h2);
  var dx = a[0] - b[0], dz = a[1] - b[1], dy = -dx - dz;
  return Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
}

function findWorld(q) {
  q = q.toLowerCase().trim();
  return WORLDS.filter(function (w) { return w.n.toLowerCase().indexOf(q) === 0; })[0] ||
         WORLDS.filter(function (w) { return w.n.toLowerCase().indexOf(q) !== -1; })[0];
}

function attr(char, name, val) {
  var a = findObjs({ type: "attribute", characterid: char.id, name: name })[0];
  if (a) { if (arguments.length > 2) a.set("current", val); return a.get("current"); }
  if (arguments.length > 2) createObj("attribute", { characterid: char.id, name: name, current: val, max: val });
  return val;
}

function getShip() {
  var c = findObjs({ type: "character", name: SCHIFF })[0];
  if (!c) {
    c = createObj("character", { name: SCHIFF, inplayerjroster: true });
    attr(c, "hull", 100);
    attr(c, "fuel", 100);
    attr(c, "credits", 0);
    attr(c, "position", "Flammarion");
    attr(c, "zahlungen", 0);
    log("HighnDry-Bot: Charakter angelegt.");
  }
  return c;
}

function logEvent(t) {
  if (!state.highndry) state.highndry = { log: [] };
  state.highndry.log.unshift(new Date().toLocaleString() + " – " + t);
  state.highndry.log = state.highndry.log.slice(0, 10);
}

function card(html) {
  return '<div style="background:#0b1020;border:1px solid #2b3a67;border-radius:8px;padding:8px 12px;color:#dbe4f3;font-size:13px;line-height:1.6">' + html + '</div>';
}

function bar(label, val, max, col) {
  var pct = Math.max(0, Math.min(100, val / max * 100));
  return '<div style="margin:3px 0">' + label +
    '<div style="background:#22305c;border-radius:4px;height:9px;width:220px">' +
    '<div style="background:' + col + ';height:9px;width:' + pct + '%;border-radius:4px"></div></div>' +
    ' <span style="color:#93a3c8">' + val + '</span></div>';
}

function status(c) {
  var html = '<div style="font-size:15px;font-weight:bold;color:#fff">&#128741; ' + SCHIFF +
    ' <span style="font-weight:normal;color:#93a3c8;font-size:11px">Typ-S-Scout · Jump ' + JUMP_REICHWEITE + '</span></div>';
  html += bar("H&uuml;lle", attr(c, "hull"), 100, "#4f7cff");
  html += bar("Treibstoff", attr(c, "fuel"), 100, "#ffd166");
  html += bar("Credits", attr(c, "credits"), 100000, "#22c58b");
  html += '<div>Position: <b style="color:#ffd166">' + attr(c, "position") +
    '</b> &nbsp;|&nbsp; Monatsraten bezahlt: ' + attr(c, "zahlungen") + '</div>';
  sendChat(SCHIFF + "-Bot", card(html));
}

on("ready", function () {
  getShip();
  log("HighnDry-Bot bereit. Befehle: !ship, !jump <Welt>, !shippay");
});

on("chat:message", function (msg) {
  if (msg.type !== "api") return;
  var t = msg.content.trim();
  var c = getShip();

  var m = t.match(/^!ship (\w+) *([+-]?\d*\.?\d*)$/);
  if (t === "!ship") { status(c); return; }
  if (m) {
    var k = m[1].toLowerCase(), v = parseFloat(m[2]);
    if (isNaN(v)) return;
    var cur = parseFloat(attr(c, k)) || 0;
    var nv = Math.max(0, cur + v);
    attr(c, k, nv);
    logEvent(k + " " + (v > 0 ? "+" : "") + v + " -> " + nv);
    status(c);
    return;
  }
  m = t.match(/^!ship pos (.+)$/i);
  if (m) {
    var w = findWorld(m[1]);
    if (w) {
      attr(c, "position", w.n);
      logEvent("Position gesetzt: " + w.n + " (SM " + w.h + ")");
      sendChat(SCHIFF + "-Bot", card('Position gesetzt: <b style="color:#ffd166">' + w.n + '</b> (SM ' + w.h + ')'));
    } else {
      sendChat(SCHIFF + "-Bot", card('<span style="color:#f88">Welt nicht gefunden: ' + m[1] + '</span>'));
    }
    return;
  }
  m = t.match(/^!jump (.+)$/i);
  if (m) {
    var ziel = findWorld(m[1]);
    if (!ziel) { sendChat(SCHIFF + "-Bot", card('<span style="color:#f88">Welt nicht gefunden.</span>')); return; }
    var posName = attr(c, "position");
    var pos = WORLDS.filter(function (w) { return w.n === posName; })[0];
    if (!pos) { sendChat(SCHIFF + "-Bot", card('<span style="color:#f88">Aktuelle Position unbekannt – erst !ship pos setzen.</span>')); return; }
    var d = hexDist(pos.h, ziel.h);
    var jumps = Math.ceil(d / JUMP_REICHWEITE);
    var fuelNeeded = jumps * FUEL_PRO_SPRUNG;
    var fuelNow = parseFloat(attr(c, "fuel")) || 0;
    var html = '<div style="font-weight:bold;color:#fff">Sprungplanung: ' + pos.n + ' &#8594; ' + ziel.n + '</div>' +
      'Hex-Distanz: <b>' + d + '</b><br>Ben&ouml;tigte Spr&uuml;nge (Jump ' + JUMP_REICHWEITE + '): <b>' + jumps + '</b><br>' +
      'Treibstoffbedarf: <b>' + fuelNeeded + '</b> (vorhanden: ' + fuelNow + ')';
    if (fuelNow < fuelNeeded) html += '<div style="color:#f88;margin-top:4px">&#9888; Nicht genug Treibstoff! Vorher tanken (!ship fuel +N).</div>';
    html += '<div style="color:#93a3c8;margin-top:4px;font-size:11px">Nach Ankunft: !ship pos ' + ziel.n + ' und !ship fuel -' + fuelNeeded + '</div>';
    sendChat(SCHIFF + "-Bot", card(html));
    return;
  }
  if (t === "!shippay") {
    var cr = parseFloat(attr(c, "credits")) || 0;
    var paid = parseFloat(attr(c, "zahlungen")) || 0;
    if (cr < MONATSRATE) {
      sendChat(SCHIFF + "-Bot", card('<span style="color:#f88">&#9888; Nur ' + cr + ' Cr in der Kasse – Monatsrate ' + MONATSRATE + ' Cr nicht gedeckt!</span>'));
    } else {
      attr(c, "credits", cr - MONATSRATE);
      attr(c, "zahlungen", paid + 1);
      logEvent("Monatsrate bezahlt: -" + MONATSRATE + " Cr");
      sendChat(SCHIFF + "-Bot", card('Monatsrate bezahlt: <b style="color:#22c58b">-' + MONATSRATE + ' Cr</b><br>Bezahlte Raten: ' + (paid + 1)));
    }
    return;
  }
  if (t === "!shiplog") {
    var l = (state.highndry && state.highndry.log) || [];
    sendChat(SCHIFF + "-Bot", card('<b>Logbuch</b><br>' + (l.length ? l.join('<br>') : 'keine Eintr&auml;ge')));
    return;
  }
  if (t === "!shipreset" && playerIsGM(msg.playerid)) {
    attr(c, "hull", 100); attr(c, "fuel", 100); attr(c, "credits", 0);
    attr(c, "position", "Flammarion"); attr(c, "zahlungen", 0);
    state.highndry = { log: [] };
    sendChat(SCHIFF + "-Bot", card('Werte zur&uuml;ckgesetzt.'));
    return;
  }
});
