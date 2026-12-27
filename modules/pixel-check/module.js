var PATTERNS = [
  "Red",
  "Green",
  "Blue",
  "White",
  "Test Card",
  "Checkerboard",
  "Grid & Border",
  "Line Scan"
];

var manualIndex = null;
var currentIndex = 0;
var lastPatternSetting = null;

function hexByte(n) {
  var v = Math.max(0, Math.min(255, Math.round(n)));
  var s = v.toString(16).toUpperCase();
  return s.length < 2 ? "0" + s : s;
}

function rgbHex(r, g, b, scale) {
  return "#" + hexByte(r * scale) + hexByte(g * scale) + hexByte(b * scale);
}

function handleAction(id) {
  if (id === "next") {
    manualIndex = (currentIndex + 1) % PATTERNS.length;
  } else if (id === "prev") {
    manualIndex = (currentIndex + PATTERNS.length - 1) % PATTERNS.length;
  } else if (id === "rgbw") {
    if (currentIndex >= 0 && currentIndex < 4) {
      manualIndex = (currentIndex + 1) % 4;
    } else {
      manualIndex = 0;
    }
  } else if (id === "auto") {
    manualIndex = null;
  }
}

function drawTestCard(lv) {
  var bars = [
    rgbHex(255, 255, 255, lv),
    rgbHex(255, 255, 0, lv),
    rgbHex(0, 255, 255, lv),
    rgbHex(0, 255, 0, lv),
    rgbHex(255, 0, 255, lv),
    rgbHex(255, 0, 0, lv),
    rgbHex(0, 0, 255, lv)
  ];
  var widths = [9, 9, 9, 10, 9, 9, 9];
  var x0 = 0;
  for (var b = 0; b < bars.length; b++) {
    var w = widths[b];
    var col = bars[b];
    for (var x = x0; x < x0 + w; x++) {
      for (var y = 0; y < 11; y++) {
        setPixel(x, y, col);
      }
    }
    x0 += w;
  }

  var white = rgbHex(255, 255, 255, lv);
  for (var cx = 0; cx < WIDTH; cx++) {
    for (var cy = 12; cy <= 13; cy++) {
      if ((cx + cy) % 2 === 0) {
        setPixel(cx, cy, white);
      }
    }
  }

  var steps = [52, 81, 110, 139, 168, 197, 226, 255];
  for (var s = 0; s < 8; s++) {
    var gCol = rgbHex(steps[s], steps[s], steps[s], lv);
    for (var sx = s * 8; sx < (s + 1) * 8; sx++) {
      setPixel(sx, 14, gCol);
      setPixel(sx, 15, gCol);
    }
  }
}

function drawCheckerboard(lv, now) {
  var phase = Math.floor(now / 1000) % 2;
  var white = rgbHex(255, 255, 255, lv);
  for (var y = 0; y < HEIGHT; y++) {
    for (var x = 0; x < WIDTH; x++) {
      if ((x + y + phase) % 2 === 0) {
        setPixel(x, y, white);
      }
    }
  }
}

function drawGridAndBorder(lv) {
  var gridCol = rgbHex(0, 190, 230, lv);
  var centerCol = rgbHex(255, 210, 0, lv);
  var borderCol = rgbHex(255, 255, 255, lv);
  var vCols = [8, 16, 24, 39, 47, 55];

  for (var i = 0; i < vCols.length; i++) {
    var gx = vCols[i];
    for (var gy = 1; gy < HEIGHT - 1; gy++) {
      setPixel(gx, gy, gridCol);
    }
  }

  for (var cy = 1; cy < HEIGHT - 1; cy++) {
    setPixel(31, cy, centerCol);
    setPixel(32, cy, centerCol);
  }

  for (var hx = 1; hx < WIDTH - 1; hx++) {
    setPixel(hx, 7, centerCol);
    setPixel(hx, 8, centerCol);
  }

  for (var bx = 0; bx < WIDTH; bx++) {
    setPixel(bx, 0, borderCol);
    setPixel(bx, HEIGHT - 1, borderCol);
  }
  for (var by = 0; by < HEIGHT; by++) {
    setPixel(0, by, borderCol);
    setPixel(WIDTH - 1, by, borderCol);
  }

  var tl = rgbHex(255, 0, 0, lv);
  var tr = rgbHex(0, 255, 0, lv);
  var bl = rgbHex(0, 100, 255, lv);
  var br = rgbHex(255, 220, 0, lv);
  for (var dy = 0; dy < 2; dy++) {
    for (var dx = 0; dx < 2; dx++) {
      setPixel(dx, dy, tl);
      setPixel(WIDTH - 2 + dx, dy, tr);
      setPixel(dx, HEIGHT - 2 + dy, bl);
      setPixel(WIDTH - 2 + dx, HEIGHT - 2 + dy, br);
    }
  }
}

function drawLineScan(lv, now) {
  var tick = Math.floor(now / 200);
  var colIdx = tick % WIDTH;
  var rowIdx = tick % HEIGHT;
  var palette = [
    rgbHex(255, 255, 255, lv),
    rgbHex(255, 0, 0, lv),
    rgbHex(0, 255, 0, lv),
    rgbHex(0, 0, 255, lv)
  ];
  var lineCol = palette[Math.floor(tick / WIDTH) % palette.length];
  var crossCol = rgbHex(255, 255, 255, lv);

  for (var y = 0; y < HEIGHT; y++) {
    setPixel(colIdx, y, lineCol);
  }
  for (var x = 0; x < WIDTH; x++) {
    setPixel(x, rowIdx, lineCol);
  }
  setPixel(colIdx, rowIdx, crossCol);
}

function drawPattern(name, lv, now) {
  if (name === "Red") {
    fill(rgbHex(255, 0, 0, lv));
  } else if (name === "Green") {
    fill(rgbHex(0, 255, 0, lv));
  } else if (name === "Blue") {
    fill(rgbHex(0, 0, 255, lv));
  } else if (name === "White") {
    fill(rgbHex(255, 255, 255, lv));
  } else if (name === "Black") {
    clear();
  } else if (name === "Test Card") {
    drawTestCard(lv);
  } else if (name === "Checkerboard") {
    drawCheckerboard(lv, now);
  } else if (name === "Grid & Border") {
    drawGridAndBorder(lv);
  } else if (name === "Line Scan") {
    drawLineScan(lv, now);
  } else {
    drawTestCard(lv);
  }
}

function resolvePattern(config, now) {
  var selected = (config && config.pattern) || "Auto Cycle";
  if (selected !== lastPatternSetting) {
    lastPatternSetting = selected;
    manualIndex = null;
  }

  if (manualIndex !== null) {
    currentIndex = manualIndex;
    return PATTERNS[currentIndex];
  }

  if (selected !== "Auto Cycle") {
    var found = PATTERNS.indexOf(selected);
    currentIndex = found >= 0 ? found : 0;
    return selected;
  }

  var secs = Math.max(1, (config && config.interval) || 3);
  currentIndex = Math.floor(now / (secs * 1000)) % PATTERNS.length;
  return PATTERNS[currentIndex];
}

function render(config) {
  var now = Date.now();
  var pct = (config && config.level) || 100;
  var lv = Math.max(0.2, Math.min(1, pct / 100));
  var active = resolvePattern(config, now);
  drawPattern(active, lv, now);
}

function preview(config) {
  var pct = (config && config.level) || 100;
  var lv = Math.max(0.2, Math.min(1, pct / 100));
  drawTestCard(lv);
}
