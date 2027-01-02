var stateData = null;
var lastTry = 0;
var lastOk = 0;
var lastCfgSig = "";
var bridgeReachable = true;
var viewMode = 0; // 0 = hero + scrolling name, 1 = always scrolling name, 2 = layer + temps
var forceRefresh = false;

var newsPrevState = null;
var newsCfgSig = "";
var newsKind = "FINISH";

function isTR() {
  return LANGUAGE === "tr";
}

function cleanBaseUrl(raw) {
  var u = String(raw || "http://127.0.0.1:18883").trim();
  while (u.length > 0 && u.charAt(u.length - 1) === "/") {
    u = u.substring(0, u.length - 1);
  }
  if (u.indexOf("http://") !== 0 && u.indexOf("https://") !== 0) {
    return "http://127.0.0.1:18883";
  }
  return u;
}

function buildHeaders(config) {
  var h = {};
  if (config.printerIp) h["X-Printer-Ip"] = String(config.printerIp).trim();
  if (config.accessCode) h["X-Access-Code"] = String(config.accessCode).trim();
  if (config.serial) h["X-Printer-Serial"] = String(config.serial).trim();
  return h;
}

function configSig(config) {
  return [
    String(config.bridgeUrl || ""),
    String(config.printerIp || ""),
    String(config.serial || ""),
    config.accessCode ? "1" : "0"
  ].join("|");
}

function fetchStatus(config, triggerPushall) {
  var url = cleanBaseUrl(config.bridgeUrl) + (triggerPushall ? "/refresh" : "/status");
  var headers = buildHeaders(config);
  try {
    var body = triggerPushall ? httpPost(url, "{}", headers) : httpGet(url, headers);
    if (!body) return null;
    return JSON.parse(body);
  } catch (e) {
    log("bambu fetch error: " + e);
    return null;
  }
}

function load(config) {
  var sig = configSig(config);
  if (sig !== lastCfgSig) {
    lastCfgSig = sig;
    stateData = null;
    lastTry = 0;
  }

  if (!config.accessCode || String(config.accessCode).trim() === "") {
    return;
  }

  var now = Date.now();
  var interval = !bridgeReachable ? 10000 : (stateData && stateData.error === "CONNECTING" ? 1500 : 5000);
  if (!forceRefresh && now - lastTry < interval) {
    return;
  }

  var doPushall = forceRefresh;
  forceRefresh = false;
  lastTry = now;

  var res = fetchStatus(config, doPushall);
  if (res) {
    stateData = res;
    bridgeReachable = true;
    lastOk = now;
  } else {
    bridgeReachable = false;
  }
}

function cleanJobName(raw) {
  var s = String(raw || "").trim();
  if (!s) return "";
  var slash = Math.max(s.lastIndexOf("/"), s.lastIndexOf("\\"));
  if (slash >= 0) s = s.substring(slash + 1);
  s = s.replace(/\.gcode\.3mf$/i, "");
  s = s.replace(/\.3mf$/i, "");
  s = s.replace(/\.gcode$/i, "");
  s = s.replace(/_+/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

function durationSegments(mins) {
  if (mins === null || mins === undefined || isNaN(mins)) return [];
  var m = Math.max(0, Math.round(mins));
  var numCol = "#FFFFFF";
  var unitCol = "#38BDF8";
  if (m === 0) {
    return [
      { text: "<1", color: numCol },
      { text: isTR() ? "DK" : "M", color: unitCol, gap: 1 }
    ];
  }
  if (m < 60) {
    return [
      { text: String(m), color: numCol },
      { text: isTR() ? "DK" : "M", color: unitCol, gap: 1 }
    ];
  }
  var h = Math.floor(m / 60);
  var rem = m % 60;
  var hUnit = isTR() ? "S" : "H";
  var mUnit = isTR() ? "D" : "M";
  if (h >= 100 || rem === 0) {
    return [
      { text: String(h), color: numCol },
      { text: hUnit, color: unitCol, gap: 1 }
    ];
  }
  var remStr = (rem < 10 ? "0" : "") + String(rem);
  return [
    { text: String(h), color: numCol },
    { text: hUnit, color: unitCol, gap: 1 },
    { text: remStr, color: numCol, gap: 2 },
    { text: mUnit, color: unitCol, gap: 1 }
  ];
}

function segmentsWidth(segs) {
  var total = 0;
  for (var i = 0; i < segs.length; i++) {
    if (i > 0) total += (segs[i].gap || 1);
    total += textWidth(segs[i].text, 1);
  }
  return total;
}

function drawSegments(segs, x, y) {
  var cx = x;
  for (var i = 0; i < segs.length; i++) {
    if (i > 0) cx += (segs[i].gap || 1);
    drawText(segs[i].text, cx, y, segs[i].color, 1);
    cx += textWidth(segs[i].text, 1);
  }
}

function formatRemainingPlain(mins) {
  if (mins === null || mins === undefined || isNaN(mins)) return "";
  var m = Math.max(0, Math.round(mins));
  if (m === 0) return isTR() ? "<1DK" : "<1M";
  if (m < 60) return m + (isTR() ? "DK" : "M");
  var h = Math.floor(m / 60);
  var rem = m % 60;
  var hUnit = isTR() ? "S" : "H";
  var mUnit = isTR() ? "D" : "M";
  if (h >= 100 || rem === 0) return h + hUnit;
  return h + hUnit + (rem < 10 ? "0" : "") + rem + mUnit;
}

function drawCentered(text, y, color, scale) {
  var s = scale || 1;
  var w = textWidth(text, s);
  var x = Math.floor((WIDTH - w) / 2);
  drawText(text, x, y, color, s);
}

function fillRect(x, y, w, h, color) {
  var x1 = Math.max(0, x);
  var y1 = Math.max(0, y);
  var x2 = Math.min(WIDTH, x + w);
  var y2 = Math.min(HEIGHT, y + h);
  for (var py = y1; py < y2; py++) {
    for (var px = x1; px < x2; px++) {
      setPixel(px, py, color);
    }
  }
}

function drawPercentGlyph(x, y, color) {
  var pts = [
    [0, 0], [1, 0], [0, 1], [1, 1],
    [5, 0], [4, 1], [4, 2], [3, 3], [2, 4], [1, 5], [1, 6], [0, 7],
    [4, 6], [5, 6], [4, 7], [5, 7]
  ];
  for (var i = 0; i < pts.length; i++) {
    setPixel(x + pts[i][0], y + pts[i][1], color);
  }
}

function drawBigPercent(pct, x, y, color) {
  var numStr = String(pct);
  drawText(numStr, x, y, color, 2);
  var numW = textWidth(numStr, 2);
  drawPercentGlyph(x + numW + 2, y + 2, color);
  return numW + 8;
}

function bigPercentWidth(pct) {
  return textWidth(String(pct), 2) + 8;
}

function drawProgressBar(percent, barColor, animated) {
  var bx = 1;
  var by = 13;
  var bw = 62;
  var bh = 2;
  var pct = Math.max(0, Math.min(100, percent || 0));

  fillRect(bx, by, bw, bh, "#343A46");
  var fillW = Math.round((pct / 100) * bw);
  if (pct > 0 && fillW < 1) fillW = 1;
  if (fillW > 0) {
    fillRect(bx, by, fillW, bh, barColor);
  }
  if (animated && fillW > 0 && fillW < bw) {
    var pulse = Math.floor(Date.now() / 800) % 2 === 0;
    if (pulse) {
      fillRect(bx + fillW - 1, by, 1, bh, "#FFFFFF");
    }
  }
}

function drawScannerBar(barColor) {
  var bx = 1;
  var by = 13;
  var bw = 62;
  var bh = 2;
  fillRect(bx, by, bw, bh, "#343A46");
  var segW = 14;
  var span = bw - segW;
  var phase = Math.floor(Date.now() / 120) % (span * 2);
  var offset = phase < span ? phase : (span * 2 - phase);
  fillRect(bx + offset, by, segW, bh, barColor);
}

function drawCheckIcon(x, y, color) {
  var pts = [
    [0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [7, 0],
    [0, 4], [1, 5], [2, 6], [3, 5], [4, 4], [5, 3], [6, 2], [7, 1]
  ];
  for (var i = 0; i < pts.length; i++) {
    setPixel(x + pts[i][0], y + pts[i][1], color);
  }
}

function drawTwoLine(topText, topColor, bottomText, bottomColor) {
  drawCentered(topText, 1, topColor, 1);
  drawCentered(bottomText, 9, bottomColor, 1);
}

function drawHeroFrame(data, accentColor, animated) {
  var pct = data.percent !== null && data.percent !== undefined ? data.percent : 0;
  var segs = durationSegments(data.remaining_min);
  var pctW = bigPercentWidth(pct);
  var timeW = segmentsWidth(segs);

  if (segs.length === 0) {
    drawBigPercent(pct, Math.floor((WIDTH - pctW) / 2), 1, accentColor);
  } else if (pctW + 3 + timeW <= WIDTH - 2) {
    drawBigPercent(pct, 1, 1, accentColor);
    drawSegments(segs, WIDTH - 1 - timeW, 4);
  } else {
    drawText(pct + "%", 1, 4, accentColor, 1);
    drawSegments(segs, WIDTH - 1 - timeW, 4);
  }

  drawProgressBar(pct, accentColor, animated);
}

function drawNameMarqueeFrame(data, accentColor, jobName, scrollX, animated) {
  var pct = data.percent !== null && data.percent !== undefined ? data.percent : 0;
  var segs = durationSegments(data.remaining_min);
  var timeW = segmentsWidth(segs);

  drawText(pct + "%", 1, 1, accentColor, 1);
  if (segs.length > 0) {
    drawSegments(segs, WIDTH - 1 - timeW, 1);
  }

  drawText(jobName, scrollX, 7, "#E2E8F0", 1);
  drawProgressBar(pct, accentColor, animated);
}

function drawRunning(data, accentColor) {
  var pct = data.percent !== null && data.percent !== undefined ? data.percent : 0;
  var jobName = cleanJobName(data.subtask_name);

  if (viewMode === 2) {
    drawText(pct + "%", 1, 1, accentColor, 1);
    var layerStr = (data.layer_num !== null && data.total_layer_num > 0)
      ? ("L" + data.layer_num + "/" + data.total_layer_num)
      : formatRemainingPlain(data.remaining_min);
    if (layerStr) {
      drawText(layerStr, WIDTH - 1 - textWidth(layerStr, 1), 1, "#7DD3FC", 1);
    }
    var nTemp = data.nozzle_temp !== null && data.nozzle_temp !== undefined ? (data.nozzle_temp + "°") : "--°";
    var bTemp = data.bed_temp !== null && data.bed_temp !== undefined ? (data.bed_temp + "°") : "--°";
    drawText("N:" + nTemp, 1, 7, "#FF8A3D", 1);
    var bedLbl = "B:" + bTemp;
    drawText(bedLbl, WIDTH - 1 - textWidth(bedLbl, 1), 7, "#FBBF24", 1);
    drawProgressBar(pct, accentColor, true);
    return;
  }

  if (jobName && (viewMode === 0 || viewMode === 1)) {
    var nameW = textWidth(jobName, 1);
    var msPerPx = 100; // 2 px per 0.2s tick for smooth, uniform motion
    var startX = WIDTH - 2;
    var scrollDist = startX + nameW;
    var scrollMs = scrollDist * msPerPx;

    if (viewMode === 1) {
      var xAlways = startX - Math.floor(Date.now() / msPerPx) % scrollDist;
      drawNameMarqueeFrame(data, accentColor, jobName, xAlways, true);
      return;
    }

    var heroMs = 5000;
    var phase = Date.now() % (heroMs + scrollMs);
    if (phase >= heroMs) {
      var xCycle = startX - Math.floor((phase - heroMs) / msPerPx);
      drawNameMarqueeFrame(data, accentColor, jobName, xCycle, true);
      return;
    }
  }

  drawHeroFrame(data, accentColor, true);
}

function drawPreparing(data) {
  var title = isTR() ? "HAZIRLANIYOR" : "PREPARING";
  drawCentered(title, 1, "#FFB020", 1);
  if (data.nozzle_temp !== null && data.bed_temp !== null) {
    var temps = data.nozzle_temp + "° / " + data.bed_temp + "°";
    drawCentered(temps, 7, "#FF8A3D", 1);
  } else {
    drawCentered(isTR() ? "ISINIYOR..." : "HEATING...", 7, "#FF8A3D", 1);
  }
  drawScannerBar("#FFB020");
}

function drawPaused(data) {
  var pct = data.percent !== null && data.percent !== undefined ? data.percent : 0;
  var lbl = isTR() ? "DURDU" : "PAUSED";
  var pctW = bigPercentWidth(pct);
  var lblW = textWidth(lbl, 1);

  if (pctW + 3 + lblW <= WIDTH - 2) {
    drawBigPercent(pct, 1, 1, "#FFB020");
    drawText(lbl, WIDTH - 1 - lblW, 4, "#FFE066", 1);
  } else {
    drawText(pct + "%", 1, 4, "#FFB020", 1);
    drawText(lbl, WIDTH - 1 - lblW, 4, "#FFE066", 1);
  }
  drawProgressBar(pct, "#FFB020", false);
}

function drawFinished(accentColor) {
  var lbl = isTR() ? "BİTTİ!" : "DONE!";
  var w = textWidth(lbl, 1);
  var totalW = 8 + 3 + w;
  var sx = Math.floor((WIDTH - totalW) / 2);
  drawCheckIcon(sx, 3, accentColor);
  drawText(lbl, sx + 11, 4, "#FFFFFF", 1);
  drawProgressBar(100, accentColor, false);
}

function drawFailed(data) {
  var pct = data.percent !== null && data.percent !== undefined ? data.percent : 0;
  var lbl = isTR() ? "BASKI HATA" : "PRINT FAIL";
  drawCentered(lbl, 1, "#FF453A", 1);
  drawCentered(pct + "%", 7, "#FCA5A5", 1);
  drawProgressBar(pct, "#FF453A", false);
}

function drawIdle(data, accentColor) {
  drawCentered("BAMBU", 1, accentColor, 1);
  var hasWarmNozzle = data.nozzle_temp !== null && data.nozzle_temp >= 45;
  if (hasWarmNozzle) {
    var cool = (isTR() ? "HAZIR " : "IDLE ") + data.nozzle_temp + "°";
    drawCentered(cool, 9, "#CBD5E1", 1);
  } else {
    drawCentered(isTR() ? "HAZIR" : "IDLE", 9, "#94A3B8", 1);
  }
}

function drawState(config, data) {
  var accent = config.color || "#00E65B";

  if (!data) {
    drawTwoLine("BAMBU", "#94A3B8", isTR() ? "KÖPRÜ YOK" : "NO BRIDGE", "#F87171");
    return;
  }

  if (!data.configured) {
    var needIp = !config.printerIp || String(config.printerIp).trim() === "" || String(config.printerIp).trim().toLowerCase() === "auto";
    if (!config.accessCode || String(config.accessCode).trim() === "") {
      drawTwoLine("BAMBU LAB", accent, isTR() ? "KOD EKLE" : "ADD CODE", "#FACC15");
    } else if (needIp) {
      drawTwoLine("BAMBU LAB", accent, isTR() ? "IP EKLE" : "ADD IP", "#FACC15");
    } else {
      drawTwoLine("BAMBU LAB", accent, isTR() ? "AYARLA" : "SETUP", "#FACC15");
    }
    return;
  }

  if (!data.connected) {
    if (data.error === "AUTH_FAILED") {
      drawTwoLine("BAMBU", "#FF453A", isTR() ? "HATALI KOD" : "BAD CODE", "#FF453A");
    } else if (data.error === "CONNECTING") {
      drawTwoLine("BAMBU", accent, isTR() ? "BAĞLANIYOR" : "CONNECTING", "#7DD3FC");
    } else {
      drawTwoLine("BAMBU", "#94A3B8", isTR() ? "ÇEVRİMDIŞI" : "OFFLINE", "#FB923C");
    }
    return;
  }

  var st = String(data.gcode_state || "").toUpperCase();
  if (st === "RUNNING") {
    drawRunning(data, accent);
  } else if (st === "PREPARE" || st === "INIT" || st === "SLICING") {
    drawPreparing(data);
  } else if (st === "PAUSE") {
    drawPaused(data);
  } else if (st === "FINISH") {
    drawFinished(accent);
  } else if (st === "FAILED") {
    drawFailed(data);
  } else {
    drawIdle(data, accent);
  }
}

function render(config) {
  var accent = config.color || "#00E65B";
  if (!config.accessCode || String(config.accessCode).trim() === "") {
    drawTwoLine("BAMBU LAB", accent, isTR() ? "KOD EKLE" : "ADD CODE", "#FACC15");
    return;
  }

  load(config);

  if (!bridgeReachable && (!stateData || Date.now() - lastOk > 20000)) {
    drawTwoLine("BAMBU", "#94A3B8", isTR() ? "KÖPRÜ YOK" : "NO BRIDGE", "#F87171");
    return;
  }

  drawState(config, stateData);
}

function preview(config) {
  drawHeroFrame({
    percent: 64,
    remaining_min: 82
  }, config.color || "#00E65B", false);
}

function handleAction(id) {
  if (id === "mode") {
    viewMode = (viewMode + 1) % 3;
  } else if (id === "refresh") {
    forceRefresh = true;
    lastTry = 0;
  }
}

function news(config) {
  var sig = configSig(config);
  if (sig !== newsCfgSig) {
    newsCfgSig = sig;
    newsPrevState = null;
  }
  if (!config.accessCode || String(config.accessCode).trim() === "") {
    return;
  }

  var data = fetchStatus(config, false);
  if (!data || !data.connected) {
    return;
  }

  var cur = String(data.gcode_state || "").toUpperCase();
  if (!cur || cur === "UNKNOWN" || cur === "OFFLINE") {
    return;
  }

  var prev = newsPrevState;
  newsPrevState = cur;
  if (prev === null || prev === cur) {
    return;
  }

  var wasActive = prev === "RUNNING" || prev === "PREPARE" || prev === "PAUSE";
  if (wasActive && cur === "FINISH") {
    newsKind = "FINISH";
    return 12;
  }
  if (wasActive && cur === "FAILED") {
    newsKind = "FAILED";
    return 12;
  }
}

function renderNews(config, elapsed) {
  var accent = config.color || "#00E65B";
  var blink = Math.floor(elapsed || 0) % 2 === 0;

  if (newsKind === "FAILED") {
    var failColor = blink ? "#FF453A" : "#FCA5A5";
    drawTwoLine(isTR() ? "BASKI" : "PRINT", failColor, isTR() ? "HATA!" : "FAILED!", "#FFFFFF");
    return;
  }

  var doneColor = blink ? accent : "#FFFFFF";
  drawCentered(isTR() ? "BASKI BİTTİ!" : "PRINT DONE!", 4, doneColor, 1);
  drawProgressBar(100, accent, false);
}
