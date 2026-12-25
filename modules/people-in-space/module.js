var spaceData = null;
var lastTry = 0;
var showStations = false;

var API_URL = "https://corquaid.github.io/international-space-station-APIs/JSON/people-in-space.json";

// 11x12 pixel-art astronaut
// 0: empty, 1: white helmet/suit, 2: silver shade, 3: comms pod,
// 4: visor rim, 5: gold visor, 6: deep amber visor, 7: visor glint,
// 8: chest red LED, 9: chest cyan LED
var ASTRO = [
  [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 4, 5, 5, 5, 4, 1, 1, 0],
  [3, 1, 4, 7, 7, 5, 5, 6, 4, 1, 3],
  [3, 1, 4, 7, 5, 5, 6, 6, 4, 1, 3],
  [3, 1, 4, 5, 5, 6, 6, 6, 4, 1, 3],
  [0, 1, 1, 4, 4, 4, 4, 4, 1, 1, 0],
  [0, 0, 1, 2, 1, 1, 1, 2, 1, 0, 0],
  [0, 0, 2, 2, 2, 2, 2, 2, 2, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 2, 1, 8, 1, 9, 1, 2, 1, 1],
  [1, 2, 0, 1, 1, 1, 1, 1, 0, 2, 1]
];

var STAR_COLORS = ["#3B4D7A", "#64748B", "#93C5FD", "#FFFFFF", "#93C5FD", "#475569"];

function load() {
  var now = Date.now();
  var interval = spaceData === null ? 60000 : 600000;
  if (now - lastTry < interval) return;
  lastTry = now;
  try {
    var body = httpGet(API_URL);
    if (!body) return;
    var parsed = JSON.parse(body);
    if (parsed && typeof parsed.number === "number") {
      var issCount = 0;
      var tiangongCount = 0;
      var otherCount = 0;
      var people = parsed.people || [];
      for (var i = 0; i < people.length; i++) {
        var p = people[i];
        if (p.iss) {
          issCount++;
        } else if (p.agency === "CMSA" || /shenzhou|tiangong/i.test(p.spacecraft || "")) {
          tiangongCount++;
        } else {
          otherCount++;
        }
      }
      spaceData = {
        total: parsed.number,
        iss: issCount,
        tiangong: tiangongCount,
        other: otherCount
      };
    }
  } catch (e) {
    log("space fetch error: " + e);
  }
}

function handleAction(id) {
  if (id === "toggle") {
    showStations = !showStations;
  }
}

function drawAstronaut(ox, oy, now) {
  var glintShift = Math.floor(now / 1000) % 4 === 0;
  for (var r = 0; r < ASTRO.length; r++) {
    var row = ASTRO[r];
    for (var c = 0; c < row.length; c++) {
      var v = row[c];
      if (v === 0) continue;
      var col = "#F1F5F9";
      if (v === 2) col = "#8CA0C8";
      else if (v === 3) col = "#60A5FA";
      else if (v === 4) col = "#52668A";
      else if (v === 5) col = glintShift && c === 5 && r === 4 ? "#FFFBEB" : "#FFB800";
      else if (v === 6) col = "#D97706";
      else if (v === 7) col = "#FFFFFF";
      else if (v === 8) col = "#F87171";
      else if (v === 9) col = "#38BDF8";
      setPixel(ox + c, oy + r, col);
    }
  }
}

function drawStars(now, astroX, stationsMode) {
  var tick = Math.floor(now / 1000);
  var stars = stationsMode
    ? [
        { x: 1, y: 2, phase: 0 },
        { x: 15, y: 1, phase: 3 }
      ]
    : [
        { x: 1, y: 2, phase: 0 },
        { x: astroX + 12, y: 1, phase: 3 },
        { x: astroX + 13, y: 14, phase: 1 },
        { x: 61, y: 1, phase: 4 }
      ];
  for (var i = 0; i < stars.length; i++) {
    var s = stars[i];
    var col = STAR_COLORS[(tick + s.phase) % STAR_COLORS.length];
    setPixel(s.x, s.y, col);
  }
}

function drawStationRow(xStart, y, dotColor, name, val, numColor) {
  setPixel(xStart, y + 1, dotColor);
  setPixel(xStart + 1, y + 1, dotColor);
  setPixel(xStart, y + 2, dotColor);
  setPixel(xStart + 1, y + 2, dotColor);
  drawText(name, xStart + 4, y, "#E2E8F0", 1);
  var valStr = String(val);
  drawText(valStr, WIDTH - 2 - textWidth(valStr, 1), y, numColor, 1);
}

function draw(config, data, stationsMode, now) {
  var numColor = (config && config.color) || "#38BDF8";
  var lang = (config && config.lang) || "TR";

  if (stationsMode && data !== null) {
    drawStars(now, 3, true);
    drawAstronaut(3, 2, now);
    if (data.other > 0) {
      drawStationRow(17, 2, "#38BDF8", "ISS", data.iss, numColor);
      var otherLabel = "CSS:" + data.tiangong + " +" + data.other;
      drawText(otherLabel, 17, 9, "#FBBF24", 1);
    } else {
      drawStationRow(17, 2, "#38BDF8", "ISS", data.iss, numColor);
      drawStationRow(17, 9, "#F59E0B", "TIANGONG", data.tiangong, "#FBBF24");
    }
    return;
  }

  var numStr = data === null ? "--" : String(data.total);
  var line1 = lang === "EN" ? "IN" : "KİŞİ";
  var line2 = lang === "EN" ? "SPACE" : "UZAYDA";

  var astroW = 11;
  var gap1 = 4;
  var numW = textWidth(numStr, 2);
  var gap2 = 4;
  var labelW = Math.max(textWidth(line1, 1), textWidth(line2, 1));

  var totalW = astroW + gap1 + numW + gap2 + labelW;
  var startX = Math.max(2, Math.floor((WIDTH - totalW) / 2));

  drawStars(now, startX, false);
  drawAstronaut(startX, 2, now);

  var numX = startX + astroW + gap1;
  drawText(numStr, numX, 3, numColor, 2);

  var labelX = numX + numW + gap2;
  drawText(line1, labelX, 2, "#F1F5F9", 1);
  drawText(line2, labelX, 9, "#93C5FD", 1);
}

function render(config) {
  load();
  draw(config, spaceData, showStations, Date.now());
}

function preview(config) {
  draw(config, { total: 10, iss: 7, tiangong: 3, other: 0 }, false, 1000);
}
