// Crypto prices from Paribu's public ticker, one coin after another, beside a small character.
// All pictures here except the P badge are original drawings. It uses Paribu's public APIs.
// Documentation of the data: https://docs.paribu.com/api/market-data/ticker

var URL = "https://api.paribu.com/market/ticker"; // all markets in one answer, no key
var ASK_EVERY = 60000;
var OLD_AFTER = 10 * 60000; // prices older than this are drawn grey
var FLASH = 1500;           // how long a changed price stays green or red

var GREEN = "#22C55E", RED = "#FF4D4D", WHITE = "#FFFFFF", GREY = "#8A94A6";

var markets = null;  // { btc_tl: { last: 2622904, percent: 4.62, volume: 282298714 }, ... }
var loadedAt = 0;
var lastTry = 0;
var changes = {};    // { btc_tl: { up: true, at: 1700000000000 } }
var index = 0;       // which slide is on the display
var shownAt = 0;     // since when

// ---- Data ----

function load(now) {
  if (now - lastTry < ASK_EVERY) return;
  lastTry = now;
  try {
    var fresh = {};
    var count = 0;
    JSON.parse(httpGet(URL)).forEach(function (m) {
      var last = parseFloat(m.last);
      if (!(last > 0)) return;
      fresh[m.market] = { last: last, percent: parseFloat(m.percentage) || 0, volume: parseFloat(m.pair_volume) || 0 };
      count++;
      var before = markets && markets[m.market];
      if (before && before.last !== last) changes[m.market] = { up: last > before.last, at: now };
    });
    if (count === 0) return;
    markets = fresh;
    loadedAt = now;
  } catch (e) {
    log("paribu: " + e);
  }
}

// "BTC/USDT, ETH/TL, SOL" -> the pairs to show. BTC-USDT, BTC_USDT and BTCUSDT are understood, too, and TRY is TL.
// A coin alone is shown in the currency from the settings.
function pairList(config) {
  var seen = {};
  var list = [];
  String(config.coins || "").toUpperCase().replace(/\s*[\/_-]\s*/g, "/").split(/[^A-Z0-9\/]+/).forEach(function (word) {
    var parts = word.match(/^([A-Z0-9]+?)\/?(USDT|TRY|TL)$/);
    if (word.indexOf("/") < 0 && !/.(USDT|TRY)$/.test(word)) parts = null; // a coin's own name may end in TL
    var symbol = parts ? parts[1] : word.replace(/\/.*/, "");
    if (!symbol) return;
    var quote = parts ? (parts[2] === "USDT" ? "USDT" : "TL") : config.quote;
    if (seen[symbol + "/" + quote]) return;
    seen[symbol + "/" + quote] = true;
    list.push({ symbol: symbol, quote: quote, chosen: parts !== null });
  });
  return list.length ? list.slice(0, 10) : [{ symbol: "BTC", quote: config.quote, chosen: false }];
}

// The market of a pair. If the user didn't write the currency, the other one will do when Paribu has only that.
function findMarket(pair) {
  var order = pair.quote === "USDT" ? ["usdt", "tl"] : ["tl", "usdt"];
  if (pair.chosen) order.length = 1;
  for (var i = 0; i < order.length; i++) {
    var id = pair.symbol.toLowerCase() + "_" + order[i];
    if (markets && markets[id]) return { id: id, quote: order[i], last: markets[id].last, percent: markets[id].percent };
  }
  return null;
}

// The whole market in one currency: how many coins rose and fell in 24 hours, the middle change,
// and the largest rise and fall among the most traded coins, so that no forgotten coin wins.
// It is worked out once for each answer from Paribu.
var known = { quote: null, at: 0, all: null };

function overview(quote) {
  if (known.quote !== quote || known.at !== loadedAt) known = { quote: quote, at: loadedAt, all: countMarket(quote) };
  return known.all;
}

function countMarket(quote) {
  var ending = quote === "USDT" ? "_usdt" : "_tl";
  var traded = [];
  for (var id in markets || {}) {
    var symbol = id.split("_")[0];
    if (id === symbol + ending && markets[id].volume > 0) traded.push({ symbol: symbol.toUpperCase(), percent: markets[id].percent, volume: markets[id].volume });
  }
  if (!traded.length) return null;
  var byPercent = function (a, b) { return b.percent - a.percent; };
  var popular = traded.slice().sort(function (a, b) { return b.volume - a.volume; }).slice(0, 100).sort(byPercent);
  traded.sort(byPercent);
  return {
    up: traded.filter(function (m) { return m.percent > 0; }).length,
    down: traded.filter(function (m) { return m.percent < 0; }).length,
    middle: traded[Math.floor(traded.length / 2)].percent,
    best: popular[0],
    worst: popular[popular.length - 1]
  };
}

// What the display goes through: the chosen coins, then the day's stars and the market.
function slideList(config) {
  var slides = pairList(config);
  var all = config.stars === false ? null : overview(config.quote);
  if (!all) return slides;
  if (all.best.percent > 0) slides.push({ symbol: all.best.symbol, quote: config.quote, star: "best" });
  if (all.worst.percent < 0) slides.push({ symbol: all.worst.symbol, quote: config.quote, star: "worst" });
  if (all.up + all.down > 0) slides.push({ market: all });
  return slides;
}

// ---- Numbers ----

// 2622904 -> 2.622.904, 51.501 -> 51,50, 0.00020223 -> 0,0002022 (with . and , the other way round in English)
function formatPrice(value) {
  var decimals = 0;
  if (value < 1) decimals = Math.min(12, 3 - Math.floor(Math.log(value) / Math.LN10));
  else if (value < 1000) decimals = 2;
  var parts = value.toFixed(decimals).split(".");
  var tr = LANGUAGE === "tr";
  var whole = parts[0].replace(/\B(?=(\d{3})+$)/g, tr ? "." : ",");
  return parts[1] ? whole + (tr ? "," : ".") + parts[1] : whole;
}

function formatPercent(percent, decimals) {
  var size = Math.abs(percent).toFixed(decimals);
  var sign = Number(size) === 0 ? "" : percent > 0 ? "+" : "-";
  return sign + (LANGUAGE === "tr" ? size.replace(".", ",") : size) + "%";
}

// ---- Pictures ----

var FROG_COLORS = { g: "#4ADE50", d: "#1F9D3A", w: "#FFFFFF", p: "#FF8FA3", b: "#D9F99D", s: "#7C5CFF", k: "#000000" };
var EYES_OPEN   = ["..ggg.....ggg..", ".gwwwg...gwwwg.", ".gwkwg...gwkwg.", ".gwwwgggggwwwg."];
var EYES_CLOSED = ["...............", "..ggg.....ggg..", ".ggggg...ggggg.", ".gkkkgggggkkkg."];
var SUNGLASSES  = ["..ggg.....ggg..", "sssssssssssssss", ".swsssgggswsss.", ".gsssgggggsssg."];
var FACE_HAPPY  = [".ggggggggggggg.", "gppgggggggggppg", "ggkgggggggggkgg", "gggkkkkkkkkkggg"];
var FACE_CALM   = [".ggggggggggggg.", "ggggggggggggggg", "gggkkkkkkkkkggg", "ggggggggggggggg"];
var FACE_SAD    = [".ggggggggggggg.", "ggggggggggggggg", "ggggkkkkkkkgggg", "gggkgggggggkggg"];
var BODY        = [".ggggggggggggg.", "..bbbbbbbbbbb..", ".dd.dd...dd.dd."];

function sprite(rows, x, y, colors) {
  rows.forEach(function (row, r) {
    for (var c = 0; c < row.length; c++) {
      var color = colors[row.charAt(c)];
      if (color && y + r >= 0 && y + r < HEIGHT) setPixel(x + c, y + r, color);
    }
  });
}

// Within half a percent it is calm. Up: it smiles and hops. Up 5% or more: sunglasses. Down: it cries. No data: it sleeps.
function drawFrog(percent, ms) {
  var asleep = percent === null;
  var up = mood(percent) === "up";
  var down = mood(percent) === "down";
  var eyes = asleep || ms % 4000 < 200 ? EYES_CLOSED : EYES_OPEN;
  if (up && percent >= 5) eyes = SUNGLASSES;
  var face = up ? FACE_HAPPY : down ? FACE_SAD : FACE_CALM;
  var hop = up && ms % 1200 >= 800 ? 2 : 0;
  sprite(eyes.concat(face, BODY), 0, 4 - hop, FROG_COLORS);
  if (down) {
    var fall = Math.floor(ms / 200) % 8;
    if (fall < 6) {
      setPixel(3, 8 + fall, "#38BDF8");
      setPixel(3, 9 + fall, "#38BDF8");
    }
  }
}

// All characters know the same moods: "up" and "down" from half a percent, "calm" between, "asleep" without data.
function mood(percent) {
  if (percent === null) return "asleep";
  return percent >= 0.5 ? "up" : percent <= -0.5 ? "down" : "calm";
}

var BULL_COLORS = { b: "#D9622B", h: "#FFF1C9", m: "#FFC09A", y: "#FFD43B", w: "#FFFFFF", k: "#000000" };
var BULL = [
  "h.............h",
  "hh...........hh",
  "hhh.bbbbbbb.hhh",
  ".hhbbbbbbbbbhh.",
  "..bbbbbbbbbbb..",
  "bbbwkbbbbbkwbbb",
  ".bbwkbbbbbkwbb.",
  "...bbbbbbbbb...",
  "...mmmmmmmmm...",
  "...mkkmmmkkm...",
  "...mmmymymmm...",
  "....mmyyymm...."
];
var BEAR_COLORS = { b: "#A9744F", m: "#F0D2B0", r: "#FF4D4D", w: "#FFFFFF", k: "#000000" };
var BEAR = [
  ".bbb.......bbb.",
  "bbmbb.....bbmbb",
  "bbmbbbbbbbbbmbb",
  ".bbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbb.",
  ".bbbwkbbbkwbbb.",
  ".bbbkkbbbkkbbb.",
  ".bbbbmmmmmbbbb.",
  ".bbbmmkkkmmbbb.",
  ".bbbmmmkmmmbbb.",
  "..bbmmmmmmmbb..",
  "...bbmmmmmbb..."
];
var BEAR_GROWL = ["..bbmrrrrrmbb..", "...bbrrrrrbb..."];

// Up: the bull tosses its head, and snorts from 5% on. Down: the bear growls. Without data the bear hibernates.
function drawBullAndBear(percent, ms) {
  var now = mood(percent);
  if (now === "up" || (now === "calm" && percent >= 0)) {
    sprite(BULL, 0, now === "up" && ms % 1200 >= 800 ? 1 : 3, BULL_COLORS);
    if (percent >= 5 && ms % 1200 < 600) {
      var puff = ms % 1200 < 300 ? 0 : 1;
      sprite(["s.s", ".s."], 1 - puff, 13, { s: "#CBD5E1" });
      sprite(["s.s", ".s."], 11 + puff, 13, { s: "#CBD5E1" });
    }
    return;
  }
  var bear = BEAR;
  if (now === "asleep") bear = bear.map(function (row, i) { return i === 5 ? ".bbbbbbbbbbbbb." : row; });
  if (now === "down" && ms % 1600 < 800) bear = bear.slice(0, 10).concat(BEAR_GROWL);
  sprite(bear, 0, now === "down" && ms % 1600 < 800 ? 3 : 2, BEAR_COLORS);
}

var ROCKET_COLORS = { r: "#FF4D4D", w: "#E8EEF7", c: "#38BDF8" };
var ROCKET = [
  ".......r.......",
  "......rrr......",
  ".....rrrrr.....",
  ".....wwwww.....",
  ".....wcccw.....",
  ".....wcccw.....",
  ".....wwwww.....",
  "....rwwwwwr....",
  "...rrwwwwwrr...",
  "...rr.www.rr..."
];
// The same rocket in flight, on its way to the upper right.
var ROCKET_FLYING = [
  "...........rrrr",
  "..........rrrrr",
  ".........wwrrrr",
  "........wwwwrrr",
  "....rr.wwccwwr.",
  "...rrrwwwccww..",
  "...rrwwwwwww...",
  "...r.wwwwww....",
  "......wwww.....",
  ".......wwrr....",
  "........rrr....",
  ".......rrr....."
];
var FLAME_COLORS = { y: "#FFE066", o: "#FF9A3C" };
var FLAMES = [
  [".....y.", "....yyy", "...yyy.", "..oyo..", ".oo....", ".o....."],
  [".....y.", "....yyy", "...oyy.", "...oo.."]
];

// Up: it climbs like a slash, past the stars, twice as fast from 5% on.
// Down: it falls like a backslash, smoking. Otherwise it stands on the ground.
function drawRocket(percent, ms) {
  var now = mood(percent);
  if (now === "up") {
    var step = Math.floor(ms / (percent >= 5 ? 60 : 120));
    [[2, 0], [9, 5], [0, 9], [13, 12]].forEach(function (star) {
      setPixel((star[0] + 15 * 16 - step % 240) % 15, (star[1] + step) % HEIGHT, "#8FA3C8");
    });
    sprite(ROCKET_FLYING, 0, 1, ROCKET_COLORS);
    sprite(FLAMES[Math.floor(ms / 200) % 2], 0, 9, FLAME_COLORS);
  } else if (now === "down") {
    var sway = Math.floor(ms / 400) % 2;
    sprite(ROCKET_FLYING.slice().reverse(), 0, 4, ROCKET_COLORS);
    for (var i = 0; i < 5; i++) setPixel(i + (i + sway) % 2, i + 1, i < 2 ? "#5B6472" : "#9AA5B5");
  } else {
    sprite(ROCKET, 0, 4, now === "asleep" ? { r: "#8C3A3A", w: "#7C8696", c: "#2B4A63" } : ROCKET_COLORS);
    sprite(["ggggggggggggg"], 1, 14, { g: "#64748B" });
  }
}

var WHALE_COLORS = { b: "#4C8DFF", l: "#D6E6FF", w: "#FFFFFF", k: "#000000", a: "#22D3EE" };
var WHALE = [
  "...........b..b",
  "...........bbbb",
  "..bbbbbb....bb.",
  ".bbbbbbbbb..bb.",
  "bbbbbbbbbbbbbb.",
  "bwkbbbbbbbbbb..",
  "llllbbbbbbbbb..",
  ".llllllbbbbb...",
  "..lllllllb....."
];
// What still looks out of the water when it dives: the tip of its head and its tail.
var WHALE_DIVING = [
  "..........bb.bb",
  "..........bbbbb",
  "............b..",
  "..bbb.......b..",
  ".bwkbb.....bb..",
  ".bbbbbb...bbb.."
];
var SPOUTS = [["a...a", ".a.a.", "..a..", "..a.."], [".a.a.", "a.a.a", "..a..", "..a.."]];

function drawWaves(y, ms) {
  for (var c = 0; c < 15; c++) setPixel(c, y + ((c + Math.floor(ms / 300)) % 4 < 2 ? 0 : 1), "#22D3EE");
}

// Up: it blows water, higher from 5% on. Down: it sinks, and only the tip of its head and its tail look out. Otherwise it floats, asleep without data.
function drawWhale(percent, ms) {
  var now = mood(percent);
  if (now === "down") {
    sprite(WHALE_DIVING, 0, 4 + Math.floor(ms / 700) % 2, WHALE_COLORS);
    for (var r = 9; r < HEIGHT; r++) {
      for (var c = 0; c < 15; c++) setPixel(c, r, "#123F78");
    }
    drawWaves(9, ms);
    var rise = Math.floor(ms / 250) % 5;
    setPixel(3, 15 - rise, "#BAE6FD");
    setPixel(5, 15 - (rise + 2) % 5, "#BAE6FD");
    return;
  }
  var y = now === "up" ? 5 : 4 + Math.floor(ms / 1000) % 2;
  var whale = now === "asleep" ? WHALE.map(function (row) { return row.replace("wk", "bb"); }) : WHALE;
  sprite(whale, 0, y, WHALE_COLORS);
  if (now === "up") sprite(SPOUTS[Math.floor(ms / 300) % 2], 2, percent >= 5 ? 0 : 3, WHALE_COLORS);
  if (now === "up" && percent >= 5) sprite(["a", "a", "a"], 4, 4, WHALE_COLORS);
  drawWaves(14, ms);
}

function disc(x, y, size, color) {
  var middle = (size - 1) / 2;
  for (var r = 0; r < size; r++) {
    for (var c = 0; c < size; c++) {
      var dx = c - middle, dy = r - middle;
      if (dx * dx + dy * dy <= size * size / 4) setPixel(x + c, y + r, color);
    }
  }
}

// The P badge after Paribu's logo, on its olive tile; a gleam runs over the tile now and then.
// The logo belongs to Paribu.
var P_BADGE = [
  "##########..",
  "###########.",
  "..##.....###",
  "..##......##",
  "..##......##",
  "..##.....###",
  "###########.",
  "##########..",
  "..##........",
  "..##........",
  "..##........"
];

function drawPBadge(ms) {
  var gleam = Math.floor(ms / 60) % 60;
  for (var r = 0; r < 15; r++) {
    for (var c = 0; c < 15; c++) {
      if ((r === 0 || r === 14) && (c === 0 || c === 14)) continue;
      setPixel(c, r, Math.abs(r + c - gleam) < 2 ? "#CBDD85" : "#A2B950");
    }
  }
  sprite(P_BADGE, 2, 2, { "#": WHITE });
}

var COIN_COLORS = {
  BTC: "#F7931A", ETH: "#7C8CF8", USDT: "#26A17B", SOL: "#A855F7", XRP: "#60A5FA", AVAX: "#E84142",
  DOGE: "#D4B13F", PEPE: "#4ADE50", SHIB: "#FF6A1A", ADA: "#3B82F6", TRX: "#FF3344", LINK: "#3B6FF5",
  DOT: "#E6007A", LTC: "#9CA3AF", USDC: "#2775CA", XLM: "#94A3B8", ATOM: "#8B93C9", BONK: "#FBBF24"
};
var OTHER_COLORS = ["#F472B6", "#38BDF8", "#FBBF24", "#A3E635", "#C084FC", "#FB923C", "#2DD4BF"];

function coinColor(symbol) {
  if (COIN_COLORS[symbol]) return COIN_COLORS[symbol];
  var sum = 0;
  for (var i = 0; i < symbol.length; i++) sum += symbol.charCodeAt(i);
  return OTHER_COLORS[sum % OTHER_COLORS.length];
}

// The coin's first letter in a ring of its colour.
function drawLargeBadge(symbol) {
  var letter = symbol.charAt(0);
  disc(0, 0, 16, coinColor(symbol));
  disc(2, 2, 12, "#000000");
  drawText(letter, Math.floor((16 - textWidth(letter, 2)) / 2), 3, WHITE, 2);
}

var STAR  = ["..y..", "yyyyy", ".yyy.", ".yyy.", "y...y"];
var FALL  = ["..r..", "..r..", "rrrrr", ".rrr.", "..r.."];
var ARROW_UP   = ["..g..", ".ggg.", "ggggg"];
var ARROW_DOWN = ["rrrrr", ".rrr.", "..r.."];
var SIGN_COLORS = { y: "#FFD43B", r: RED, g: GREEN };

// ---- The display ----

// Draws the character and returns where the text begins.
function drawCharacter(config, percent, ms) {
  if (config.character === "Frog") drawFrog(percent, ms);
  else if (config.character === "Bull and bear") drawBullAndBear(percent, ms);
  else if (config.character === "Rocket") drawRocket(percent, ms);
  else if (config.character === "Whale") drawWhale(percent, ms);
  else if (config.character === "P badge") drawPBadge(ms);
  else return 0;
  return 17;
}

// How many coins rose and fell, and a bar with their shares.
function drawMarket(config, all, ms) {
  var x = drawCharacter(config, all.middle, ms);
  var room = WIDTH - x;
  var title = LANGUAGE === "tr" ? "PİYASA" : "MARKET";
  drawText(title, x + Math.floor((room - textWidth(title, 1)) / 2), 0, WHITE, 1);
  sprite(ARROW_UP, x, 8, SIGN_COLORS);
  drawText(String(all.up), x + 7, 7, GREEN, 1);
  var down = String(all.down);
  drawText(down, WIDTH - textWidth(down, 1), 7, RED, 1);
  sprite(ARROW_DOWN, WIDTH - textWidth(down, 1) - 7, 8, SIGN_COLORS);
  var share = Math.round(room * all.up / (all.up + all.down));
  for (var c = 0; c < room; c++) {
    setPixel(x + c, 14, c < share ? GREEN : RED);
    setPixel(x + c, 15, c < share ? GREEN : RED);
  }
}

// star: "best" or "worst" for the day's stars, otherwise nothing.
// mixed: both currencies are on the display in turn, so a price in TL needs its unit, too.
function draw(config, symbol, star, market, mixed, flash, old, ms) {
  var x = drawCharacter(config, market ? market.percent : null, ms);
  var large = x === 0 && config.coinBadges;
  if (large) {
    drawLargeBadge(symbol);
    x = 17;
  }
  var room = WIDTH - x;

  // First line: the coin and its change in 24 hours. What doesn't fit is left out, the small badge or sign first.
  var percent = market ? formatPercent(market.percent, 1) : "";
  if (textWidth(symbol, 1) + 2 + textWidth(percent, 1) > room && market) percent = formatPercent(market.percent, 0);
  var left = x;
  // Beside the large badge the small one is left out, but the name stays in the same place.
  var small = star || config.coinBadges;
  if (small && 7 + textWidth(symbol, 1) + 2 + textWidth(percent, 1) <= room) {
    if (star) sprite(star === "best" ? STAR : FALL, x, 0, SIGN_COLORS);
    else if (!large) disc(x, 0, 5, coinColor(symbol));
    left += 7;
  } else if (large) {
    // A long name goes as far from the large badge as the percentage lets it.
    left = Math.max(x, WIDTH - textWidth(percent, 1) - 2 - textWidth(symbol, 1));
  }
  drawText(symbol, left, 0, WHITE, 1);
  if (market) {
    var color = percent.charAt(0) === "+" ? GREEN : percent.charAt(0) === "-" ? RED : GREY;
    drawText(percent, WIDTH - textWidth(percent, 1), 0, color, 1);
  }

  // Second line: the price, as large as it fits. A price in USDT is made small to fit its unit; one in TL only when mixed.
  var price = "...", unit = "";
  if (market) {
    price = formatPrice(market.last);
    unit = market.quote === "usdt" ? "USDT" : "TL";
  } else if (markets) price = LANGUAGE === "tr" ? "BULUNAMADI" : "NOT FOUND";
  var unitWidth = unit ? 3 + textWidth(unit, 1) : 0;
  var scale = textWidth(price, 2) + (unit === "USDT" || mixed ? unitWidth : 0) <= room ? 2 : 1;
  if (textWidth(price, scale) + unitWidth > room) unit = "", unitWidth = 0;
  var priceColor = !market || old ? GREY : flash ? (flash.up ? GREEN : RED) : "#FFE08A";
  var start = x + Math.floor((room - textWidth(price, scale) - unitWidth) / 2);
  drawText(price, start, scale === 2 ? 6 : 9, priceColor, scale);
  if (unit) drawText(unit, start + textWidth(price, scale) + 3, scale === 2 ? 11 : 9, priceColor, 1);
}

function handleAction(id) {
  if (id !== "next") return;
  index++;
  shownAt = Date.now();
}

function render(config) {
  var now = Date.now();
  load(now);
  var slides = slideList(config);
  if (shownAt === 0) shownAt = now;
  if (now - shownAt >= config.seconds * 1000) {
    index++;
    shownAt = now;
  }
  index = index % slides.length;
  var slide = slides[index];
  if (slide.market) {
    drawMarket(config, slide.market, now);
    return;
  }
  var market = findMarket(slide);
  var mixed = slides.some(function (s) { return s.quote && s.quote !== slides[0].quote; });
  var change = market && changes[market.id];
  var flash = change && now - change.at < FLASH ? change : null;
  draw(config, slide.symbol, slide.star, market, mixed, flash, now - loadedAt > OLD_AFTER, now);
}

function preview(config) {
  draw(config, "ETH", null, { quote: "tl", last: 84321, percent: 3.8 }, false, null, false, 1000);
}
