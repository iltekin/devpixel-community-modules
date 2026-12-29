// A pigeon flies on the spot with a letter; beside it, how many Wingelope pigeons are in the air right now.
var URL = "https://wingelope.com/api/v1/sky";
var count = null;
var lastTry = 0;

var COLORS = { g: "#A9BAD9", d: "#6C82B8", w: "#D3DEF2", n: "#35C48D", e: "#101010", o: "#FF9A3C", L: "#FFF6DF", R: "#FF4D4D" };

var BODY = [
  ".............ggg..",
  ".............geg..",
  ".............nggoo",
  "dd.........nnnn...",
  "ddddgggggggnnn....",
  "..ddggggggggg.....",
  ".....gggggg.......",
  "........LLLLLL....",
  "........LLRRLL....",
  "........LLLLLL...."
];
// The wing in four positions, with the row it starts at, counted from the top of the body.
var UP = { top: -4, rows: ["....ww............", "....www...........", "....wwww..........", ".....wwww.........", ".....wwwww........", "......wwwww.......", "......dwwww.......", ".......dddd.......", "........dd........"] };
var MID = { top: 1, rows: ["...www............", "...wwwwww.........", "....wwwwwww.......", ".....ddwwww.......", "........dd........"] };
var DOWN = { top: 4, rows: ["......wwwww.......", ".....wwwww........", "....wwww..........", "...www............", "...ww............."] };
var WINGS = [UP, MID, DOWN, MID];

function sprite(rows, x, y) {
  for (var r = 0; r < rows.length; r++) {
    for (var c = 0; c < rows[r].length; c++) {
      var color = COLORS[rows[r].charAt(c)];
      if (color && y + r >= 0 && y + r < HEIGHT) setPixel(x + c, y + r, color);
    }
  }
}

function pigeon(x, step) {
  var wing = WINGS[step % 4];
  var y = 5 + (step % 4 === 2 ? -1 : 0); // the body rises as the wings push down
  sprite(BODY, x, y);
  sprite(wing.rows, x, y + wing.top);
}

// Wisps of cloud drift past behind the pigeon.
function clouds(ms) {
  [[1, 5, 90], [14, 4, 70], [8, 3, 120]].forEach(function (cloud, i) {
    var x = 24 - Math.floor(ms / cloud[2] + i * 11) % 30;
    for (var k = 0; k < cloud[1]; k++) if (x + k >= 0 && x + k < 22) setPixel(x + k, cloud[0], "#34507E");
  });
}

function draw(config, value, ms) {
  var t = config && config.animate === false ? 0 : ms;
  clouds(t);
  pigeon(1, Math.floor(t / 200));
  var text = value === null ? "..." : value > 99999 ? Math.floor(value / 1000) + "K" : String(value);
  var room = WIDTH - 21;
  var scale = textWidth(text, 2) <= room ? 2 : 1;
  drawText(text, 21 + Math.floor((room - textWidth(text, scale)) / 2), Math.floor((HEIGHT - 5 * scale) / 2), config.color, scale);
}

function load() {
  if (Date.now() - lastTry < 60000) return;
  lastTry = Date.now();
  try {
    var answer = JSON.parse(httpGet(URL));
    if (typeof answer.inFlight === "number") count = answer.inFlight;
  } catch (e) {
    log("wingelope: " + e);
  }
}

function render(config) {
  load();
  draw(config, count, Date.now());
}

function preview(config) {
  draw(config, 128, 0);
}
