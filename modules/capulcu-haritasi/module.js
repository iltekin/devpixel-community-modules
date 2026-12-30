function createLumos() {
  // The timeline advances in tenths of a second. Each shot starts at an absolute tick.
  // Path entries pair floor coordinates with [elapsed seconds, distance walked] cues.
  const score = {
    shots: [
      { key: "tap", start: 0, len: 34, name: "Fred ve George’un sırrı" },
      { key: "oath1", start: 34, len: 30, name: "Yemin" },
      { key: "oath2", start: 64, len: 34, name: "Yeminin son sözleri" },
      { key: "makers1", start: 98, len: 24, name: "İlk iki imza" },
      { key: "makers2", start: 122, len: 24, name: "Dört Çapulcu" },
      { key: "title", start: 146, len: 50, name: "Çapulcu Haritası" },
      { key: "unfold", start: 196, len: 60, name: "Parşömenin iki kanadı" },
      { key: "dumbledore", start: 256, len: 100, name: "Dumbledore’un çalışma odası" },
      { key: "newt", start: 356, len: 55, name: "Sağ alt köşede Newt" },
      { key: "filch", start: 411, len: 80, name: "Filch gece devriyesinde" },
      { key: "night", start: 491, len: 40, name: "Uyuyan yatakhane" },
      { key: "found", start: 531, len: 95, name: "Harry, Peter’ın adını görüyor" },
      { key: "harry", start: 626, len: 24, name: "Harry, Lumos ışığında" },
      { key: "gallery", start: 650, len: 56, name: "Işıktan uyanan tablolar" },
      { key: "footfall", start: 706, len: 36, name: "Harry koridora adım atıyor" },
      { key: "peter", start: 742, len: 250, name: "Peter, Harry’nin yanından geçiyor" },
      { key: "glass", start: 992, len: 44, name: "Harry aynadaki yansımasından irkiliyor" },
      { key: "shush", start: 1036, len: 34, name: "Portreler sus işareti yapıyor" },
      { key: "snape", start: 1070, len: 100, name: "Snape’in ayak izleri yaklaşıyor" },
      { key: "mischief", start: 1170, len: 64, name: "Muzurluk tamamlandı" },
      { key: "nox", start: 1234, len: 26, name: "Nox" },
      { key: "light", start: 1260, len: 34, name: "Snape’in asası yanıyor" },
      { key: "blink", start: 1294, len: 52, name: "Harry’nin gözleri" },
      { key: "held", start: 1346, len: 84, name: "Koridorda yüz yüze" },
      { key: "unfurl", start: 1430, len: 80, name: "Snape boş parşömeni istiyor" },
      { key: "reveal", start: 1510, len: 60, name: "Asanın ucundaki mürekkep" },
      { key: "mocker", start: 1570, len: 120, name: "Harita Snape ile eğleniyor" },
      { key: "lupin", start: 1690, len: 100, name: "Lupin araya giriyor" },
      { key: "escape", start: 1790, len: 60, name: "Harry ile Lupin uzaklaşıyor" },
      { key: "patrol0", start: 1850, len: 50, name: "Ron ve Hermione" },
      { key: "patrol1", start: 1900, len: 50, name: "Lupin" },
      { key: "patrol2", start: 1950, len: 50, name: "Fred ve George" },
      { key: "patrol3", start: 2000, len: 50, name: "Sirius" },
      { key: "patrol4", start: 2050, len: 50, name: "Filch ve Bayan Norris" },
      { key: "patrol5", start: 2100, len: 50, name: "Hagrid" },
      { key: "patrol6", start: 2150, len: 50, name: "Draco" },
      { key: "patrol7", start: 2200, len: 50, name: "Snape ve Harry" },
      { key: "patrol8", start: 2250, len: 50, name: "Peter" },
      { key: "seal", start: 2300, len: 40, name: "Parşömen yeniden katlanıyor" },
    ],
    spells: [
      ["I SOLEMNLY", "SWEAR THAT"],
      ["I AM UP TO", "NO GOOD."],
      ["MOONEY,", "WORMTAIL,"],
      ["PADFOOT", "& PRONGS"],
    ],
    characters: [
      ["ALBVS", "DVMBLEDORE"],
      ["NEWT", "SCAMANDER"],
      ["ARGUS FILCH"],
      ["PETER", "PETTIGREW"],
      ["PETER PETTIGREW", "HARRY POTTER", "PETER PETTIGREW"],
      ["HARRY POTTER", "SEVERUS", "SNAPE"],
    ],
    paths: {
      peter: [
        [
          [276, 28],
          [276, 16],
          [262, 16],
          [268, 16],
          [250, 16],
          [244, 11],
          [228, 11],
          [222, 16],
          [198, 16],
          [198, 34],
        ],
        [
          [0, 0],
          [2.4, 12],
          [3.4, 12],
          [5.6, 26],
          [6.8, 26],
          [7.8, 32],
          [8.8, 32],
          [11.8, 50],
          [13.2, 50],
          [14.6, 57.8],
          [17, 73.8],
          [18.2, 81.6],
          [21.8, 105.6],
          [25, 122],
        ],
      ],
      harry: [
        [
          [204, 16],
          [234, 16],
        ],
        [
          [0, 0],
          [5.56, 30],
        ],
      ],
      found: [
        [
          [188, 12],
          [180, 12],
          [180, 20],
          [185, 20],
          [185, 12],
          [188, 12],
        ],
        [
          [0, 0],
          [1.4, 0],
          [3.6, 14],
          [4.4, 16],
          [5.6, 16],
          [6.4, 21],
          [8, 29],
          [9.5, 29],
        ],
      ],
      newt: [
        [
          [84, 26],
          [84, 10],
        ],
        [
          [0, 0],
          [1, 0],
          [4, 16],
        ],
      ],
      filch: [
        [
          [56, 16],
          [130, 16],
        ],
        [
          [0, 0],
          [10, 70],
        ],
      ],
      study: [
        [
          [17, 21],
          [17, 11],
          [23, 11],
          [23, 21],
          [17, 21],
        ],
        [
          [0, 0],
          [12, 72],
        ],
      ],
      snape: [
        [
          [324, 48],
          [324, 8],
        ],
        [
          [0, 0],
          [11.8, 40],
        ],
      ],
    },
    harry: 234,
    stride: 5,
    wander: [
      ["RON WEASLEY", "HERMIONE GRANGER"],
      ["REMUS LUPIN"],
      ["FRED WEASLEY", "GEORGE WEASLEY"],
      ["SIRIUS BLACK"],
      ["ARGUS FILCH", "MRS NORRIS"],
      ["RUBEUS HAGRID"],
      ["DRACO MALFOY"],
      ["SEVERUS SNAPE", "HARRY POTTER"],
      ["PETER PETTIGREW"],
    ],
    duration: 2340,
  };
  const { round, cos, sin, abs, max, min, PI } = Math;
  const black = 0x000000,
    paper = 0xffe5a1,
    light = 0xfffbea,
    brass = 0xb87435,
    bronze = 0x644226,
    ink = 0x2c1c11,
    gilt = 0xffbd5a,
    amber = 0xd57a29,
    pearl = 0xe0f9ff,
    ice = 0x83e9f4,
    stone = 0x568591,
    mist = 0x214957,
    lilac = 0xc2bbff;
  const tc = (a, b, q) => round(a * (1 - q) + b * q);
  function mix(a, b, q) {
    q = max(0, min(1, q));
    return (
      tc(a >> 16, b >> 16, q) * 65536 +
      tc((a >> 8) & 255, (b >> 8) & 255, q) * 256 +
      tc(a & 255, b & 255, q)
    );
  }
  const dim = (c, q) => mix(0, c, q);
  const letter = {
    A: [2, 5, 7, 5, 5],
    B: [6, 5, 6, 5, 6],
    C: [3, 4, 4, 4, 3],
    D: [6, 5, 5, 5, 6],
    E: [7, 4, 6, 4, 7],
    F: [7, 4, 6, 4, 4],
    G: [7, 4, 5, 5, 7],
    H: [5, 5, 7, 5, 5],
    I: [7, 2, 2, 2, 7],
    J: [1, 1, 1, 5, 2],
    K: [5, 5, 6, 5, 5],
    L: [4, 4, 4, 4, 7],
    M: [17, 27, 21, 17, 17],
    N: [9, 13, 11, 9, 9],
    O: [2, 5, 5, 5, 2],
    P: [6, 5, 6, 4, 4],
    Q: [2, 5, 5, 7, 3],
    R: [6, 5, 6, 5, 5],
    S: [3, 4, 2, 1, 6],
    T: [7, 2, 2, 2, 2],
    U: [5, 5, 5, 5, 7],
    V: [5, 5, 5, 5, 2],
    W: [17, 17, 21, 21, 10],
    X: [5, 5, 2, 5, 5],
    Y: [5, 5, 2, 2, 2],
    Z: [7, 1, 2, 4, 7],
    "'": [1, 1, 0, 0, 0],
    ".": [0, 0, 0, 0, 1],
    ",": [0, 0, 0, 1, 2],
    " ": [0, 0, 0, 0, 0],
    "&": [12, 18, 12, 21, 14],
  };
  const width = (s) => ({ M: 5, N: 4, W: 5, "&": 5, "'": 1, ".": 1, ",": 2, " ": 2 })[s] || 3;
  const length = (s) => Array.from(s).reduce((x, c) => x + width(c) + 1, -1);

  const tiles = {};
  const { floor, sqrt, hypot, ceil, pow, sign } = Math;
  const tau = 2 * PI,
    cl = (x, a = 0, b = 1) => min(b, max(a, x)),
    tri = (x, a, b) => cl((x - a) / (b - a));
  const smooth = (x, a = 0, b = 1) => {
    let k = tri(x, a, b);
    return k * k * (3 - 2 * k);
  };
  const zoom = (a, b, t) => a + (b - a) * smooth(t);
  const mod = (n, m) => ((n % m) + m) % m;
  const noise = (n, h = 0) => mod(sin(n * 91.437 + h * 47.312) * 28701.28, 1);
  const pulse = (t, start, width) => {
    const r = cl((t - start) / width);
    return sin(r * PI) ** 2;
  };
  const inks = [gilt, ice, lilac, paper],
    highs = [0xfff9df, 0xf1ffff, 0xffefff, light],
    lows = [0xba6222, 0x20788d, 0x7152a4, 0xcf9244];
  const names = score.characters,
    shots = score.shots,
    scripts = score.paths;
  let f = 0,
    T = 0,
    t = 0,
    part = 0,
    img,
    role,
    owner = 0,
    report;
  const reportTo = (fn) => {
    report = fn;
  };
  function p(x, y, c, q = 1) {
    x = round(x);
    y = round(y);
    if (x < 0 || x >= 64 || y < 0 || y >= 16 || q <= 0.002) return;
    const i = x + y * 64;
    if (report && owner && role[i] && role[i] !== owner && q > 0.3) report(f, x, y, role[i], owner);
    if (report && owner && q > 0.3) role[i] = owner;
    img[i] = q >= 1 ? c : mix(img[i], c, q);
  }
  function line(x, y, X, Y, c, q = 1) {
    const d = max(1, ceil(max(abs(X - x), abs(Y - y))));
    for (let i = 0; i <= d; i++) p(tc(x, X, i / d), tc(y, Y, i / d), c, q);
  }
  function chain(a, c, q = 1) {
    for (let i = 2; i < a.length; i += 2) line(a[i - 2], a[i - 1], a[i], a[i + 1], c, q);
  }
  function rect(x, y, w, h, c, q = 1) {
    for (let i = 0; i < h; i++) line(x, y + i, x + w - 1, y + i, c, q);
  }
  function fade(k) {
    if (k < 1) for (let i = 0; i < 1024; i++) img[i] = dim(img[i], k);
  }
  function ellipse(x, y, a, b, c, q = 1, from = 0, to = tau) {
    if (q <= 0 || a < 0.1 || b < 0.1) return;
    const n = ceil(max(a, b) * abs(to - from) * 1.1);
    for (let i = 0; i <= n; i++) {
      let w = from + ((to - from) * i) / n;
      p(x + a * cos(w), y + b * sin(w), c, q);
    }
  }
  function halo(x, y, a, b, c, k) {
    for (let j = max(0, ceil(y - b)); j <= min(15, y + b); j++)
      for (let i = max(0, ceil(x - a)); i <= min(63, x + a); i++) {
        const d = 1 - ((i - x) / a) ** 2 - ((j - y) / b) ** 2;
        if (d > 0) p(i, j, c, d * d * k);
      }
  }
  function star(x, y, c = paper, k = 1, r = 1) {
    if (k < 0.01) return;
    for (let a = 1; a <= r; a++) {
      const l = (k * (r + 1 - a)) / r;
      for (let s of [-1, 1]) {
        p(x + s * a, y, c, l);
        p(x, y + s * a, c, l * 0.93);
      }
    }
    if (r >= 3) for (let s of [-1, 1]) for (let j of [-1, 1]) p(x + s, y + j, c, k * 0.42);
    p(x, y, mix(c, light, 0.78), k);
  }
  function analyze(route, tt, loop = false) {
    const [path, moments] = scripts[route];
    let full = 0;
    const seg = path.slice(1).map(([x, y], i) => {
      const [x0, y0] = path[i],
        dx = x - x0,
        dy = y - y0,
        len = hypot(dx, dy);
      const s0 = full;
      full += len;
      return { x0, y0, dx, dy, len, s0, end: full };
    });
    function position(d) {
      d = loop ? mod(d, full) : cl(d, 0, full);
      const a = seg.find((s) => s.end > d + 1e-6) || seg[seg.length - 1];
      const u = cl((d - a.s0) / a.len);
      return [a.x0 + a.dx * u, a.y0 + a.dy * u, sign(a.dx), sign(a.dy)];
    }
    function reached(d) {
      for (let i = 1; i < moments.length; i++) {
        let [t0, a] = moments[i - 1],
          [t1, b] = moments[i];
        if (d <= b && a !== b) return t0 + (t1 - t0) * cl((d - a) / (b - a));
      }
      return moments[moments.length - 1][0];
    }
    let D = 0,
      stop = false,
      waiting = 0;
    for (let j = 1; j < moments.length; j++) {
      const [t0, a] = moments[j - 1],
        [t1, b] = moments[j];
      D = a + (b - a) * tri(tt, t0, t1);
      if (tt < t1) {
        stop = a === b;
        waiting = tt - t0;
        break;
      }
      if (j === moments.length - 1) {
        stop = true;
        waiting = tt - t1;
      }
    }
    return { D, position, stop, waiting, reached, loc: position(D) };
  }
  const ease = smooth;
  const lerp = (a, b, v) => a + (b - a) * v;
  const gate = (u, a, b, fall = 0.32) => smooth(u, a, a + fall) * (1 - smooth(u, b - fall, b));
  const shade = [0xfeb64d, 0x58d6f2, 0xc6a2ff, 0xffda8f, 0x45d3a5, 0xef7771];
  const pale = [0xffedac, 0xc3f7ff, 0xe9d7ff, 0xffefd1, 0xb9ffe4, 0xffdfbc];
  const shadow = [0x904113, 0x0b4a64, 0x643173, 0x8a5521, 0x1f765a, 0x7e3d2c];
  const low = 0x3b271b,
    edge = 0x815029;
  let showNames = true,
    written = 0,
    wordCount = 0;
  const mini = {
    A: [2, 5, 7, 5],
    B: [6, 7, 5, 6],
    C: [3, 4, 4, 3],
    D: [6, 5, 5, 6],
    E: [7, 6, 4, 7],
    F: [7, 6, 4, 4],
    G: [3, 4, 5, 7],
    H: [5, 7, 5, 5],
    I: [1, 1, 1, 1],
    J: [1, 1, 5, 2],
    K: [5, 6, 6, 5],
    L: [4, 4, 4, 7],
    M: [17, 27, 21, 17],
    N: [9, 13, 11, 9],
    O: [2, 5, 5, 2],
    P: [6, 5, 6, 4],
    Q: [2, 5, 7, 3],
    R: [6, 5, 6, 5],
    S: [3, 6, 1, 6],
    T: [7, 2, 2, 2],
    U: [5, 5, 5, 7],
    V: [5, 5, 5, 2],
    W: [17, 21, 21, 10],
    X: [5, 2, 2, 5],
    Y: [5, 5, 2, 2],
    Z: [7, 1, 4, 7],
    " ": [0, 0, 0, 0],
    ".": [0, 0, 0, 1],
    ",": [0, 0, 1, 2],
    "'": [1, 1, 0, 0],
    "&": [4, 10, 13, 6],
  };
  const mw = (c) => (c === "I" ? 1 : c === "&" ? 4 : width(c)),
    len = (s) => Array.from(s).reduce((a, c) => a + mw(c) + 1, -1);
  function write(s, x, y, who, k = 1, reveal = 1, small = true) {
    if (k < 0.025 || reveal <= 0) return;
    const span = small ? len(s) : length(s),
      h = small ? 4 : 5;
    x = x === "c" ? round((64 - span) / 2) : round(x);
    y = round(y);
    if (x < 0 || x + span > 64 || y < 0 || y + h > 16) throw Error(s + " " + f + " " + x + " " + y);
    let limit = x + ceil(span * cl(reveal));
    const base = x;
    owner = 11 + who;
    for (let ch of s) {
      let glyph = small ? mini[ch] : letter[ch],
        w = small ? mw(ch) : width(ch);
      for (let i = 0; i < w; i++)
        if (x + i < limit)
          for (let j = 0; j < h; j++)
            if (glyph[j] & (1 << (w - i - 1))) {
              const z = reveal < 1 ? cl(1 - (limit - x - i - 1) / 5) : 0;
              p(x + i, y + j, mix(mix(pale[who], shade[who], j / h), light, z), k);
              written++;
            }
      x += w + 1;
    }
    owner = 0;
    wordCount++;
  }
  function tag(s, x, y, c, u, a, b) {
    const k = gate(u, a, b, 0.34);
    if (!showNames || k <= 0.015) return;
    const w = len(s),
      x0 = round(cl(x, 1, 63 - w));
    owner = 11 + c;
    rect(x0 - 1, y - 1, w + 2, 6, 0, k);
    write(s, x0, y, c, 0.79 * k, smooth(u, a, a + 0.38));
    owner = 0;
  }
  function candle(x, y, k = 0.8, c = 0) {
    let energy = k * (0.86 + 0.08 * sin(T * 5 + x) + 0.06 * cos(T * 10.3));
    halo(x, y, 5.5, 5, shade[c], 0.22 * energy);
    p(x, y - 1, shade[c], energy * 0.62);
    p(x, y, pale[c], energy);
    p(x, y + 1, edge, k);
  }
  function firefly(x, y, n, c, q = 1) {
    p(x, y, c, q * (0.54 + 0.38 * cos(n * 2.4 + T * 2.17)));
  }
  // Shoe centres are fixed to the stone floor. The sole rolls onto the ground after the heel.
  function boot(X, Y, a, c, q = 1, side = 1, size = 1, press = 1) {
    if (q < 0.065 || X < -5 || X > 68 || Y < -5 || Y > 20) return;
    const x = round(X),
      y = round(Y);
    const idx = mod(round((a * 4) / PI), 8);
    let dx = [1, 1, 0, -1, -1, -1, 0, 1][idx],
      dy = [0, 1, 1, 1, 0, -1, -1, -1][idx];
    const toe = mix(shade[c], pale[c], q * 0.8),
      heel = mix(shadow[c], shade[c], 0.64 + 0.3 * q);
    const sx = -dy * side,
      sy = dx * side;
    owner = 1 + c;
    function dot(i, j, col, m) {
      p(i, j, dim(col, cl(m * q)));
    }
    const local = (i, j, col, v) => dot(x + dx * i + sx * j, y + dy * i + sy * j, col, v);
    if (dx && dy) {
      const turn = (i, j, col, v) => dot(x + i * dx, y + j * dy, col, v);
      turn(-1, -2, heel, 0.85);
      turn(-2, -1, heel, 0.96);
      if (size > 1) turn(-2, -2, heel, 0.64);
      if (press > 0.16) {
        turn(0, 0, toe, 0.95);
        turn(1, 0, toe, 1);
        turn(0, 1, toe, 0.96);
        turn(1, 1, toe, 1);
        turn(1, 2, toe, 0.82);
        turn(2, 1, toe, 0.86);
        if (size > 1) {
          turn(2, 2, shade[c], 0.71);
          turn(2, 0, shade[c], 0.65);
        }
      } else {
        turn(0, 0, toe, 0.56);
        turn(1, 0, toe, 0.43);
        turn(0, 1, toe, 0.42);
        turn(1, 1, toe, 0.34);
      }
    } else {
      const big = size >= 1.45;
      const u = big ? -3 : -2;
      local(u, 0, heel, 0.97);
      local(u, -1, heel, 0.86);
      if (big) {
        local(u + 1, -1, heel, 0.8);
        local(u + 1, 0, heel, 0.92);
      }
      if (press > 0.13) {
        local(0, -1, toe, 0.85);
        local(0, 0, toe, 0.99);
        local(1, -1, toe, 1);
        local(1, 0, toe, 1);
        local(2, 0, toe, 0.92);
        if (size >= 1) {
          local(2, -1, toe, 0.82);
          local(1, 1, shade[c], 0.76);
        }
        if (size > 1.23) {
          local(2, 1, shade[c], 0.73);
          local(0, 1, shade[c], 0.54);
        }
        if (big) {
          local(3, 0, toe, 0.85);
          local(3, 1, shade[c], 0.52);
        }
      } else {
        local(0, -1, toe, 0.48);
        local(0, 0, toe, 0.61);
        local(1, 0, toe, 0.63);
        local(1, -1, shade[c], 0.55);
      }
    }
    owner = 0;
  }
  function stance(x, y, a, c, q = 1, r = 1, turn = 0) {
    const width = r > 1.1 ? 2.15 : 1.78;
    const dx = sin(a) * width,
      dy = cos(a) * width;
    for (let s of [-1, 1]) {
      const off = s * 0.43;
      boot(
        x - dx * s + cos(a) * off,
        y + dy * s + sin(a) * off,
        a + s * turn,
        c,
        q * (s === -1 ? 1 : 0.92),
        s,
        r
      );
    }
  }
  const byRoute = { study: 4, newt: 4.2, filch: 5, found: 4.1, harry: 5, peter: 5, snape: 4.6 };
  function stepsFor(name) {
    const source = scripts[name],
      times = source[1],
      frames = [],
      sample = analyze(name, 0, name === "study");
    const way = source[0];
    let prev = -999;
    for (let j = 1; j < times.length; j++) {
      const [a, da] = times[j - 1],
        [b, db] = times[j];
      if (da === db) continue;
      let n = max(1, round((db - da) / byRoute[name]));
      if (name === "peter" && da === 26 && db === 32) n = 2;
      let include = j === 1 || times[j - 2][1] === da;
      for (let i = include ? 0 : 1; i <= n; i++) {
        let v = lerp(da, db, i / n),
          t = lerp(a, b, i / n),
          [x, y, dx, dy] = sample.position(v + (i === n ? -0.001 : 0.001));
        if (t - prev < 0.12) continue;
        frames.push({ t, x, y, dist: v, a: Math.atan2(dy, dx), side: frames.length % 2 ? 1 : -1 });
        prev = t;
      }
    }
    return frames;
  }
  const footsteps = Object.fromEntries(Object.keys(scripts).map((r) => [r, stepsFor(r)]));
  function trace(route, u, c, view, keep = 4.1, brightness = 1) {
    const u0 = max(0, u),
      tr = analyze(route, u0, route === "study");
    const [x, y, dx, dy] = tr.loc,
      head = view(x, y, tr.D);
    const waiting = tr.stop && tr.waiting >= 0.11;
    const trail = footsteps[route];
    const j = trail.findLastIndex((v) => v.t <= u0 + 0.0001);
    const standing = waiting || j < 0;
    const size = head[2] || 1;
    halo(head[0], head[1], 7 * size, 5 * size, shade[c], (0.063 + 0.015 * sin(T * 3.6)) * brightness);
    for (let h = max(0, j - 5); h <= j; h++) {
      const mark = trail[h],
        age = u0 - mark.t;
      if (age >= keep) continue;
      const [X, Y, r = 1, spread = 1.72] = view(mark.x, mark.y, mark.dist);
      if (standing && hypot(X - head[0], Y - head[1]) < 5.1) continue;
      const a = mark.a,
        v = mark.side;
      let q = cl(1 - age / keep) ** 1.4;
      if (!standing && h === j) q = 1;
      if (h < j - 1) q *= 0.77;
      if (standing) q *= 0.52;
      if (route === "peter" && tr.D > 26 && tr.D <= 40 && mark.dist < 26) q *= 0.52;
      if (route === "peter" && tr.D > 32 && mark.dist < 32) q *= 0.55;
      if (route === "peter" && tr.D > 79 && abs(mark.x - score.harry) < 6.6) q *= 1 - smooth(tr.D, 79, 86);
      if (route === "peter" && age > 0.23 && h < j && hypot(mark.x - x, mark.y - y) < 4.2) continue;
      if (route === "peter" && h < j && mark.t <= 6.8 && u >= 6.8 && u < 8.8 && mark.dist >= 20) continue;
      if (route === "peter" && h < j && mark.t <= 8.8 && u >= 8.8 && u < 10.4 && mark.dist >= 21) continue;
      if (q < 0.085) continue;
      const tip = smooth(age, 0, 0.095);
      boot(X - sin(a) * v * spread, Y + cos(a) * v * spread, a, c, q * brightness, v, r, tip);
    }
    if (standing) {
      const before = tr.position(tr.D - 0.01),
        after = tr.position(tr.D + 0.01);
      const a = Math.atan2(before[3], before[2]),
        b = Math.atan2(after[3], after[2]);
      const turn = mod(b - a + PI, tau) - PI;
      const angle = a + turn * smooth(tr.waiting, 0.26, 0.84);
      stance(head[0], head[1], angle, c, brightness, size, turn * pulse(tr.waiting, 0.26, 0.48) * 0.17);
    }
    return tr;
  }
  function gothicHall(seconds, length, returning = false) {
    // Perspective projection of a stone passage and archways, with a hand held light.
    const turn = returning ? smooth(seconds, 0.1, 1.4) : 0;
    const cx = returning ? 19 + 16 * turn : round(31 + 1.35 * sin(seconds * 1.8));
    const horizon = 7.55 + 0.32 * sin(seconds * 6.8);
    const pos = seconds * (returning ? 0.1 : 0.82),
      theta = returning ? 0 : sin(seconds * 3.4);
    const c = returning ? 0x6e557f : 0x94613b,
      b = returning ? 0x3a294d : 0x4b301d;
    const cast = returning ? lilac : ice;
    const vanX = cx + theta * 0.48;
    halo(vanX, horizon, 15, 10, cast, 0.097);
    for (let s of [-1, 1]) {
      line(vanX + 3 * s, horizon + 1, vanX + 34 * s, 17, b, 0.68);
      line(vanX + 4 * s, horizon - 3, vanX + 33 * s, -10, b, 0.5);
      line(vanX + 1 * s, horizon + 1, vanX + 13 * s, 17, b, 0.4);
    }
    for (let i = 6; i >= 0; i--) {
      let z = 0.58 + i - mod(pos, 1),
        r = 15.3 / z;
      if (z < 0.27 || r > 51) continue;
      let x = vanX + theta * r * 0.081;
      let base = horizon + r * 0.4,
        shoulder = horizon - 0.16 * r,
        peak = horizon - 0.74 * r;
      const k = cl((r - 1.5) / 8, 0.17, 0.95);
      for (let s of [-1, 1]) {
        let j = x + r * s;
        line(j, base, j, shoulder, c, k);
        if (r > 6) {
          line(j + s, base, j + s, shoulder, b, 0.67 * k);
          line(j - r * 0.14 * s, base, j + r * 0.12 * s, base, c, k);
          line(j - s, shoulder, j + s, shoulder, c, k);
        }
        chain([j, shoulder, j - 0.25 * r * s, horizon - 0.48 * r, x, peak], c, k);
        if (r > 11) candle(j - s * 1.75, horizon - 1.3, 0.72 * k, returning ? 2 : 0);
      }
      if (r > 6) line(x - r, base, x + r, base, b, k * 0.46);
    }
    // Blue-lit slit at the far end.
    let open = returning ? 0 : smooth(seconds, length - 1.42, length - 0.12);
    let w = round(1 + open ** 3 * 35);
    for (let side of [-1, 1])
      line(vanX + side * w, horizon - 2 - w * 0.34, vanX + side * w, horizon + 1 + w * 0.4, cast, 0.53);
    const wx = returning
      ? 40 - 13 * turn
      : 44 - 5 * smooth(seconds, 0.25, length - 1) + sin(seconds * 3.4) * 0.77;
    const wy = returning ? 9 + 0.38 * cos(seconds * 3) : 9 + cos(seconds * 5) * 0.55;
    line(wx + 13, 17, wx, wy, edge);
    line(wx + 12, 16, wx + 0.89, wy, brass, 0.84);
    halo(wx, wy, 8, 6, ice, 0.18 + 0.03 * cos(T * 5));
    star(wx, wy, ice, 0.92, 2);
    if (!returning) halo(vanX, horizon, open * 30 + 3, open * 12 + 2, cast, open * 0.47);
    if (returning) fade(0.34 + 0.66 * smooth(seconds, 0, 0.41));
  }
  function camera(u, keys) {
    for (let i = 1; i < keys.length; i++) {
      const [x, a] = keys[i - 1],
        [y, b] = keys[i];
      if (u <= y) return lerp(a, b, smooth(u, x, y));
    }
    return keys.at(-1)[1];
  }
  function channel(cx, scale, focus, bend = 0, amount = 1) {
    // A very small vocabulary of architectural marks. Openings stay in world coordinates.
    const s = (x) => 31.5 + (x - cx) * scale;
    const lamps = [39, 68, 91, 117, 166, 182, 208, 222, 247, 269, 296];
    const gaps = [48, 70, 102, 121, 171, 198, 212, 276, 295];
    for (let i = 0; i < 64; i++) {
      const x = (i - 31.5) / scale + cx;
      const lit = amount * (0.72 + 0.24 * cos((x - focus) * 0.164));
      for (let sign of [-1, 1]) {
        const arch = sign < 0 ? [48, 100, 171, 212, 295] : [70, 121, 198, 276];
        let d = 200;
        for (let a of arch) d = min(d, abs(x - a));
        if (d < 3.4) continue;
        let y = sign === -1 ? 1 : 14;
        if (sign === -1 && x > 220 && x < 248) y -= round(2 * bend);
        if (sign === 1 && x > 220 && x < 247) y += round(2 * bend);
        const shift = mod(x, 21) < 6 ? 1 : 0;
        const x1 = floor(x);
        if (mod(x1, 9) !== 0) p(i, y + sign * shift, 0x54321e, lit);
        if (mod(x1, 17) === 0) p(i, y - sign, edge, 0.49 * lit);
        if (mod(x1, 17) === 1) p(i, y - sign, low, lit);
        if (d < 4.2) {
          line(i, y, i, y - sign * 1.4, edge, lit);
          p(i, y - sign * 2, brass, 0.62 * lit);
        }
        if (d < 6 && d >= 5.3) p(i, y - sign, brass, 0.46 * lit);
      }
    }
    for (let [x, invert] of [
      [62, 1],
      [102, -1],
      [193, -1],
      [215, 1],
      [229, -1],
      [243, 1],
      [259, 1],
      [281, -1],
    ]) {
      const i = s(x),
        r = round(3.3 * scale);
      if (i < -8 || i > 72) continue;
      const Y = invert > 0 ? 15 : 0,
        k = amount * (1 - 0.86 * bend);
      ellipse(i, Y, r, 3, edge, 0.68 * k);
      for (let j of [-1, 1]) {
        p(i + j * (r + 1), Y, brass, k);
        p(i + j * (r + 2), Y - invert, edge, k);
      }
      p(i, Y - invert * 2, gilt, 0.59 * k);
    }
    for (const x of lamps) {
      const i = s(x);
      if (i < -8 || i > 71) continue;
      const k = amount * (0.79 + 0.12 * sin(x)) * (1 - 0.71 * bend);
      const y = x % 2 ? 1 : 14;
      const d = y === 1 ? 1 : -1;
      p(i - 1, y, bronze, k);
      p(i + 1, y, bronze, k);
      p(i, y + d, gilt, k);
      p(i, y, paper, k);
      halo(i, y, 4, 3, gilt, 0.19 * k);
    }
  }
  function portal(x, u, opening) {
    const k = opening ? smooth(u, -0.32, 1.4) : smooth(u, 20.04, 22.2);
    if (x < -8 || x > 72) return;
    for (let dir of [-1, 1]) {
      const a = x + dir * 6;
      line(a, 12, a, 15, edge, 0.94);
      line(a - dir, 12, a + dir, 12, brass, 0.66);
      line(a, 14, x + dir * 6 * k, 14, brass, 0.87);
      p(x + dir * 6 * k, 14, ice, 0.67);
    }
    halo(x, 15, 6, 5, ice, 0.12 * k);
  }
  const focusX = [
    [-6, 220],
    [-3.32, 220],
    [-0.85, 241],
    [2.42, 264.5],
    [3.4, 264.5],
    [5.58, 251.7],
    [8.72, 251.7],
    [11.8, 242],
    [13.2, 242],
    [16.3, 235.65],
    [17.19, 235.65],
    [20.65, 217.95],
    [22.35, 205.9],
    [23.58, 200.1],
  ];
  const focusScale = [
    [-6, 1.42],
    [-0.8, 1.14],
    [2.4, 1.39],
    [3.41, 1.39],
    [5.6, 1.34],
    [8.79, 1.34],
    [11.8, 1.24],
    [13.25, 1.24],
    [16, 1.75],
    [16.96, 1.75],
    [19.88, 1.13],
    [21.4, 1.13],
    [23.7, 1.61],
  ];
  function corridor(u) {
    const z = u - 6;
    if (u < 2.48) {
      gothicHall(u, 2.75);
      return;
    }
    if (z >= 23.88) {
      gothicHall(z - 23.88, 3.1, true);
      return;
    }
    const cx = camera(z, focusX),
      sc = camera(z, focusScale),
      X = (x) => 31.5 + (x - cx) * sc;
    const bend = smooth(z, 11.6, 14.15) * (1 - smooth(z, 18.18, 19.99));
    const hX = X(score.harry),
      hY = 8.24 + 2.96 * bend;
    const tr = analyze("peter", max(0, z)),
      [worldX, worldY] = tr.loc;
    const pMid = 8 + 1.91 * bend;
    channel(cx, sc, worldX, bend, 1 - 0.29 * bend);
    if (bend > 0.02) {
      const factor = 0.72 * bend;
      for (let s of [-1, 1]) {
        const a = X(234) + s * sc * 13;
        ellipse(
          a,
          7.5,
          sc * 5.5,
          8.9,
          0x654129,
          factor * 0.82,
          s === 1 ? PI * 0.61 : -PI * 0.39,
          s === 1 ? PI * 1.39 : PI * 0.39
        );
        for (let v of [-1, 1]) {
          const xx = a - s * sc * 6.6;
          line(xx, v === 1 ? 15 : 0, xx - s * sc * 4, v === 1 ? 15 : 0, bronze, factor);
          p(xx, v === 1 ? 14 : 1, brass, factor * 0.7);
        }
        p(a - s * sc * 4.3, 7, brass, factor);
      }
    }
    if (z >= -0.8 && z <= 5.8) portal(X(276), z, true);
    if (z > 18) portal(X(198), z, false);
    if (z >= 0) {
      // Position is attached to the page, even when the camera looks back.
      const project = (x, y, d) => {
        const altitude = cl((16 - y) / 5);
        let Y = pMid - altitude * (4.94 + 1.84 * bend) + (y > 16 ? (y - 16) * 0.92 : 0);
        const spread = 1.51 + 0.16 * (1 - bend);
        return [X(x), Y, sc - 0.1, spread];
      };
      trace("peter", z, 1, project, 4.68, 1 - smooth(z, 23.42, 23.82));
      tag("PETER", X(276) - 23, 2, 1, z, 0.72, 2.79);
    }
    if (u < 5.58) {
      trace("harry", u, 0, (x, y) => [X(x), y - 7.16, 1.21, 1.78], 3.68);
      tag("HARRY", X(202), 1, 0, u, 3.08, 5.13);
    } else if (hX > -12 && hX < 74) {
      const rotation = PI * smooth(z, 17.42, 18.27);
      const hush = pulse(z, 15.44, 2.23);
      halo(hX, hY, 10, 5, gilt, 0.087 + 0.021 * cos(T * 3.2));
      stance(hX, hY, rotation, 0, 1, 1.14 + smooth(bend) * 0.33, 0.08);
      if (z > 17.4 && z < 18.31) p(hX + cos(rotation) * 4, hY - sin(rotation) * 4, paper, 0.59);
    }
    if (u < 3.1) {
      const k = smooth(u, 2.48, 3.1),
        arr = img;
      img = new Uint32Array(1024);
      gothicHall(u, 2.81);
      for (let i = 0; i < 1024; i++) {
        let a = cl(k * 1.9 - abs((i % 64) - 31.5) / 35);
        img[i] = mix(img[i], arr[i], a);
      }
    }
    if (z > 23.25) fade(1 - 0.83 * smooth(z, 23.25, 23.88));
  }
  function tower(x0, top, half, foot, q, seed) {
    const e = top + max(2, round(0.42 * (foot - top)));
    for (let s of [-1, 1]) {
      chain([x0, top, x0 + s * half, e, x0 + s * half, foot], brass, q * 0.86);
      p(x0 + s * (half + 1), e, brass, q * 0.64);
      line(x0 + s * half, e, x0, e, bronze, q);
    }
    p(x0, top, paper, q * 0.91);
    for (let j = e + 1; j < foot; j += 3) p(x0, j, gilt, q * (0.7 + 0.24 * sin(T * 2 + seed + j)));
  }
  function castle(q, c = 31.5) {
    for (let s of [-1, 1]) {
      line(c + s * 25, 14, c, 14, 0x54331e, q);
      for (let [i, h, r] of [
        [19, 9, 1],
        [13, 7, 2],
        [5, 5, 1],
        [9, 3, 2],
      ]) {
        const k = q * cl(q * 2.1 - 0.056 * i);
        tower(c + s * i, h, r, 14, k, i);
      }
      line(c + s * 4, 11, c + s * 13, 11, bronze, q);
    }
    tower(c, 1, 2, 14, q, 2);
    p(c, 13, paper, q);
    for (let x of [4, 7, 21, 48, 55]) firefly(x, 2 + mod(x, 4), x, 0xf4d495, q * 0.84);
  }
  // Small one-line signatures. The nib leaves the image before the camera moves.
  function flourish(a, b, y, sign, q, c = brass) {
    const d = sign;
    const A = a + d * b;
    line(a, y, A, y, c, q * 0.77);
    p(A + d, y - 1, c, q);
    p(A + d, y + 1, c, q);
    p(A + 2 * d, y, gilt, q);
  }
  function spellPair(words, u, L, c = 3, signature = false) {
    const half = L * 0.5;
    const n = u < half ? 0 : 1;
    const v = u - n * half;
    const word = words[n];
    const x = round((64 - len(word)) / 2);
    const rate = signature ? 0.36 : 0.43;
    const lit = cl((v + 0.02) / rate),
      k = 1 - smooth(v, half - 0.26, half);
    const room = x - 5;
    for (let j of [-1, 1]) {
      const s = 31.5 + j * 26;
      if (room > 4) flourish(31.5 + j * (len(word) * 0.5 + 2.3), max(1, room - 1.8), 7, j, 0.84 * k);
      if (signature) {
        const pos = 31.5 + j * (len(word) * 0.5 + 5);
        star(pos, 7.5, gilt, k * (0.32 + 0.4 * lit), 1);
      }
    }
    if (!signature) {
      const x0 = 31.5;
      for (let d of [1, -1]) {
        const X = x0 + d * (11 + (3 * u) / L);
        p(X, 13, bronze, 0.6);
        line(x0 + 2 * d, 13, X - d, 13, bronze, 0.58);
      }
      star(31, 13, gilt, 0.64 + 0.22 * sin(u * 3.91), 1);
    }
    write(word, x, 6, c, k, lit);
    if (lit < 1) {
      const sx = x + lit * len(word);
      halo(sx, 7, 5, 6, gilt, 0.16);
      star(sx, 6 + round(2 + 1.48 * sin(v * 15)), paper, 0.85, 1);
    }
    if (signature) {
      const s = n === 0 ? 1 : -1;
      const z = cl((v - 0.25) / 0.88);
      const start = s > 0 ? 9 : 55;
      for (let j = 0; j <= 16; j++) {
        const l = z - j * 0.028;
        if (l < 0) break;
        p(start + s * l * 45, 12 + 1.29 * sin(l * PI * 4.2), j === 0 ? gilt : brass, k * (1 - j / 18));
      }
    }
  }
  function parchment(u) {
    const current = zoom(42, 25, (u - 0.22) / 1.9),
      v = zoom(4, 9, (u - 0.3) / 1.85);
    const gate = smooth(u, 0.03, 1.17),
      hit = cl((u - 2.27) / 1.13);
    for (let sign of [-1, 1]) {
      const x = round(31.5 + (10 + 16 * gate) * sign);
      for (let y of [2, 13]) {
        line(31.5, y, x, y, bronze, 0.9);
        ellipse(x, y, 2, 1, brass, 0.94);
        p(x - sign * 3, y, brass);
      }
      line(x - sign, 3, x - sign, 12, edge);
      line(x + sign, 3, x + sign, 12, edge, 0.63);
    }
    if (hit > 0) {
      const r = 1 - (1 - hit) ** 2;
      for (let sign of [-1, 1]) {
        const start = sign < 0 ? -1 : 1;
        const angle = hit * 0.86;
        for (let j = 0; j < 30; j++) {
          let a = r - j * 0.019;
          if (a < 0) break;
          const x = current + sign * a * 37,
            y = v + sign * 4.2 * sin(a * PI * 2);
          p(x, y, j < 2 ? paper : gilt, (1 - j / 30) * (1 - hit));
        }
      }
      ellipse(current, v, 34 * r, 13.5 * r, amber, 0.69 * (1 - hit));
    }
    const x = current + 11 * smooth(u, 2.56, 3.38),
      y = v - 4 * smooth(u, 2.56, 3.38);
    line(x + 1, y, x + 21, y - 10, brass);
    line(x + 1, y - 1, x + 22, y - 11, paper, 0.77);
    for (let i of [13, 14, 17]) p(x + i, y - i * 0.5 + 0.5, gilt);
    halo(current, v, 10 + hit * 15, 6 + hit * 6, ice, 0.16 + 0.16 * pulse(u, 2.28, 0.65));
    star(current, v, ice, 0.97 - 0.58 * hit, 2 + round(2 * pulse(u, 2.13, 0.65)));
    for (let j = 0; j < 7; j++) {
      const a = T * 2 + 2.4 * j;
      const d = 2 + noise(j) * 2 + hit * 16;
      p(current + d * cos(a), v + d * 0.56 * sin(a), j % 2 ? gilt : ice, 0.52 * (1 - hit));
    }
  }
  function castleTitle(u) {
    const w = 0.32 + 0.68 * smooth(u, 0, 1.5),
      appear = smooth(u, 1.52, 2.81),
      q = 1 - smooth(u, 4.51, 5);
    castle(w);
    const drawn = img.slice();
    img.fill(0);
    for (let i = 0; i < 1024; i++) p(i % 64, (i >> 6) - round(5 * appear), drawn[i], 0.95);
    if (u < 0.91) star(32, 12, gilt, 1 - u / 0.91, 1);
    if (u < 2.48) write("THE", "c", 11, 3, gate(u, 1.43, 2.48, 0.27));
    if (u >= 2.48) write("MARAUDER'S MAP", "c", 11, 3, q, cl((u - 2.48) / 0.7));
    if (u < 2.5) {
      const x = 56 - 16 * u;
      const y = 2.2 + sin(PI * u);
      p(x, y, paper, 0.96);
      p(x - 1, y + sin(9 * u), brass);
      p(x + 1, y + sin(9 * u), brass);
    }
    if (u > 4.48) star(32, 8, gilt, smooth(u, 4.48, 5), 1);
  }
  function openPage(u) {
    const e = smooth(u, 0, 1.89);
    const push = smooth(u, 1.68, 5.17);
    const r = 6 + push ** 3 * 23;
    const x = round(31.5 - 16 * push);
    const scissors = 1 - smooth(u, 4.02, 5.49);
    channel(110 - 91 * push, 1, 22, 0, smooth(u, 2.4, 5));
    if (u > 4.1) {
      const k = smooth(u, 4.1, 5.71);
      ellipse(16, 7.5, 13, 7.7, brass, 0.72 * k);
      for (let a = 0; a < 8; a++)
        p(16 + 12.4 * cos((a * PI) / 4), 7.5 + 7.3 * sin((a * PI) / 4), gilt, 0.66 * k);
    }
    ellipse(x, 7.5, r * 1.24, r * 0.96, brass, 0.85 * scissors);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2 + u * 1.97;
      line(
        x,
        7.5,
        x + cos(a) * r * 0.88,
        7.5 + sin(a) * r * 0.71,
        i === 0 ? ice : i === 2 ? paper : brass,
        scissors * 0.9
      );
      p(x + cos(a) * r * 1.24, 7.5 + sin(a) * r * 0.96, gilt, scissors);
    }
    star(x, 7.5, paper, scissors, 1);
    if (e < 1) {
      const inner = img.slice();
      img.fill(0);
      castle(1);
      const outer = img.slice();
      img.set(inner);
      for (let s of [-1, 1]) {
        let gap = round(e * 33);
        for (let i = 0; i < 32 - gap; i++) {
          let a = round(31.5 + s * (i + 0.5)),
            b = a + s * gap;
          for (let y = 0; y < 16; y++) p(b, y, i === 0 ? paper : i === 1 ? brass : outer[y * 64 + a]);
        }
      }
    }
    if (u > 5.25) star(16, 7, paper, 0.93 * smooth(u, 5.25, 6), 1);
  }
  function opening(u, k, d) {
    if (k === 0) parchment(u);
    else if (k <= 4) spellPair(score.spells[k - 1], u, d, 3, k > 2);
    else if (k === 5) castleTitle(u);
    else openPage(u);
  }
  // Architectural plans have only two line weights. The lit prints carry the action.
  function rooms(u, id) {
    if (id === 7) {
      const q = smooth(u, 1.25, 4.51),
        x = 13 + 17 * q - 4 * smooth(u, 7.9, 9.92),
        y = 7.5;
      const k = 1 - smooth(u, 9.32, 10);
      channel(24 + 20 * sqrt(max(0, u)), 1, 20, 0, 0.54);
      for (let i = 0; i < 3; i++) line(x + 13 + i * 6, 1, x + 13 + i * 6, 2, edge, 0.85);
      ellipse(x, y, 13, 7.7, brass, 0.66);
      ellipse(x, y, 11.5, 6.6, low, 0.77);
      for (let j = 0; j < 8; j++) {
        const a = (j * PI) / 4;
        p(x + 12.44 * cos(a), y + 7.3 * sin(a), gilt, 0.73);
      }
      for (let side of [-1, 1]) {
        const a = u * 1.28;
        p(x + side * 12.7 * cos(a), y + side * 7.3 * sin(a), paper, 0.85);
      }
      star(x, y, gilt, cl(1 - u * 0.72), 1);
      trace("study", u, 3, (a, b) => [x + (a - 20) * 1.76, 7.5 + (b - 16) * 0.87, 0.91, 1.36], 2.75, k);
      tag(names[0][1], 24, 6, 3, u, 0.12, 1.91);
      if (u > 9.45) fade(1 - 0.74 * smooth(u, 9.45, 10));
    } else if (id === 8) {
      const X = 40 - 9 * smooth(u, 0.5, 3.5);
      const y = 19 - 13 * smooth(u, 0.41, 4.38);
      for (let sign of [1, -1]) {
        let j = X + 11 * sign;
        line(j, 0, j, 15, edge, 0.71);
        line(j + 2 * sign, 0, j + 2 * sign, 15, low, 0.63);
        for (let k = 0; k < 3; k++) {
          const Y = mod(k * 8 + 15 - y, 24);
          line(j, Y, j + 2 * sign, Y, brass, 0.7);
        }
        candle(j + 5 * sign, round(3 + u * 0.93), 0.78, 0);
      }
      trace("newt", u, 3, (a, b) => [X, 13.5 + (b - 26) + 7.5 * smooth(u, 1, 4), 1.03, 1.92], 3.58);
      tag(names[1][0], 46, 10, 3, u, 1.1, 3.04);
      if (u < 0.43) fade(0.3 + 0.7 * smooth(u, 0, 0.43));
      if (u > 4.95) fade(1 - 0.66 * smooth(u, 4.95, 5.5));
    } else if (id === 9) {
      const x = 56 + u * 7,
        cam = x + 7 - 4 * smooth(u, 0, 3) + 8 * smooth(u, 6.4, 8);
      const project = (z) => 32 + (z - cam) * 1.24;
      channel(cam, 1.24, x, 0, 0.86);
      for (let q of [63, 92, 120]) {
        const a = project(q);
        if (a >= -10 && a <= 76) {
          ellipse(a, 0, 6.2, 3, edge, 0.89);
          candle(a, 1, 0.84, 0);
          line(a - 6, 0, a - 6, 2, brass, 0.76);
          line(a + 6, 0, a + 6, 2, brass, 0.76);
        }
      }
      trace("filch", u, 0, (x, y) => [project(x), 8.8, 1.17, 1.8], 3.77);
      tag(names[2][0].split(" ")[1], 36, 3, 3, u, 0.54, 2.56);
      if (u < 0.54) fade(0.36 + 0.64 * smooth(u, 0, 0.54));
    } else {
      const cam = zoom(123, 171, u / 1.73) + 12 * smooth(u, 5.52, 9.3),
        X = 32 + (183 - cam) * 1.36;
      channel(cam, 1.36, 183);
      if (u < 1.24) trace("filch", 8 + u, 0, (x, y) => [32 + (x - cam) * 1.36, 8.8, 1.14, 1.66], 3.77);
      if (X < 83) {
        const light = smooth(u, 0.84, 2.05);
        ellipse(X, 7.5, 13, 7.6, mist, 0.9 * light);
        for (let side of [-1, 1]) {
          p(X + side * 13, 7, ice, 0.63 * light);
          p(X + side * 9, 2, stone, 0.75 * light);
          p(X + side * 9, 13, stone, 0.75 * light);
        }
        const q = 1 - smooth(u, 8.7, 9.38);
        trace("found", u, 1, (a, b) => [X + (a - 183) * 1.7, 7.5 + (b - 16) * 0.99, 1.01, 1.43], 2.66, q);
        tag(names[3][0], 9, 6, 1, u, 1.36, 3.24);
        tag(names[3][1], 2, 6, 1, u, 3.26, 5.32);
      }
      if (u > 8.79) fade(1 - 0.82 * smooth(u, 8.79, 9.5));
    }
  }
  function closing(u, id) {
    if (id === 14) {
      const r = smooth(u, 0, 2.65);
      if (u < 2.62) {
        const x = 46 - 14 * r;
        for (let s of [1, -1]) {
          const j = 31.5 + s * (29 * (1 - r) + 1);
          chain([j, 14 - r * 6, j, 1 + r * 6, 32, 1 + r * 6], brass, 0.71);
          line(j, 14 - r * 6, 31.5, 14 - r * 6, brass, 0.65);
        }
        star(x, 8, paper, 1 - u / 3, 2);
        for (let k = 0; k < 7; k++) {
          let a = k * 2.39 + u,
            d = (1 - r) * (7 + noise(k) * 19);
          p(32 + cos(a) * d, 8 + sin(a) * d * 0.42, gilt, 0.75);
        }
      } else spellPair(["MISCHIEF", "MANAGED."], u - 2.62, 3.78, 3);
    } else {
      const k = 1 - smooth(u, 1.45, 2.14);
      halo(32, 8, 22 * k + 1, 8 * k + 1, stone, 0.23 * k);
      for (let side of [-1, 1]) {
        const x = 32 + side * (18 * k);
        p(x, 8, ice, k * 0.84);
        p(x + side * 2, 8, stone, k * 0.78);
      }
      write("NOX.", "c", 6, 1, k, cl((u + 0.1) / 0.41));
      if (u > 1.92) star(32, 8, ice, pulse(u, 1.92, 0.49), 1);
    }
  }
  // The coda keeps the map's 64 x 16 floor and character colours.
  const violet = 0xcdb1ff,
    deep = 0x322848,
    arc = 0x754e36;

  const glint = (x, y, r, c, k) => {
    halo(x, y, r * 3, r * 2, c, k * 0.25);
    star(x, y, c, k, r);
    p(x, y, 0xffffff, k);
  };
  function mirror(u) {
    // A gliding reflection, keyed to the wrist rather than a second person.
    if (u < 0.47) {
      gothicHall(1.12 + u, 3, true);
      return;
    }
    const turn = smooth(u, 0.42, 1.06),
      shy = smooth(u, 1.32, 1.58),
      drop = smooth(u, 3.12, 4.37);
    const rx = round(61 - 32 * turn + 6 * shy - 3 * smooth(u, 1.64, 2.66) + 25 * drop);
    const cx = rx - 1,
      cy = 7 + round(1.2 * shy + 0.22 * sin(u * 5));
    const back = smooth(u, 2.07, 3.2);
    const wand = round(26 + 19 * turn - 5 * shy + 4 * back - 26 * drop);
    const h = round(9 - 4 * turn + 4 * shy + drop * 3 + sin(u * 9) * 0.4);
    const flick = pulse(u, 1.19, 0.6);
    for (let d of [-1, 1]) {
      let post = rx + 23 * d;
      line(post, 0, post, 15, 0x59445e, 0.64);
      line(post + d * 2, 0, post + d * 2, 15, deep, 0.96);
      for (let i of [2, 12]) line(post - d, i, post + 4 * d, i, 0x654852, 0.69);
      candle(post - 2 * d, 7, 0.66, 0);
      chain([rx + 13 * d, 15, rx + 13 * d, 5, rx + 10 * d, 2, rx + 6 * d, 0, rx, -1], brass, 0.82);
      chain([rx + 11 * d, 15, rx + 11 * d, 5, rx + 7 * d, 1], stone, 0.76);
      line(rx + d * 15, 4, rx + d * 15, 14, edge, 0.75);
      line(rx + d * 10, 15, rx + d * 16, 15, gilt, 0.53);
      line(rx + d * 5, 1, rx + d * 9, 5, stone, 0.52);
    }
    halo(cx, 8, 13, 10, stone, 0.2 + 0.18 * flick);
    // The tiny fringe and glasses link this reflection to the later extreme close-up.
    const portrait = cl((turn - 0.33) * 2.2);
    const shine = round(14 * (u - 1.35));
    const blink = 1 - pulse(u, 1.44, 0.36) - pulse(u, 2.56, 0.3);
    for (let d of [-1, 1]) {
      const x = cx + d * 3;
      line(cx + d * 2, cy + 4, cx + d * 7, cy + 7, 0x4b5264, portrait);
      line(cx + d * 2, cy + 4, cx + d * 2, cy + 5, 0xb47942, 0.75 * portrait);
      line(x - 2, cy - 3, x + 1, cy - 3, 0x756451, 0.79 * portrait);
      chain(
        [
          x - 1,
          cy - 2,
          x + 1,
          cy - 2,
          x + 2,
          cy - 1,
          x + 2,
          cy + 1,
          x + 1,
          cy + 2,
          x - 1,
          cy + 2,
          x - 2,
          cy + 1,
          x - 2,
          cy - 1,
          x - 1,
          cy - 2,
        ],
        0xd5b46f,
        portrait * (0.65 + 0.26 * flick)
      );
      p(x + 1, cy - 1, ice, 0.86 * portrait);
      p(x, cy, 0x94f6da, portrait * blink);
      if (u > 1.33 && u < 2.33) p(x + 1, cy, pearl, portrait * blink * 0.74);
    }
    p(cx, cy - 1, gilt, portrait);
    line(cx - 1, cy + 3, cx, cy + 3, paper, (0.48 + 0.44 * flick) * portrait);
    chain(
      [
        cx - 5,
        cy - 4,
        cx - 4,
        cy - 5,
        cx - 2,
        cy - 5,
        cx - 1,
        cy - 4,
        cx,
        cy - 6,
        cx + 2,
        cy - 6,
        cx + 3,
        cy - 5,
        cx + 5,
        cy - 5,
        cx + 6,
        cy - 3,
      ],
      0x61778a,
      portrait * 0.9
    );
    for (let i = -4; i <= 5; i++)
      if (abs(shine - i * 0.58) < 10) p(rx + shine - i * 0.58, cy + i, pearl, 0.29 * portrait);
    const refl = 2 * rx - wand;
    if (abs(refl - rx) < 10 && u > 1.08) {
      line(refl, h, refl - 6, 14, bronze, 0.76);
      star(refl, h, ice, 0.68, 1);
    }
    line(wand, h, wand + 13, 17, brass, 1);
    glint(wand, h, 2, ice, 0.94);
    if (flick > 0.2) halo(wand, h, 11, 9, ice, flick * 0.22);
    fade((0.7 + 0.3 * turn) * (1 - 0.89 * drop));
  }
  function approach(u) {
    // The camera swings parallel to the path. Harry hears the last two steps behind him.
    const loc = analyze("snape", u);
    const left = round(-19 + 34 * smooth(u, 0.1, 6.72) + 3 * smooth(u, 7.14, 9.65));
    const X = (y) => left + 66 + (y - 48) * 1.6;
    const target = X(loc.loc[1]);
    const tension = smooth(u, 5.46, 8.7);
    const shadow = 0x422f59;
    for (let s of [-1, 1]) {
      for (let k = 0; k < 68; k++) {
        const a = mod(k - left, 19);
        const y = s < 0 ? (a < 3 ? 0 : 1) : a < 3 ? 15 : 14;
        if (a !== 9 && a !== 15) p(k, y, k < left + 9 ? edge : shadow, 0.9);
        if (a === 11) {
          p(k, y - s, edge, 0.67);
          p(k + 1, y - s, edge, 0.48);
        }
      }
      for (let i = -1; i <= 4; i++) {
        const r = left + i * 19 - 7;
        const Y = s > 0 ? 15 : 0;
        line(r - 1, Y - s * 2, r + 1, Y - s * 2, 0x715381, 0.85);
        line(r, Y, r, Y - s * 2, 0x77558b, 0.9);
        const dimmed = 1 - 0.87 * smooth(r - target, -5, -0.99);
        p(r + 6, Y - s, paper, 0.76 * dimmed);
        p(r + 5, Y - s, brass, dimmed);
        halo(r + 6, Y - s, 4, 4, gilt, 0.12 * dimmed);
      }
    }
    const trail = footsteps.snape,
      j = trail.findLastIndex((a) => a.t <= u + 0.001);
    for (let i = max(j - 3, 0); i <= j; i++) {
      const m = trail[i],
        age = u - m.t;
      const q = i === j ? 1 : cl(1 - age / 4.6) ** 1.7;
      const x = X(m.y),
        y = 7.5 - 2 * m.side;
      halo(x, y, 9, 6, violet, 0.1 * q);
      boot(x, y, PI, 2, q, m.side, 1.38, smooth(age, 0, 0.1));
      if (i === j && age < 0.5)
        for (let d of [-1, 1]) p(x + 3 * d, y - m.side * 2 - 1, violet, 0.54 * pulse(age, 0, 0.5));
    }
    tag("SNAPE", 4, 5, 2, u, 1.03, 3.12);
    if (left > -4) {
      halo(left, 8, 11, 6, gilt, 0.08 + 0.11 * pulse(u, 7.1, 0.67) + 0.05 * pulse(u, 7.75, 0.48));
      for (let d of [-1, 1]) {
        const b = u - (d === 1 ? 0.16 : 0),
          flinch = smooth(b, 7.74, 8.12);
        const angle = PI * (1 - smooth(b, 5.93, 6.66));
        const xx = left - 4 * flinch - d * 0.56;
        boot(xx - 2 * d * sin(angle), 7.5 + 2 * d * cos(angle), angle, 0, 0.95, d, 1.31);
      }
      if (u > 6.4) halo(left + 7, 8, 7, 3, paper, 0.06 * tension);
    }
    const twitch = 1 - smooth(u, 9.52, 10);
    fade((0.25 + 0.75 * smooth(u, 0, 0.42)) * (0.24 + 0.76 * twitch));
  }
  // A stage in ink. Both silhouettes occupy less than a quarter of the panel.
  // Motion is articulated at shoulders, ankles, neck, wrist and wand.
  function corridorWall(dx, k, key, w) {
    for (let col of [-5, 13, 32, 51, 69]) {
      const x = round(col + dx);
      for (let s of [-1, 1]) {
        chain([x, 1, x + s * 4, 3, x + s * 7, 6, x + s * 8, 9, x + s * 8, 14], 0x483857, 0.75 * k);
        chain([x, 0, x + s * 5, 2, x + s * 8, 5, x + s * 9, 8, x + s * 9, 14], 0x272237, 0.89 * k);
        line(x + s * 7, 9, x + s * 9, 9, 0x674865, 0.52 * k);
      }
      if (col !== 32) {
        chain([x - 2, 10, x - 2, 6, x, 4, x + 2, 6, x + 2, 10, x - 2, 10], 0x524569, 0.66 * k);
        line(x, 5, x, 10, 0x353558, 0.89 * k);
        p(x + 1, 7, stone, 0.53 * k);
      }
    }
    for (let i of [-1, 1]) {
      const c = round(31.5 + dx * 1.35 + 26 * i);
      rect(c - 1, 0, 3, 15, 0x140f1e, k);
      line(c - i, 1, c - i, 13, 0x685279, 0.71 * k);
      for (let y of [2, 3, 13, 14]) line(c - 2, y, c + 2, y, 0x584263, 0.76 * k);
      line(c, 9, c - i * 3, 7, brass, 0.62 * k);
      candle(c - i * 3, 6, 0.89 * k);
    }
    line(0, 14, 63, 14, 0x725473, 0.61 * k);
    for (let i = 0; i < 64; i++) {
      let d = abs(key - i);
      if (mod(i, 6) !== 0) p(i, 15, 0x312c4b, 0.53 * k);
      p(i, 14, 0xb6b4fb, k * cl(1 - d / 12) ** 1.3 * w * 0.61);
      if (d < 12) p(i, 15, 0xb8a7ef, w * k * cl(1 - d / 9) ** 2 * 0.43);
    }
  }
  function student(x, y, fear, paperRise, lightLevel, grip, step, holding = true) {
    // x anchors the soles. The head moves first when the light hits.
    const cx = round(x),
      base = 14 - round(y),
      braced = smooth(fear, 0, 1);
    const hx = round(x - 2.55 * braced - 0.59 * step),
      hy = base - 7 - round(step * 0.62) + round(fear * 0.62);
    const body = round((cx + hx) / 2);
    const palette = {
      d: 0x110f19,
      t: 0x361b1a,
      b: 0x713222,
      m: 0xc1612a,
      o: 0xff9f4b,
      p: 0xffd78c,
      l: 0xfff3bd,
      g: 0xe4b45f,
      h: 0x885036,
      c: 0x759e9c,
      w: 0xfcf7ec,
      i: 0x84cbca,
      s: 0x57506f,
      e: 0x251e30,
      r: 0xd94428,
    };
    const px = (i, j, col, q = 1) => p(hx + i, hy + j, palette[col] || 0, lightLevel * q);
    const paint = (l, t, rows) =>
      rows.forEach((row, j) =>
        [...row].forEach((c, i) => {
          if (c !== ".") px(i + l, j + t, c);
        })
      );
    // Boots, the front one searching for the ground.
    for (let d of [-1, 1]) {
      const tx = round(cx + d * (1 + braced) + d * step);
      const ty = base - (d > 0 && step > 0.21 ? 1 : 0);
      line(cx + d, base - 3, tx, ty - 1, 0x201b2c, lightLevel);
      p(tx, ty, 0x73432b, lightLevel);
      p(tx + 1, ty, 0xc1854e, lightLevel);
    }
    for (let j = 0; j < 5; j++) {
      const Y = base - 6 + j;
      const center = round(lerp(hx, cx, j / 4));
      const r = 1 + floor(0.4 * j);
      line(center - r - 1, Y, center + r, Y, 0x1c1727, lightLevel);
      p(center - r - 1, Y, 0x654346, lightLevel);
      p(center + r, Y, 0x837687, lightLevel);
    }
    // The dark fringe, warm rim, single round side lens and glint on the eye.
    paint(-4, -5, [
      "..h..b...",
      ".htttth..",
      "htdddtmo.",
      ".bdttmggg",
      "htmbogdig",
      ".bhoomggg",
      "..bhoppl.",
    ]);
    px(5, 0, "o");
    px(4, 0, "g");
    px(3, -1, fear > 0.65 ? "w" : "i");
    px(1, -1, "g");
    px(2, -1, "d");
    px(3, -2, "l");
    if (fear > 0.38) {
      px(1, 1, "p");
      px(2, 1, "d");
      px(3, 1, "d");
      px(4, 1, "m");
    }
    // Scarf follows the shoulder, with a lag at the free end.
    for (let i = 0; i < 6; i++) {
      let yy = 2 + round(i * 0.33 - fear * (i * 0.41) + 0.34 * sin(T * 4 - i));
      px(-i - 1, yy, i % 3 === 1 ? "o" : "r", 0.89);
    }
    line(hx - 2, hy + 2, hx + 2, hy + 2, 0xd5371b, lightLevel);
    for (let a of [-1, 2]) px(a, 2, "g");
    const fist = round(body + 3 + 0.88 * step),
      fy = base - 3 - round(grip);
    line(body, hy + 3, fist - 1, fy, 0x735368, lightLevel);
    p(fist, fy, paper, lightLevel);
    if (!holding) return [fist, fy];
    const mapY = max(hy + 3, fy - round(paperRise));
    // The folded parchment is kept against his robe.
    line(fist - 1, mapY, fist + 1, mapY, 0xffd692, lightLevel * 0.79);
    line(fist + 1, mapY + 1, fist + 1, mapY + 2, brass, lightLevel * 0.96);
    p(fist, mapY + 1, gilt, lightLevel * 0.81);
    p(fist - 1, mapY + 1, brass, lightLevel * 0.73);
  }
  function professor(cx, lean, breath, settle, illum) {
    const x = round(cx),
      a = x - round(lean * 1.5),
      y = round(breath - 0.4 * lean);
    const cloth = 0x141321,
      outer = 0x654785;
    // Robe and a slightly moving hem.
    for (let row = 6; row <= 14; row++) {
      const f = (row - 6) / 8;
      const left = x - 2 - round(f * 1.9 + lean),
        right = x + 3 + round(f * (4 + sin(T * 2) * 0.57 + settle * 1.48));
      line(left, row, right, row, cloth, illum);
      p(left, row, 0x9866b4, illum * 0.96);
      p(right, row, outer, illum);
      p(right - ceil(f * 3), row, 0x46305e, illum * 0.91);
      p(x + 1, row, 0x26203a, illum);
      if (row === 14) line(left + 1, 14, right - 1, 14, 0x352244, illum);
    }
    // Long hair, angular brow, sharp profile.
    const colors = {
      a: 0x664189,
      b: 0x3b264e,
      k: 0x100e1d,
      v: 0xb18adb,
      i: 0xe7e1fd,
      c: 0x8a7ba3,
      m: 0x595075,
      r: 0x31234b,
      p: 0xffe2a5,
      w: 0xfffbff,
    };
    const face = [
      "....aaaaa..",
      "..vaakkkka.",
      "..cikkkkkba",
      "..wmckkkkba",
      ".ickicbkkba",
      "iwiccmbkkkb",
      "..cimrbkkka",
      "..cmmabkbkb",
      "....ivbk.ab",
      "....vmba..a",
    ];
    face.forEach((row, j) =>
      [...row].forEach((c, i) => {
        if (c !== ".") p(a + i - 6, j + y, colors[c], illum);
      })
    );
    p(a - 3, 4 + y, lean > 0.52 ? 0xcdb9fa : 0xe2d2f7, illum);
    // Cloak, forearm, hand, cuff. Position is inherited by the wand.
    const handX = round(a - 10 - lean * 2 + settle * 2),
      handY = round(8.6 - 0.85 * lean + 1.95 * settle + 0.13 * sin(T * 3));
    for (let i = -1; i <= 2; i++)
      line(a - 1, 9 + i, handX + 2, handY + i, i === -1 ? 0x826598 : i === 2 ? 0x492b62 : 0x251932, illum);
    line(handX + 1, handY - 1, handX + 1, handY + 1, violet, 0.83 * illum);
    line(handX - 1, handY, handX, handY, 0xf6d2bf, illum);
    p(handX, handY - 1, 0xad8aa9, illum);
    return [handX, handY];
  }
  function encounter(u) {
    // Hold the darkness left by Nox. An isolated point appears before it lights the two actors.
    let v = u - 0.47;
    if (v < -0.1) return;
    const start = smooth(v, -0.1, 0.16),
      strike = pulse(v, -0.09, 0.64),
      flinch = smooth(v, 0.05, 0.54);
    const recoil = flinch * (1 - 0.35 * smooth(v, 1.8, 3.53) - 0.61 * smooth(v, 8.17, 12.8));
    const release = smooth(u, 12.26, 14.13);
    const back1 = smooth(v, 0.11, 0.59),
      back2 = smooth(v, 0.53, 1.05);
    const jump = 1.24 * pulse(v, 0.07, 0.53) + 0.68 * pulse(v, 0.54, 0.49);
    const anticipation = smooth(v, 1.52, 3.8),
      bend =
        smooth(v, 0.1, 0.7) - 0.43 * smooth(v, 2.1, 3.1) + 0.24 * smooth(v, 8.17, 9.62) - 0.75 * release;
    const hit = pulse(v, -0.07, 0.41);
    const sway = round(-hit + 2 * smooth(v, 0.45, 1.42) - 1.85 * smooth(v, 8, 12));
    const hero = 24 + sway - 4 * back1 - 3 * back2 + 2 * smooth(u, 10.84, 12.13);
    const master = 47 + sway - 2 * anticipation - 1 * smooth(v, 8, 9.61);
    const chest =
      pulse(v, 0.87, 1.03) +
      pulse(v, 1.9, 0.92) +
      pulse(v, 8, 1.54) +
      pulse(v, 10, 1.39) +
      pulse(v, 12.32, 2.43);
    const glow = (0.82 + 0.16 * cos(v * 5) ** 2) * start;
    const key = round(master - 17 - 2.8 * bend + release * 3.1);
    const aim = round(5 + release * 7 + cos(2.2 * v) * 0.39);
    const level = cl(start * 0.86 + strike * 0.12 + 0.12);
    const prism = mix(violet, pearl, 0.66);
    corridorWall(sway, cl(0.06 + start * 0.52 + strike * 0.42), key, glow * 0.94);
    halo(key, aim, 20 + 8 * strike, 12, prism, glow * (0.13 + 0.11 * strike));
    student(
      hero,
      jump,
      recoil,
      0.35 + recoil,
      level,
      1.1 * chest + 0.1,
      jump + 0.14 * chest + pulse(v, 10.37, 1.27) * 0.6
    );
    const [ax, ay] = professor(
      master,
      bend,
      0.06 * chest,
      release,
      cl((0.83 + 0.14 * strike) * start + 0.14)
    );
    line(ax - 1, ay, key, aim, 0x9e7c83, level);
    line(ax - 2, ay - 1, key + 1, aim - 1, 0xc8b5e1, 0.67 * level);
    const tip = cl(start * (0.93 + 0.07 * sin(12 * u))) * (1 - 0.37 * release);
    glint(key, aim, 2 + round(2 * strike), prism, tip);
    if (strike > 0.025) {
      for (let d of [-1, 1]) {
        for (let j = 3; j < 13; j++) p(key + j * d, aim, pearl, strike * 0.58 * (1 - j / 13));
        for (let j = 1; j <= 4; j++) p(key + d * j, aim - d * j, lilac, strike * (1 - j / 5));
      }
    }
    const paperSpot = round(hero + 3);
    if (u >= 13.1) halo(paperSpot, 10, 6, 5, paper, 0.19 * pulse(u, 13.1, 2.96));
  }
  // Close-up on round gold rims. The lit wand casts the same moving reflection in each lens.
  function lenses(u) {
    const open = smooth(u, 0.13, 0.64);
    const shock = pulse(u, 0.12, 1.44),
      close = pulse(u, 1.78, 0.41) + pulse(u, 3.79, 0.38);
    const sweep = smooth(u, 0.08, 1.1);
    const breath = sin(u * 4.2) * 0.24;
    const cx = round(31 - 5 * sweep + 1.7 * smooth(u, 2.02, 3.07) - 0.9 * smooth(u, 4.12, 5.17));
    const cy = round(8 + breath + 0.71 * shock);
    const gaze = round(
      -0.5 + 2.65 * smooth(u, 0.34, 0.57) - 2 * smooth(u, 2.24, 2.46) + 1.75 * smooth(u, 2.69, 2.91)
    );
    const warmth = 0.68 + 0.15 * open + 0.04 * sin(u * 3);
    const wide = round((1 + open + shock * 1.02) * (1 - close));
    const sx = cx + 23.5 + 1.34 * sin(u * 2.84),
      sy = round(cy - 3 + cos(u * 2.8) * 0.52);
    const flare = pulse(u, 0.23, 0.68);
    const iris = 0x55dcae;
    // Hair and cheek contours stay in shadow. Only the lens rims, sclerae and gleam carry the light.
    halo(cx + 5, 9, 27, 14, 0x9f5233, 0.31 * warmth);
    for (let d of [-1, 1]) {
      const x = cx + d * 8,
        y = cy;
      const k = d > 0 ? 1 : 0.76;
      chain([x + d * 7, y - 1, x + d * 12, y - 2, x + d * 16, y - 5], brass, 0.82 * k);
      chain([x + d * 8, y, x + d * 14, y - 2], 0x926647, 0.54 * k);
      for (let row = -6; row <= 6; row++) {
        let l = round(sqrt(6.38 ** 2 - row * row));
        line(x - l, y + row, x + l, y + row, 0x0e1221, 0.96);
      }
      const circle = [
        [-2, -6],
        [2, -6],
        [5, -4],
        [6, -2],
        [6, 2],
        [4, 5],
        [2, 6],
        [-2, 6],
        [-4, 5],
        [-6, 2],
        [-6, -2],
        [-5, -4],
        [-2, -6],
      ];
      chain(
        circle.flatMap(([a, b]) => [x + a, y + b]),
        d === 1 ? 0xe6ac59 : 0xb67c39,
        1
      );
      chain([x - 3, y - 5, x - 2, y - 6, x + 2, y - 6, x + 4, y - 5], paper, 0.86 * k);
      line(x + 6, y - 2, x + 6, y + 1, 0xffdd91, 0.8);
      p(x - 5, y + 3, 0xbb8152, 0.76);
      p(x - 3, y + 5, paper, 0.69);
      // Upper lids lift first. Pupils shift away and catch the light again.
      const gx = x + gaze + (d === 1 ? -1 : 0),
        gy = y - round(0.55 * shock) - round(0.57 * smooth(u, 3.8, 4.38));
      if (wide <= 0 || u < 0.2) {
        chain([x - 4, y, x - 1, y + 1, x + 1, y + 1, x + 4, y], 0xaf713b, 0.88);
      } else {
        for (let col = -4; col <= 4; col++) {
          let X = x + col;
          const m = round(wide * (1 - 0.044 * col * col));
          for (let row = -m; row <= m; row++) {
            const rad = hypot(X - gx, y + row - gy);
            let color = abs(row) === m ? 0x876c60 : 0xe7c59c;
            if (rad < 2.63) color = rad < 1.48 - 0.31 * shock ? 0x07101c : iris;
            if (abs(col) === 4) color = 0x785943;
            p(X, y + row, color, k * 0.89 + 0.07);
          }
          p(X, y - m - 1, 0x745341, 0.85);
        }
        p(gx + 1, gy - 1, pearl);
        p(gx, gy, 0x07101c);
        if (wide >= 2) p(gx - 1, gy + 1, 0x37a582, 0.76);
      }
      const brow = round(2 * open + shock);
      chain(
        [x - 4 * d, y - 3 - brow, x - d, y - 4 - brow, x + d * 3, y - 3 - brow, x + d * 4, y - 2 - brow],
        0x98683a,
        0.81
      );
      const shimmer = round(3.9 - 6 * smooth(u, 0.18, 0.94) + 6 * smooth(u, 1.09, 1.83));
      for (let r = -4; r <= 3; r++) {
        const col = round(shimmer - 0.45 * r);
        if (col * col + r * r > 26) continue;
        p(x + col, y + r, pearl, 0.065 + 0.32 * flare);
      }
      p(x + 4, y - 2, pearl, k * 0.82);
      p(x + 3, y - 3, ice, k * 0.64);
      p(x + 4, y - 1, lilac, 0.62 * k);
      if (u < 1.2) star(x + 4, y - 2, ice, flare * 0.95, 2);
    }
    chain([cx - 2, cy - 1, cx - 1, cy - 2, cx + 1, cy - 2, cx + 2, cy - 1], 0xffce7c);
    chain([cx + 1, cy + 1, cx + 1, cy + 3, cx + 2, cy + 5, cx - 1, cy + 5], 0xb16a46, 0.71);
    line(cx - 1, cy + 4, cx + 1, cy + 4, 0xf1a969, 0.71);
    for (let [j, l] of [
      [-21, 5],
      [-17, 4],
      [-14, 2],
      [-4, 2],
      [3, 1],
      [16, 4],
      [18, 5],
    ]) {
      line(cx + j, 0, cx + j - 2, l, 0x67422f, 0.85);
      line(cx + j + 1, 0, cx + j - 1, l - 1, 0x37232a, 0.94);
    }
    line(sx, sy, sx + 12, 16, 0x9078a6, 0.86);
    line(sx + 1, sy, sx + 13, 16, 0x544665, 0.91);
    glint(sx, sy, 2 + round(flare * 2), 0xc7bfff, 0.91);
    halo(sx, sy, 14, 11, 0xbbb1fa, 0.14 + 0.19 * flare);
    if (u < 0.22) fade(0.68 + 0.32 * smooth(u, 0, 0.22));
  }
  // Thin silhouettes and one moving key light keep the faces readable on a 16-row display.
  const mint = 0x65e5ba,
    tide = 0x28695f,
    moon = 0xbfe2ff,
    nightBlue = 0x414369;
  function halfMoon(x, y, r, k) {
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++)
        if (hypot(i, j) <= r && hypot(i - 2, j + 1) > r * 0.91) p(x + i, y + j, moon, k);
  }
  function night(u) {
    // The ink slips off the page, leaving the moon lit at the dormitory window.
    const close = smooth(u, 0, 0.76),
      sit = smooth(u, 1.51, 2.6),
      lit = smooth(u, 2.34, 3.41);
    if (u < 0.8) {
      rooms(7.94, 9);
      const a = round(32 * close);
      for (let x = 0; x < a; x++) {
        line(x, 0, x, 15, 0);
        line(63 - x, 0, 63 - x, 15, 0);
      }
      for (let d of [-1, 1]) line(31.5 + (32 - a) * d, 1, 31.5 + (32 - a) * d, 14, brass, 0.89);
      return;
    }
    for (let d of [-1, 1]) {
      chain([47, 0, 47 + d * 7, 4, 47 + d * 7, 12, 47, 12], 0x625579, 0.82);
      line(47 + d * 4, 3, 47 + d * 4, 12, nightBlue, 0.66);
    }
    line(39, 8, 55, 8, nightBlue, 0.65);
    halfMoon(47, 5, 3, 0.96);
    for (let i = 0; i < 5; i++) firefly(57 + ((i * 3) % 7), 2 + mod(i * 5, 9), i, lilac, 0.8);
    for (let x of [5, 35]) {
      line(x, 4, x, 15, edge);
      star(x, 4, brass, 0.93, 1);
    }
    line(6, 14, 36, 14, brass, 0.84);
    line(10, 11, 33, 11, 0x70516d);
    const h = round(11 - 3 * sit),
      cy = round(9 - 4 * sit);
    halo(h, cy, 8, 7, gilt, 0.08 + 0.18 * lit);
    for (let d of [-1, 1]) {
      const a = h + 2 * d;
      ellipse(a, cy, 1.53, 1.47, gilt, 0.96);
      p(a, cy, mint, 0.5 + 0.5 * lit);
      p(a - 1, cy - 1, paper, 0.85);
      line(a - d, cy - 3, a + d, cy - 3, brass, 0.86);
    }
    p(h, cy, brass);
    line(h, cy + 2, h - 1, 11, 0x934732);
    const quilt = round(11 - 1.9 * sit);
    chain([12, 12, 16, quilt, 25, 11, 30, 10, 34, 12], 0x8a3841);
    for (let i = 0; i < 5; i++) p(14 + i * 4, 12, 0xc88a52, 0.6);
    chain([h + 4, cy + 3, 22, 9, 27, 6, 27, 11, 22, 13, h + 4, cy + 5, h + 4, cy + 3], gilt, lit);
    halo(22, 9, 11, 6, gilt, lit * 0.27);
    p(22, 9, paper, lit);
    if (u >= 3.32) {
      const r = smooth(u, 3.32, 4);
      star(22, 9, paper, 1 - r, 2);
      fade(1 - 0.91 * r);
    } else fade(0.56 + 0.44 * smooth(u, 0.8, 1.25));
  }
  // Gilded oil portraits with independent lids, moving lips, a hand and a swinging frame.
  function portrait(x, u, id, wake, hush, lightLevel) {
    const lit = cl(lightLevel);
    const skin = id === 1 ? 0xffd59d : 0xe59965,
      mid = id === 1 ? 0xaa7454 : 0x9c5945;
    const lineVal = 0.45 + 0.45 * lit;
    const s = round(wake * sin(u * 10) * cl(1 - abs(u - 1.41) * 1.75));
    x = round(x);
    const bars = (y) => x + round((s * (y - 1)) / 14);
    for (let d of [-1, 1]) {
      line(x + d * 9, 2, x + s + d * 9, 13, brass, lineVal);
      line(x + d * 8, 3, x + s + d * 8, 12, edge, 0.9 * lineVal);
      for (let i of [1, 14]) {
        let a = bars(i);
        line(a, i, a + d * 8, i, brass, lineVal);
        p(a + d * 8, i, gilt, lineVal);
        p(a + d * 9, i + (i === 1 ? 1 : -1), gilt, lineVal);
      }
    }
    const X = bars(8),
      Y = 8 - round(wake);
    halo(X, 7, 9, 7, 0x9a5733, 0.16 + 0.18 * lit);
    const q = 0.58 + 0.42 * lit,
      shift = round(wake * cl(sin(u * 2.1 + id) * 1.9, -1, 1));
    for (let d of [-1, 1]) {
      chain(
        [X, Y - 4, X + 3 * d, Y - 4, X + 5 * d, Y - 2, X + 5 * d, Y + 1, X + 3 * d, Y + 4, X, Y + 5],
        mid,
        q
      );
      if (id === 1) {
        chain(
          [X + d, Y - 4, X + 4 * d, Y - 4, X + 6 * d, Y - 2, X + 6 * d, Y + 2, X + 5 * d, Y + 4],
          0xb8ad97,
          q
        );
        p(X + 4 * d, Y - 3, pearl, q);
        p(X + 6 * d, Y, 0xd7c5a2, q);
      } else {
        chain(
          [X, Y - 5, X + 4 * d, Y - 4, X + 6 * d, Y - 1, X + 5 * d, Y + 4],
          id === 2 ? 0x975777 : 0x8c512e,
          q
        );
        p(X + 5 * d, Y + 2, gilt, q);
      }
      const a = X + d * 2;
      line(a - 1, Y - 1, a + 1, Y - 1, skin, q * 0.9);
      if (wake > 0.36 && !(u > 2.18 && u < 2.39)) {
        p(a + shift, Y - 1, 0x120c11);
        p(a + shift, Y, pearl, q);
        line(a - 1, Y - 3 + round(0.72 * wake), a + 1, Y - 3, 0xbb9876, q);
      }
      if (id === 1) chain([X + d, Y + 1, X + 3 * d, Y + 1, X + 4 * d, Y + 2], 0xfacb87, q);
      line(X + d * 3, Y + 4, X + d * 6, 13, id === 1 ? mint : 0xd15145, 0.55 * q);
    }
    p(X, Y, skin, q);
    const talking = wake > 0.42 && hush < 0.8;
    const gape = talking ? round(1 + cos(u * 11)) : 0;
    if (gape > 0) {
      line(X - 1, Y + 2, X + 1, Y + 2, 0x1b1221);
      line(X - 1, Y + 2 + gape, X + 1, Y + 2 + gape, 0xff8b6a, q);
      p(X - 2, Y + 2, mid, q);
      p(X + 2, Y + 2, mid, q);
    } else line(X - 1, Y + 2, X + 1, Y + 2, 0xe57c65, q);
    if (hush > 0.06) {
      let y = round(14 - hush * 6);
      line(X, y, X, 13, paper, q);
      p(X - 1, y + 1, mid, 0.91);
      line(X, 12, X + 2, 13, skin);
      p(X, 13, brass);
    }
  }
  function gallery(u, back) {
    // The light reaches one face at a time. On the way back the grumbling passes down the row.
    const v = back ? u + 1.12 : u;
    const pos = back
      ? round(49 + 8 * smooth(u, 0.1, 1.48))
      : round(54 - 38 * smooth(v, 0, 2.06) + 27 * smooth(v, 2.3, 3.84) - 7 * smooth(v, 4.06, 5.6));
    const drift = round((back ? -1 : 1) * (6 - 6 * smooth(u, 0, 1.22)));
    for (let i = 0; i < 3; i++) {
      const x = 10 + i * 22 + drift;
      const trigger = back ? i * 0.43 : [1.3, 0.78, 0.16][i];
      const move = u - trigger;
      const on = back ? gate(move, -0.42, 2.56, 0.5) : gate(move, 0, 3.69, 0.4);
      const hand = back ? gate(move, 0.32, 2.37, 0.43) : 0;
      const h = back ? 0.28 + 0.7 * on : cl(1.11 - abs(pos - x) / 21);
      portrait(x, move, i, on, hand, h);
      if (i === 1 && on > 0.6 && hand < 0.36) {
        for (let sign of [-1, 1]) {
          const a = x + sign * 10,
            yy = 8;
          p(a, yy, light);
          p(a + sign, yy - 1, paper);
          p(a + sign, yy + 1, paper);
          if (mod(move, 0.53) < 0.26) {
            p(a, yy + 3, gilt);
            p(a, yy - 3, gilt);
          }
        }
      }
      if (!back && on < 0.3 && i === 0 && u < 1.35) {
        const a = x + 5,
          b = round(9 - u * 3);
        chain([a, b, a + 2, b, a, b + 2, a + 2, b + 2], ice, 0.91);
      }
    }
    if (!back) {
      const yy = round(13 - 5 * pulse(u, 0.04, 3.84) + 3 * smooth(u, 4, 5.36));
      line(pos, yy, pos + 12, 18, brass, 0.95);
      glint(pos, yy, 2, ice, 0.91);
    }
    fade((0.38 + 0.62 * smooth(u, 0, 0.41)) * (1 - 0.73 * smooth(u, back ? 2.95 : 5.22, back ? 3.4 : 5.6)));
  }
  // The point of the wand, the page and the fold use the same coordinates between cuts.
  function cane(ax, ay, bx, by, k = 1) {
    line(ax - 1, ay, bx, by, 0xb59bc9, 0.92);
    line(ax - 1, ay - 1, bx, by, 0x635582, 0.76);
    star(bx, by, pearl, k, 1);
    halo(bx, by, 5, 4, violet, 0.16 * k);
  }
  function leaf(x, y, w, h, s, k = 1) {
    // Two separate leaves meeting at a crease.
    x = round(x);
    y = round(y);
    w = round(w);
    h = round(h);
    for (let sign of [-1, 1]) {
      let tip = x + w * sign;
      for (let j = 1; j <= w; j++) {
        let d = round(y - sin((j / w) * PI * 0.8) * s),
          i = x + j * sign;
        line(i, d - h, i, d + h, 0x311e13, k);
        p(i, d - h, brass, k);
        p(i, d + h, gilt, 0.85 * k);
        if (j === w) line(tip, d - h + 1, tip, d + h - 1, paper, k);
      }
      p(tip - sign, y - h - 1, paper, k);
    }
    line(x, y - h, x, y + h, 0xc7803b, k);
  }
  function scrollEdge(k, q = 1) {
    for (let d of [1, -1]) {
      let a = 31.5 + d * 29.5;

      line(a, 2, a, 13, brass, k * 0.84);
      for (let j of [1, 14]) {
        let v = j === 1 ? 1 : -1;
        chain(
          [
            a + 2 * d,
            j + v,
            a + d,
            j,
            a - 2 * d,
            j,
            a - 3 * d,
            j + v,
            a - 2 * d,
            j + 2 * v,
            a - d,
            j + 2 * v,
          ],
          gilt,
          0.94 * k
        );
        p(a + 2 * d, j + 2 * v, brass, k);
        line(a - 4 * d, j, 32, j, 0x73401c, k * 0.86);
        p(a - 4 * d, j, paper, k);
        if (q > 0) line(a - 5 * d, j + v, a - 9 * d, j + v, 0x865121, k * q * 0.78);
      }
      if (q > 0) for (let y = 3; y <= 12; y += 2) p(31.5 + 10 * d, y, 0x5b3218, k * 0.77 * q);
    }
  }
  function handOver(u) {
    const reach = smooth(u, 0.46, 1.68),
      lift = smooth(u, 1.65, 3.05);
    const unroll = smooth(u, 2.88, 5.23);
    const step = smooth(u, 0.65, 2.06),
      tilt = reach - 0.39 * lift + 0.25 * unroll;
    const x = 19 + 2 * smooth(u, 1.66, 2.93) - 3 * smooth(u, 3.35, 4.72);
    const c = 44 + 3 * unroll,
      tiltA = 1.0 - 0.7 * step + 0.22 * lift;
    const wandHead = 30 - 6 * reach + 2 * lift + 4 * unroll,
      wandY = 12 - 4 * reach - 3.5 * lift;
    corridorWall(0, 0.49, wandHead, 0.67);
    const palm = student(x, 0, 0.06 + 0.23 * reach, 0, 0.92, 1.5 * lift, 0.28 * pulse(u, 1.63, 1.3), false);
    const [ax, ay] = professor(c, tilt, 0, tiltA, 0.95);
    cane(ax, ay, wandHead, wandY, 0.45 + 0.55 * pulse(u, 0.77, 1.3));
    const turn = round(2 * pulse(u, 1.3, 1.3));
    const bx = round(22 + 8 * lift),
      by = round(11 - 2 * lift);
    // A pointing finger; a hesitant hand draws out a three-fold page.
    line(palm[0] - 1, palm[1], bx, by + 1, 0xe49757, 0.91);
    if (reach > 0.6 && u < 2.13) {
      line(ax - 1, ay + 1, ax - 3, ay + 1 + turn, 0xe3b5c0);
      p(ax - 3, ay + 1 + turn, pearl);
    }
    if (u < 2.9) {
      rect(bx - 1, by, 3, 2, gilt);
      p(bx + 1, by, paper);
      p(bx - 1, by + 2, brass);
    } else {
      leaf(bx, by, 1 + unroll * 5.9, 1 + unroll, unroll);
      p(bx - 5, by + 1, gilt);
      halo(bx, by, 11, 5, gilt, 0.12 * unroll);
    }
    const pull = smooth(u, 5.51, 7.92);
    if (pull > 0) {
      fade(1 - pull);
      if (pull < 0.95) leaf(30 + pull * 2, 9 - pull * 1.5, 7 + pull * 22, 2 + pull * 4, 0.91 - pull, 0.78);
      scrollEdge(smooth(u, 6.98, 7.83));
      if (pull > 0.45) halo(32, 7, 25, 7, gilt, 0.05);
    }
  }
  function probe(u) {
    scrollEdge(1, 1 - smooth(u, 4.18, 5.82));
    const approach = smooth(u, 0.1, 1.53),
      scan = smooth(u, 1.6, 3.12),
      strike = pulse(u, 3.02, 1.12);
    const retraction = smooth(u, 4.09, 5.53);
    const endX = 68 - 50 * approach + 19 * scan + 36 * retraction;
    const endY = 4 + 3 * approach - 0.78 * scan + 1.9 * strike - 5 * retraction;
    const r = cl((u - 3.59) / 1.56);
    if (r > 0) {
      ellipse(37, 8, 1 + 31 * r, 1 + 7.5 * r, 0xd99a43, 0.89 * (1 - r));
      ellipse(37, 8, 1 + 16 * r, 1 + 5 * r, 0xc0a5ff, 0.84 * (1 - r));
      halo(37, 8, 4 + 14 * r, 3 + 6 * r, brass, 0.22 * (1 - r));
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2 + 0.92 + r * 2.77,
          d = 6.8 * sin(PI * r);
        const xx = 37 + cos(a) * d * 2,
          yy = 8 + sin(a) * d * 0.68;
        star(xx, yy, [paper, mint, lilac, ice][i], 0.85 * (1 - 0.52 * r), 1);
      }
    }
    if (u > 4.5) {
      const gather = smooth(u, 4.5, 5.94);
      halo(37, 8, 10, 7, brass, 0.26 * gather);
      for (let d of [1, -1])
        for (let i = 0; i < 7; i++) {
          let a = i * 2.4 + u * 2,
            l = (1 - gather) * (3 + noise(i) * 22);
          p(37 + d * cos(a) * l, 8 + sin(a) * l * 0.24, [gilt, paper, lilac, mint][i % 4], 0.92);
        }
      p(37, 8, paper, gather);
      p(37, 7, gilt, gather);
    }
    if (endX < 66) {
      let light = 0.82 + 0.14 * cos(T * 10);
      line(endX, endY, endX + 32, endY - 10, 0x997da9);
      line(endX + 1, endY, endX + 31, endY - 9, 0x5f4072);
      const a = round(endX + 16),
        b = round(endY - 5);
      line(a, b, a + 2, b + 1, 0xe6c0f3);
      glint(endX, endY, 1 + round(2 * strike), 0xeadaff, light);
      halo(endX, endY, 11, 6, violet, 0.15 + 0.16 * strike);
    }
  }
  // A self-drawing pen-and-ink caricature. The nose becomes a precarious footbridge.
  function cartoon(u, grow, sag, anger) {
    const x = 42 + round(anger * 2),
      y = 0;
    const prof = 0xd8adf6,
      tip = round(x - 6 - grow * 26);
    for (let r = 0; r < 12; r++) {
      const w = round(6 + 1.8 * sin((r + 1) * 0.25) + r * 0.25);
      line(x + 2, 2 + r, x + w, 2 + r, 0x271731);
      if (r % 3 === 1) p(x + w - 1, 2 + r, 0x76488b, 0.83);
    }
    chain(
      [
        x - 5,
        8,
        x - 4,
        5,
        x - 3,
        4,
        x + 1,
        3,
        x + 3,
        4,
        x + 2,
        6,
        x + 1,
        10,
        x,
        12,
        x - 4,
        12,
        x - 5,
        11,
        x - 4,
        10,
        x - 5,
        9,
      ],
      0xedc28e
    );
    chain(
      [x - 4, 4, x - 2, 2, x + 5, 2, x + 8, 4, x + 9, 9, x + 11, 12, x + 13, 13, x + 7, 13, x + 5, 11],
      prof
    );
    chain([x + 4, 4, x + 3, 10, x + 5, 13, x, 13], 0x8a5daf);
    chain([x + 7, 4, x + 6, 8, x + 7, 11, x + 10, 12], 0x774c8d);
    line(x - 4, 5, x, 5 - round(anger), 0xd78761);
    line(x - 3, 6, x - 1, 6, 0xffe8ab);
    p(x - 3 + round(sin(u * 2.1) * 0.55), 6, 0x180e18);
    if (u > 6.18 && u < 6.56) line(x - 3, 6, x - 1, 6, 0x965537);
    p(x - 5, 10, 0xf79178);
    line(x - 4, 10, x - 2, 10, anger > 0.15 ? 0xff5f42 : 0xa34636);
    if (anger > 0.2) line(x - 4, 11, x - 3, 11, 0xea603b, anger);
    // Continuous contour from the bridge to its spring-loaded end.
    for (let j = tip; j < x - 4; j++) {
      const h = cl((x - 5 - j) / (x - 5 - tip));
      const Y = round(8 + sag * h * h);
      const lip = round((1 - h) ** 2 * 1.95 * grow);
      if (lip > 0) line(j, Y - lip, j, Y - 1, 0xe89564);
      p(j, Y, 0xffcf98);
      p(j, Y + 1, 0xb5613e);
      if (j === tip && grow > 0.36) {
        line(j - 2, Y, j + 1, Y, 0xf27f56);
        p(j - 2, Y + 1, 0xc15351);
        p(j - 1, Y - 1, 0xf29c62);
        p(j + 1, Y + 1, 0x24172b);
      }
      if (j === tip) {
        p(j - 1, Y + 1, 0xff9875);
        p(j, Y + 2, 0xd46851);
        p(j + 1, Y + 2, brass);
      }
    }
    if (u > 7.75 && u < 9.28) for (let k = 0; k < 3; k++) p(x + 2 + k, 7 + k, 0xff6842, anger);
  }
  function mockery(u) {
    if (u >= 10.01) {
      reaction(u - 10.01);
      return;
    }
    scrollEdge(0.88, 0);
    const grow = smooth(u, 2.12, 4.65) * (1 - smooth(u, 8.52, 9.23));
    const waddle = smooth(u, 4.43, 7.66);
    const sag =
      (waddle * 2.93 + 0.53 * sin(11 * u) * waddle) * (1 - smooth(u, 7.67, 8.07)) -
      2.84 * pulse(u, 7.76, 0.71) +
      1.4 * pulse(u, 8.37, 0.46);
    const anger = smooth(u, 7.44, 8.12);
    const old = img.slice();
    cartoon(u, grow, sag, anger);
    if (u < 2.14) {
      const s = smooth(u, 0, 2.14);
      for (let i = 0; i < 1024; i++) {
        const distance = hypot((i % 64) - 37, ((i >> 6) - 8) * 1.73) + noise(i) * 1.37;
        if (distance > 21 * s) img[i] = old[i];
        else if (21 * s - distance < 1 && img[i] !== old[i]) img[i] = paper;
      }
      p(37, 8, gilt);
      star(37 + 12 * s, 8 - 5 * sin(PI * s), paper, 0.9 * (1 - s), 1);
    }
    if (u >= 4.16 && u < 8.23) {
      const count = floor(6.96 * waddle);
      for (let i = max(0, count - 2); i <= count; i++) {
        const fx = round(34 - 3.75 * i),
          h = cl((37 - fx) / 27),
          fy = round(6 + sag * h * h - (1 - h) ** 2 * 1.95) - (i % 2);
        let k =
          (i === count ? 1 : i === count - 1 ? 0.5 : 0.2) *
          smooth(u, 4.16, 4.51) *
          (1 - smooth(u, 7.8, 8.23));
        if (i === count && u >= 7.67) k *= 1 - smooth(u, 7.67, 7.9);
        p(fx + 1, fy, mint, k);
        line(fx - 2, fy, fx - 1, fy, ice, k);
        p(fx - 1, fy - 1, pearl, k);
      }
    }
    if (u > 7.68 && u < 9.64) {
      const r = smooth(u, 7.7, 9.5),
        x = 11 + 41 * r,
        y = 10 - 7.7 * sin(r * PI) - 1.67 * r;
      const k = gate(u, 7.7, 9.64, 0.21);
      for (let j = 1; j <= 5; j++) {
        const a = max(0, r - j * 0.039);
        p(11 + 41 * a, 10 - 7.7 * sin(a * PI) - 1.67 * a, mint, (1 - j / 6) * k * 0.66);
      }
      star(x, y, ice, k, 1);
      for (let i = 0; i < 5; i++) {
        let d = cl((u - 8.12) / 1.23);
        p(
          11 + d * 13 * cos(i * 2.4),
          6 + d * 7 * sin(i * 2.4),
          i % 2 === 0 ? gilt : ice,
          (1 - d) * smooth(u, 7.98, 8.18)
        );
      }
    }
    if (u > 8.65) {
      for (let i = 0; i < 2; i++) {
        const w = gate(u, 8.65 + i * 0.35, 10.08, 0.21);
        write("HA", 6 + i * 12, round(5 + 2 * sin(u * 8 + i * PI)), i === 1 ? 1 : 0, w * 0.94);
      }
      if (u > 9.54) fade(1 - 0.61 * smooth(u, 9.54, 10));
    }
  }
  function reaction(u) {
    const bend = pulse(u, 0.2, 0.67) + pulse(u, 1.02, 0.56);
    corridorWall(0, 0.36, 30, 0.46);
    student(15, bend * 0.64, 0.17, 0, 0.98, 0.22, 0, false);
    const hand = professor(38, -0.21 + 0.24 * bend, 0, 0.82, 1);
    leaf(25, 10, 5, 2, 0.85);
    line(hand[0] - 1, hand[1], 29, 10, 0xffd097);
    if (u < 1.6) {
      const k = gate(u, 0.08, 1.61, 0.28);
      for (let j = 0; j < 3; j++) {
        line(31 + j, 5, 32 - j, 5 + round(j * 0.49), 0xff6137, k * 0.84);
      }
      line(28, 1, 28, 4, 0xffd596, k);
      p(28, 6, paper, k);
    }
  }
  // Body positions and the sheet are kept in the same shot until its final fold.
  function swivel(x, q, lean, arm) {
    const right = q > 0.5;
    if (!right) return professor(x, lean, 0, arm, 0.96);
    const field = img;
    img = new Uint32Array(1024);
    const [a, b] = professor(30, lean, 0, arm, 0.96);
    const sprite = img;
    img = field;
    for (let i = 0; i < 1024; i++) if (sprite[i]) p(x + 30 - (i % 64), i >> 6, sprite[i]);
    return [x + 30 - a, b];
  }
  function guardian(x, walk, reach, stow, k = 1) {
    const a = round(x),
      ankle = round(walk * 2),
      rise = round(0.78 * abs(walk)),
      y = 1 - rise;
    // Uneven coat tails, russet hair, pale sideburn, moustache and a darned cuff.
    const coat = 0x25565b;
    for (let d of [-1, 1]) {
      const xx = a + d * (1 + ankle),
        yy = 14 - (d * walk > 0.6 ? 1 : 0);
      line(a + d, 11, xx, yy, 0x477477, k);
      p(xx - 1, yy, 0xc8985c, k);
    }
    for (let r = 7; r <= 12; r++) {
      const end = a + 3 + round((r - 7) * (0.5 + 0.16 * walk));
      line(a - 3, r, end, r, coat, k);
      p(a - 3, r, 0x79ce9d, k);
      p(end, r, tide, k);
      p(a - 1, r, 0x39a580, k);
    }
    const dye = {
      t: 0x753821,
      f: 0xbd6840,
      s: 0xebb36f,
      l: 0xffdfa3,
      m: 0xe49858,
      b: 0x743920,
      g: 0x91ebc7,
      w: 0xd7fbea,
      a: 0x429378,
    };
    const shape = [
      "...ffffs..",
      "..fsftttf.",
      "..llsffttg",
      "..mblmsftg",
      ".llslmlsg.",
      "mlsmfsmtg.",
      "..bbbsmsg.",
      "...lmmsaa.",
      "....wagg..",
    ];
    shape.forEach((row, j) =>
      [...row].forEach((v, i) => {
        if (v !== ".") p(a + i - 5, y + j, dye[v], k);
      })
    );
    p(a - 3, y + 4, pearl, k);
    p(a - 2, y + 4, 0x371a19, k);
    p(a + 2, 10, 0xbb8052, k);
    p(a + 2, 11, 0xa66434, k);
    for (let i = 0; i < 3; i++) p(a - 2, 10 + i, i === 1 ? gilt : 0x216268, k);
    const ax = round(x - 3 - 5 * reach + 2 * stow),
      ay = round(y + 10 - 2 * reach - 0.7 * stow);
    line(a, y + 8, ax, ay, 0x366266, k);
    line(a, y + 9, ax, ay + 1, 0x679673, k);
    p(ax, ay, 0xffcc83, k);
    p(ax - 1, ay, paper, k);
    p(ax + 1, ay, mint, k);
    return [ax, ay];
  }
  function door(x, u) {
    const w = round(smooth(u, 0.23, 2.3) * 7);
    if (!w) return;
    const strength = 1 - 0.74 * smooth(u, 3.41, 5.96);
    const d = round(x);
    for (let j = -w; j <= w; j++) {
      const h = round(1 + abs(j) * 0.52);
      line(d + j, h, d + j, 14, 0x163f42, strength);
      p(d + j, h, mint, strength * 0.86);
    }
    for (let step of [-1, 1]) {
      line(d + step * w, 1 + w * 0.5, d + step * w, 14, 0x509379, 0.96 * strength);
      line(d + step * w, 14, d - 8 + step * 10, 15, mint, 0.57 * strength);
    }
    if (w >= 4) halfMoon(x, 5, 2, 0.81 * strength);
  }
  function intercept(u) {
    const look = smooth(u, 1.12, 2.39),
      turn = smooth(u, 2.07, 3.32),
      walk = smooth(u, 2.04, 4.32);
    const offer = smooth(u, 4.21, 5.52),
      take = smooth(u, 5.26, 6.47),
      fold = smooth(u, 6.83, 7.91);
    const pocket = smooth(u, 7.98, 8.69),
      block = pulse(u, 7.93, 1.56);
    const potter = 15 - 5 * look;
    const sn = round(38 - 8 * look - 1.4 * walk + 3.2 * block);
    const lup = round(70 - 20 * walk) - 2 * block;
    corridorWall(-2 * look, 0.43, 42, 0.1);
    door(56, u);
    student(
      potter,
      0,
      0.2 + 0.2 * pulse(u, 0.35, 1.13),
      0,
      0.92,
      0,
      0.4 * sin(u * 10) * pulse(u, 1, 1.52),
      false
    );
    const hand = swivel(sn, turn, -0.11 + 0.41 * offer + block * 0.4, 0.82 - 0.42 * offer);
    const delivered = guardian(lup, walk < 1 ? 0.87 * sin(10 * u) : 0, offer * (1 - pocket), pocket);
    // Keep a small name in the entrance until Lupin's silhouette covers it.
    tag(score.wander[1][0].split(" ")[1], 42, 4, 4, u, 0.37, 2.5);
    let px, py;
    if (u < 3.4) {
      px = lerp(25 - 7 * look, sn + 10, turn);
      py = 10 - 2.1 * pulse(u, 2.06, 1.29);
    } else {
      px = lerp(hand[0] + 2, delivered[0] - 1, take);
      py = lerp(hand[1], delivered[1], take);
    }
    const guard = 1 - smooth(u, 8.37, 8.79);
    if (guard > 0.02) {
      leaf(px, py, 5 - 4 * fold, 2 - fold, 0.75 * (1 - fold), guard);
      if (fold > 0) line(px, py - 1, px, py + 1, mint, guard);
      if (u > 5.05 && u < 6.59) glint(px, py - 2, 1, paper, pulse(u, 5.05, 1.54) * 0.76);
    }
    if (block > 0.02) {
      // A vain reach, then the small brass snap closes on Lupin's pocket.
      line(hand[0], hand[1], hand[0] + round(3 * block), hand[1] - 1, pale[2], block);
      star(lup - 2, 10, gilt, pulse(u, 8.37, 0.76), 1);
    }
  }
  function depart(u) {
    const go = smooth(u, 0.03, 2.06),
      away = smooth(u, 2.06, 5.69);
    const sn = round(29 + 13 * go + 4 * away);
    const lup = 50 - 23 * go - 40 * away;
    const hp = 10 + 3 * go - 42 * smooth(u, 2.28, 5.05);
    const pace = sin(u * 10.8);
    corridorWall(5 * go + 7 * away, 0.55, 25, 0.38);
    door(56 + 8 * go, 9);
    swivel(sn, 1 - smooth(u, 0.84, 1.46), 0.03 + 0.34 * pulse(u, 2.25, 1.4), 0.93);
    if (u < 2.22) student(hp, 0, 0.15, 0, 0.96, 0.33, 0.8 * pace, false);
    else {
      const field = img;
      img = new Uint32Array(1024);
      student(30, 0, 0.15, 0, 0.96, 0.33, 0.8 * pace, false);
      const hero = img;
      img = field;
      for (let i = 0; i < 1024; i++) if (hero[i]) p(hp + 30 - (i % 64), i >> 6, hero[i]);
    }
    guardian(lup, pace, gate(u, 1.49, 3.08, 0.62), 0);
    if (u > 1.85 && u < 2.8) {
      const k = pulse(u, 1.85, 0.95);
      line(lup - 7, 8, hp + 5, 8, 0xc1c28c, k);
    }
    if (u > 4) {
      const t = smooth(u, 4.16, 5.96);
      fade(1 - 0.94 * t);
      // Match cut from the last lit tile to the return of the animated map.
      for (let d of [-1, 1]) {
        const x = 31.5 + round(t * 31) * d;
        line(31.5, 8 - d * t * 6, x, 8 - d * t * 6, brass, 0.84 * t);
        p(x, 8 - d * t * 6, paper, 0.85 * t);
      }
      star(32, 8, gilt, pulse(u, 4.18, 1.82), 1);
    }
  }
  // The after-hours castle. Names and pairings come from score.wander.
  // The feet land on absolute stones. Each stride has a heel, a weight shift and a fading print.
  function paw(x, y, dir, col, q, big = false) {
    const a = shade[col],
      b = pale[col];
    p(x, y, a, q);
    p(x - dir, y, b, q);
    p(x + dir, y - 1, b, q);
    p(x + dir, y + 1, b, q);
    if (big) {
      p(x, y + 1, a, q);
      p(x, y - 1, a, q);
      p(x + 2 * dir, y, b, q);
      p(x + dir, y - 2, a, q);
      p(x + dir, y + 2, a, q);
    }
  }
  function crossing(u, from, to, y, c, opts = {}) {
    const begin = opts.a ?? 0,
      end = opts.b ?? 4.9;
    if (u < begin) return;
    const gaps = opts.stride || 6,
      steps = round(abs(to - from) / gaps),
      dir = sign(to - from);
    const frac = tri(u, begin, end) * steps,
      idx = floor(frac + 1e-6);
    const scale = opts.size ?? 1.09;
    for (let j = max(0, idx - (opts.past ?? 3)); j <= idx; j++) {
      const x = round(lerp(from, to, j / steps)),
        side = j % 2 ? -1 : 1;
      const fy = y + (opts.tiny ? 1 : 1.49) * side;
      const age = frac - j;
      let k = (j === idx ? 1 : cl(1 - (age - 0.2) * 0.29) ** 1.53) * cl(1 - max(0, u - end) / 1.74);
      if (opts.wait && u >= end && j === idx) continue;
      if (opts.fade) k *= opts.fade(x);
      if (opts.paws && j >= steps * opts.paws) paw(x, fy, dir, c, k, !opts.tiny);
      else boot(x, fy, dir > 0 ? 0 : PI, c, k, side * dir, scale, cl(age * 4.9 + 0.24));
    }
    if (opts.wait && u >= end) stance(to, y, dir === 1 ? 0 : PI, c, 1, scale);
  }
  function stoneWay(u, j, shake) {
    const color = [
      0x704128, 0x31665b, 0x882f23, 0x3c4769, 0x785130, 0x804529, 0x21614b, 0x55345e, 0x275772,
    ][j];
    for (let i = 0; i <= 63; i++) {
      if (mod(i + 17 * j, 11) > 0) p(i, 14 + shake, color, 0.82);
      if (mod(i + 4 * j, 7) === 1) p(i, 15 + shake, edge, 0.68);
      if (mod(i + j, 9) < 6) p(i, 0, color, 0.76);
    }
    for (let s of [-1, 1]) {
      let a = round(31.5 + s * 28.5);
      chain([a + 3 * s, 2, a, 2, a - s * 2, 4, a - s * 2, 6], color);
      p(a - s, 3, brass, 0.79);
      line(a + 2 * s, 11, a + 2 * s, 14, edge, 0.88);
      p(a + s, 12, brass, 0.66);
      p(a - 3 * s, 14 + shake, shade[j % 4], 0.74 + 0.23 * sin(u * 2 + s));
    }
  }
  function badge(label, x, c, u, a, b) {
    tag(label, x, 1, c, u, a, b);
  }
  function smallHeart(x, y, k) {
    const rows = [".rr.rr.", "rrrprrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
    rows.forEach((r, j) =>
      [...r].forEach((v, i) => {
        if (v !== ".") p(x + i - 3, y + j, v === "r" ? 0xff4f59 : paper, k);
      })
    );
  }
  function patrol(u, j) {
    const who = score.wander[j].map((n) =>
      n.startsWith("MRS ")
        ? n
        : n.split(" ")[["ARGUS", "SEVERUS", "RUBEUS", "REMUS"].includes(n.split(" ")[0]) ? 1 : 0]
    );
    const a = who[0],
      b = who[1],
      cy = 10;
    const stomp = j === 5 ? round(pulse(mod(u, 0.56), 0, 0.31)) : 0;
    stoneWay(u, j, stomp);
    if (j === 0) {
      crossing(u, 4, 26, cy, 5, { b: 2.72, wait: true });
      crossing(u, 59, 38, cy, 0, { a: 0, b: 2.93, wait: true });
      badge(a, 6, 5, u, 0.09, 1.62);
      badge(b, 23, 0, u, 1.3, 2.99);
      const k = gate(u, 2.92, 4.94, 0.39);
      smallHeart(32, round(3.65 + 0.42 * cos(6 * T)), k);
      if (u > 3.25) for (let d of [-1, 1]) star(32 + d * 7, 4, gilt, pulse(u, 3.31, 0.83), 1);
    } else if (j === 1) {
      crossing(u, 62, -1, cy, 4, { stride: 6.6 });
      badge(a, 9, 4, u, 0.28, 2.4);
      halfMoon(49 - 4 * u, 3, 3, 0.91);
      for (let i = 0; i < 6; i++) firefly(36 + i * 4, 1 + mod(i * 5, 4), i, moon, 0.7);
    } else if (j === 2) {
      crossing(u, -1, 69, cy, 0, {
        b: 4.98,
        stride: 6.2,
        past: u > 2.3 && u < 3.58 ? 0 : 2,
        fade: (x) => cl((abs(x - 32) - 4) / 4),
      });
      crossing(u, 65, -5, cy, 5, {
        b: 4.98,
        stride: 6.2,
        past: u > 2.3 && u < 3.58 ? 0 : 2,
        fade: (x) => cl((abs(x - 32) - 4) / 4),
      });
      badge(a, 5, 0, u, 0.07, 1.63);
      badge(b, 35, 5, u, 1.21, 2.78);
      const t = tri(u, 1.98, 3.24);
      if (t > 0 && t < 1) {
        for (let i = 0; i < 12; i++) {
          const angle = i * 2.4;
          const k = sin(t * PI),
            v = (i % 2 ? 8 : 14) * t;
          p(32 + v * cos(angle), 9 + v * 0.59 * sin(angle), [mint, gilt, 0xff8579, lilac][i % 4], k);
        }
        star(32, 9, paper, pulse(u, 1.84, 0.77), 2);
      }
      if (u > 2.68 && u < 3.95) {
        const xx = round(32 + 13 * tri(u, 2.68, 3.95));
        p(xx, round(5 - 3 * sin(PI * tri(u, 2.68, 3.95))), ice);
      }
    } else if (j === 3) {
      const tr = smooth(u, 1.74, 2.95);
      crossing(u, 65, -1, cy, 1, { paws: 0.54, stride: 5.5 });
      badge(a, 8, 1, u, 0.17, 2.23);
      halo(32, 8, 14, 8, moon, 0.16 * pulse(u, 1.73, 1.8));
      if (tr > 0) {
        ellipse(33, 4, round(2.7 * tr), round(2.7 * tr), moon, 0.92 * tr);
        p(32, 4, stone, tr);
        p(34, 3, stone, tr);
        halo(33, 4, 5, 5, moon, 0.14 * tr);
        for (let d of [-1, 1]) p(33 + d * 6, 3, moon, pulse(u, 2.61, 1.43));
      }
    } else if (j === 4) {
      // The cat breaks rank and races the bobbing lantern.
      crossing(u, -2, 50, cy, 3, { stride: 6.5 });
      crossing(u, 12, 70, cy, 4, { a: 0.17, b: 4.1, paws: 0.001, tiny: true, stride: 4.4 });
      badge(a, 4, 3, u, 0.19, 2.13);
      badge(b, 14, 4, u, 2.22, 4.38);
      if (u > 2.17) {
        const xx = round(13 + u * 11.3),
          yy = round(7 + cos(T * 7));
        halo(xx, yy, 7, 5, gilt, 0.22);
        p(xx, yy, paper);
        p(xx, yy - 1, amber);
        p(xx + 1, yy, brass);
      }
    } else if (j === 5) {
      // Heavy tread: stones drop a row and a little plaster falls.
      const n = floor(u / 0.56),
        frac = mod(u, 0.56);
      for (let i = max(n - 2, 0); i <= n; i++) {
        const x = 60 - 7 * i,
          y = 10 + (i % 2 ? -1.8 : 1.8);
        boot(x, y, PI, 3, i === n ? 1 : i === n - 1 ? 0.52 : 0.18, i % 2 === 1 ? 1 : -1, 1.86);
        if (i === n) {
          for (let d of [-1, 1]) {
            p(x + d * (3 + 5 * frac), y - 4 * frac, gilt, 1 - frac / 0.56);
            p(x + d * 3, y + 2, brass, 0.69);
          }
        }
      }
      badge(a, 6, 3, u, 0.2, 2.47);
      for (let i = 0; i < 6; i++) p(35 + i * 4, mod(9 * u + i * 3, 5), bronze, 0.71);
    } else if (j === 6) {
      crossing(u, 0, 67, cy, 4);
      badge(a, 27, 4, u, 0.18, 2.32);
      if (u > 1.65) {
        const tx = round(-16 + u * 11.9),
          k = smooth(u, 1.68, 2.13);
        for (let j = 0; j < 14; j++) {
          const y = round(4 + 1.37 * sin(j * 0.52 - u * 6));
          p(tx - j, y, j ? mint : paper, k * (1 - j / 16));
        }
        p(tx + 1, 4 + sin(-u * 6), 0xe54e37, k);
      }
    } else if (j === 7) {
      crossing(u, 65, -13, cy, 0, { stride: 5.1, past: 1 });
      crossing(u, 86, 8, cy, 2, { stride: 6.7 });
      badge(b, 29, 0, u, 0.14, 2.2);
      badge(a, 26, 2, u, 2.33, 4.68);
      if (u > 2.21 && u < 4.8) {
        const x = round(76 - 16 * u);
        glint(x, 7, 1, violet, 0.66 + 0.26 * sin(T * 4));
      }
    } else {
      // The last mark is too small to be a shoe. Follow its tail into the fold.
      crossing(u, -1, 40, cy, 1, {
        b: 3.19,
        stride: 4.6,
        paws: 0.46,
        tiny: true,
        fade: (x) => cl((42 - x) * 0.21) * (1 - smooth(u, 3, 3.5)),
      });
      badge(a, 22, 1, u, 0.22, 2.43);
      const x = round(37 + 23 * smooth(u, 3.11, 4.76)),
        k = gate(u, 2.92, 4.79, 0.22);
      const y = 10 - round(1.5 * pulse(u, 3.65, 0.56));
      for (let i = 0; i < 8; i++) p(x - 3 - i, y + 1 + sin(i * 0.79 + T * 7), ice, k * (0.76 - i * 0.08));
      line(x - 3, y, x + 2, y, shade[1], k);
      line(x - 2, y - 1, x + 1, y - 1, ice, k);
      p(x, y - 2, lilac, k);
      p(x + 2, y - 1, paper, k);
      p(x + 3, y, 0xfe9e87, k);
      for (let a of [-1, 1]) p(x + 2 * a, y + 1, ice, k);
      chain([55, 13, 55, 9, 57, 7, 60, 7, 62, 9, 62, 13], brass, 0.93);
      if (u >= 4.56) for (let i of [57, 60]) p(i, 10, ice, pulse(u, 4.53, 0.57));
    }
    const k = 0.53 + 0.47 * gate(u, -0.03, 5.04, 0.38);
    fade(k);
  }
  function seal(u) {
    const k = smooth(u, 0.78, 2.63),
      easeIn = smooth(u, 0.06, 0.81);
    // A tiny route folds back into the dot struck by the wand in the first shot.
    if (u < 1) {
      stoneWay(4.99, 8, 0);
      fade(1 - easeIn);
      star(60 - 28 * easeIn, 10 - 3 * easeIn, paper, 0.86, 1);
    }
    if (u < 2.57) {
      leaf(31.5, 8, 30 * (1 - k) + 1, 5 * (1 - k) + 1, 1.27 * (1 - k), easeIn);
      for (let d of [-1, 1]) {
        const x = 32 + d * roll(u);
        for (let i = 0; i <= 1; i++) p(x, 7 + i, gilt, 0.83 * easeIn);
      }
      star(32, 8, ice, pulse(u, 1.9, 0.91), 2);
    } else {
      const q = smooth(u, 2.56, 3.94);
      if (q > 0) {
        parchment(0);
        fade(q);
      }
      star(32, 8, paper, 1 - q, 2);
    }
    function roll(v) {
      return round(22 * (1 - smooth(v, 0.7, 2.54)));
    }
  }
  function render(index, withNames = true) {
    f = mod(round(index), score.duration);
    T = f / 10;
    written = 0;
    wordCount = 0;
    showNames = withNames;
    part = shots.findLastIndex((s) => s.start <= f);
    const segment = shots[part];
    t = (f - segment.start) / 10;
    owner = 0;
    img = new Uint32Array(1024);
    if (report) role = new Uint8Array(1024);
    if (part < 7) opening(t, part, segment.len / 10);
    else if (part < 10) rooms(t, part);
    else
      switch (segment.key) {
        case "night":
          night(t);
          break;
        case "found":
          rooms(t, 10);
          break;
        case "harry":
          corridor(t);
          break;
        case "gallery":
          gallery(t, false);
          break;
        case "footfall":
          corridor(t + 2.4);
          break;
        case "peter":
          corridor(t + 6);
          break;
        case "glass":
          mirror(t);
          break;
        case "shush":
          gallery(t, true);
          break;
        case "snape":
          approach(t);
          break;
        case "mischief":
          closing(t, 14);
          break;
        case "nox":
          closing(t, 15);
          break;
        case "light":
          encounter(t);
          break;
        case "blink":
          lenses(t);
          break;
        case "held":
          encounter(t + 8.6);
          break;
        case "unfurl":
          handOver(t);
          break;
        case "reveal":
          probe(t);
          break;
        case "mocker":
          mockery(t);
          break;
        case "lupin":
          intercept(t);
          break;
        case "escape":
          depart(t);
          break;
        case "seal":
          seal(t);
          break;
        default:
          patrol(t, Number(segment.key.slice(6)));
          break;
      }
    return img;
  }
  return {
    render,
    shots,
    reportTo,
    duration: score.duration,
    metrics: () => ({ letters: written, wordCount }),
  };
}

// DevPixel Frame, 5 Hz. Each new module instance starts with an empty map.
var noxMovie = createLumos();
var noxHead = 0,
  noxTime = -1,
  noxRate = 1,
  roaming = false,
  recentFrame = 0;
function cueOf(key) {
  return noxMovie.shots.find(function (cut) {
    return cut.key === key;
  }).start;
}
var walkStart = cueOf("patrol0"),
  walkEnd = cueOf("seal");
function handleAction(id) {
  if (id === "who") {
    // A second press advances to the next set of footprints. Start exits free roam.
    noxHead = roaming ? walkStart + (Math.floor((recentFrame - walkStart) / 50 + 1) % 9) * 50 : walkStart;
    roaming = true;
  } else {
    var key = { start: "tap", hall: "harry", mirror: "glass", nox: "nox" }[id];
    if (typeof key !== "string") return;
    roaming = false;
    noxHead = cueOf(key);
  }
  recentFrame = noxHead;
  noxTime = -1;
}
function ledFrame(index, config) {
  var frame = noxMovie.render(index, !config || config.names !== false);
  var rgb = new Array(3072);
  for (var j = 0, i = 0; j < 1024; j++) {
    var c = frame[j],
      r = c >> 16,
      g = (c >> 8) & 255,
      b = c & 255;
    if (Math.max(r, g, b) < 24) r = g = b = 0;
    rgb[i++] = r;
    rgb[i++] = g;
    rgb[i++] = b;
  }
  return rgb;
}
function render(config) {
  var now = Date.now();
  var rate = config && config.slow ? 0.5 : 1;
  if (noxTime < 0 || now < noxTime) noxTime = now;
  if (rate !== noxRate) {
    noxHead += ((now - noxTime) * noxRate) / 100;
    noxTime = now;
    noxRate = rate;
  }
  var index = Math.round(noxHead + ((now - noxTime) * noxRate) / 100);
  recentFrame = roaming
    ? walkStart + ((index - walkStart) % (walkEnd - walkStart))
    : index % noxMovie.duration;
  return ledFrame(recentFrame, config);
}
function preview(config) {
  return ledFrame(cueOf("blink") + 10, config);
}
