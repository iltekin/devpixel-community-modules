var cachedData = null;
var lastTry = 0;
var selectedCode = null;
var lastConfigType = null;

var API_URL = "https://api.genelpara.com/json/?list=altin";

// 12x12 pixel-art gold coin
// 0: empty, 1: bronze rim, 2: gold body, 3: bright gold bevel, 4: inner medallion
var COIN = [
  [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0],
  [0, 1, 2, 3, 3, 3, 3, 3, 3, 2, 1, 0],
  [0, 1, 3, 2, 2, 2, 2, 2, 2, 3, 1, 0],
  [1, 2, 3, 2, 2, 4, 4, 2, 2, 3, 2, 1],
  [1, 2, 3, 2, 4, 2, 2, 4, 2, 3, 2, 1],
  [1, 2, 3, 2, 4, 2, 2, 4, 2, 3, 2, 1],
  [1, 2, 3, 2, 2, 4, 4, 2, 2, 3, 2, 1],
  [0, 1, 3, 2, 2, 2, 2, 2, 2, 3, 1, 0],
  [0, 1, 2, 3, 3, 3, 3, 3, 3, 2, 1, 0],
  [0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0]
];

var TYPE_MAP = {
  "Gram": { code: "GA", label: "GRAM", currency: "TL" },
  "GA": { code: "GA", label: "GRAM", currency: "TL" },
  "Çeyrek": { code: "C", label: "ÇEYREK", currency: "TL" },
  "C": { code: "C", label: "ÇEYREK", currency: "TL" },
  "Yarım": { code: "Y", label: "YARIM", currency: "TL" },
  "Y": { code: "Y", label: "YARIM", currency: "TL" },
  "Tam": { code: "T", label: "TAM", currency: "TL" },
  "T": { code: "T", label: "TAM", currency: "TL" },
  "Ata": { code: "ATA", label: "ATA", currency: "TL" },
  "ATA": { code: "ATA", label: "ATA", currency: "TL" },
  "22 Ayar": { code: "22", label: "22 AYAR", currency: "TL" },
  "22": { code: "22", label: "22 AYAR", currency: "TL" },
  "Ons ($)": { code: "XAUUSD", label: "ONS USD", currency: "USD" },
  "XAUUSD": { code: "XAUUSD", label: "ONS USD", currency: "USD" }
};

function resolveSpec(config) {
  var cfgType = (config && config.goldType) || "Gram";
  if (cfgType !== lastConfigType) {
    lastConfigType = cfgType;
    selectedCode = null;
  }
  var key = selectedCode || cfgType;
  return TYPE_MAP[key] || TYPE_MAP["Gram"];
}

function handleAction(id) {
  if (id === "gram") selectedCode = "GA";
  else if (id === "ceyrek") selectedCode = "C";
  else if (id === "tam") selectedCode = "T";
  else if (id === "ons") selectedCode = "XAUUSD";
}

function load() {
  var now = Date.now();
  var interval = cachedData === null ? 60000 : 120000;
  if (now - lastTry < interval) return;
  lastTry = now;
  try {
    var body = httpGet(API_URL);
    if (!body) return;
    var res = JSON.parse(body);
    if (res && res.success && res.data) {
      cachedData = res.data;
    }
  } catch (e) {
    log("gold fetch error: " + e);
  }
}

function formatPrice(raw, currency) {
  if (raw === null || raw === undefined) {
    return currency === "USD" ? "$--" : "-- TL";
  }
  var num = Math.round(parseFloat(raw));
  if (isNaN(num)) {
    return currency === "USD" ? "$--" : "-- TL";
  }
  var sep = currency === "USD" ? "," : ".";
  var formatted = String(num).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return currency === "USD" ? "$" + formatted : formatted + " TL";
}

function drawCoin(ox, oy, now) {
  var sweep = Math.floor(now / 500) % 26;
  for (var r = 0; r < COIN.length; r++) {
    var row = COIN[r];
    for (var c = 0; c < row.length; c++) {
      var v = row[c];
      if (v === 0) continue;
      var col = "#B45309";
      if (v === 2) col = "#FACC15";
      else if (v === 3) col = "#FEF08A";
      else if (v === 4) col = "#CA8A04";

      if (v >= 2) {
        var diag = r + c;
        if (diag === sweep) col = "#FFFFFF";
        else if (diag === sweep - 1 || diag === sweep + 1) col = "#FEF9C3";
      }
      setPixel(ox + c, oy + r, col);
    }
  }
}

function drawUpArrow(ax, ay, color) {
  setPixel(ax + 2, ay, color);
  setPixel(ax + 1, ay + 1, color);
  setPixel(ax + 2, ay + 1, color);
  setPixel(ax + 3, ay + 1, color);
  for (var i = 0; i < 5; i++) setPixel(ax + i, ay + 2, color);
  for (var r = 3; r <= 6; r++) setPixel(ax + 2, ay + r, color);
}

function drawDownArrow(ax, ay, color) {
  for (var r = 0; r <= 3; r++) setPixel(ax + 2, ay + r, color);
  for (var i = 0; i < 5; i++) setPixel(ax + i, ay + 4, color);
  setPixel(ax + 1, ay + 5, color);
  setPixel(ax + 2, ay + 5, color);
  setPixel(ax + 3, ay + 5, color);
  setPixel(ax + 2, ay + 6, color);
}

function drawNeutral(ax, ay, color) {
  for (var i = 0; i < 5; i++) {
    setPixel(ax + i, ay, color);
    setPixel(ax + i, ay + 1, color);
  }
}

function draw(config, spec, item, now) {
  var priceColor = (config && config.textColor) || "#FFD700";

  drawCoin(2, 2, now);

  drawText(spec.label, 16, 2, "#FDE68A", 1);

  var priceStr = formatPrice(item ? item.satis : null, spec.currency);
  drawText(priceStr, 16, 9, priceColor, 1);

  var yon = item ? item.yon : "moneyNat";
  if (yon === "moneyUp") {
    drawUpArrow(57, 4, "#22C55E");
  } else if (yon === "moneyDown") {
    drawDownArrow(57, 5, "#EF4444");
  } else {
    drawNeutral(57, 7, "#64748B");
  }
}

function render(config) {
  load();
  var spec = resolveSpec(config);
  var item = cachedData ? cachedData[spec.code] : null;
  draw(config, spec, item, Date.now());
}

function preview(config) {
  var spec = resolveSpec(config);
  draw(config, spec, { satis: "6036.00", yon: "moneyUp" }, 4500);
}
