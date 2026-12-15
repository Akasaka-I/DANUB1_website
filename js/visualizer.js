/* 潮汐 · 16:9。畫面完全由播放秒數決定，拖曳、暫停時不會漂移。 */
(function () {
  "use strict";
  const W = 1280, H = 720, horizon = 342, center = 654;
  const { sin, cos, PI } = Math;
  let backdrop, paper;

  function disc(c, x, y, r, ink) {
    c.fillStyle = ink;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * PI);
    c.fill();
  }

  function wash(c, top, bottom, colors) {
    const g = c.createLinearGradient(0, top, 0, bottom);
    colors.forEach(([p, color]) => g.addColorStop(p, color));
    c.fillStyle = g;
    c.fillRect(0, top, W, bottom - top);
  }

  // 星點、山稜和紙紋只生成一次。固定種子，避免在重新載入時改變構圖。
  function prepare() {
    let seed = 126;
    function rand() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    backdrop = document.createElement("canvas");
    backdrop.width = W;
    backdrop.height = H;
    const c = backdrop.getContext("2d");
    wash(c, 0, horizon, [[0, "#09232e"], [.41, "#1c5059"], [.72, "#71918a"], [.91, "#dab58c"], [1, "#f9ad6f"]]);
    const glow = c.createRadialGradient(center, horizon, 10, center, horizon, 418);
    glow.addColorStop(0, "#ffe4a7");
    glow.addColorStop(.55, "rgba(255,175,112,.29)");
    glow.addColorStop(1, "rgba(255,190,138,0)");
    c.fillStyle = glow;
    c.fillRect(0, 0, W, horizon);
    for (let i = 0; i < 230; i++) {
      const y = rand() * 225;
      c.globalAlpha = (.25 + rand() * .68) * (1 - y / 263);
      disc(c, rand() * W, y, .45 + rand() ** 3 * 1.1, "#fff4d6");
    }
    c.globalAlpha = 1;

    function cape(points, ink) {
      c.beginPath();
      c.moveTo(points[0][0], horizon);
      for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i - 1], [u, v] = points[i];
        for (let a = x; a <= u; a += 2) {
          const height = y + (v - y) * (a - x) / (u - x);
          c.lineTo(a, height + sin(a * .23) + sin(a * .064) * 2 + rand() * 2);
        }
      }
      c.lineTo(points[points.length - 1][0], horizon);
      c.fillStyle = ink;
      c.fill();
    }
    cape([[0, 263], [86, 282], [143, 273], [193, 291], [296, 297], [337, 313], [365, 314], [449, horizon]], "#486065");
    cape([[0, 246], [31, 252], [77, 278], [132, 289], [165, 309], [244, 324], [277, horizon]], "#183941");
    cape([[881, horizon], [955, 328], [1003, 312], [1064, 307], [1165, 277], [W, 294]], "#516564");
    cape([[1003, horizon], [1082, 325], [1134, 320], [1231, 291], [W, 285]], "#21444b");
    wash(c, horizon, H, [[0, "#719da0"], [.14, "#357176"], [.57, "#144453"], [1, "#061c2b"]]);

    paper = document.createElement("canvas");
    paper.width = W;
    paper.height = H;
    const p = paper.getContext("2d");
    const grain = p.createImageData(W, H);
    for (let i = 0; i < grain.data.length; i += 4) {
      const value = rand();
      grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = value < .52 ? 0 : 255;
      grain.data[i + 3] = 32 * Math.abs(value - .5) + (rand() < .004 ? 62 : 0);
    }
    p.putImageData(grain, 0, 0);
  }

  function sunset(c, t, beat) {
    const y = 227 + 95 * (.5 - .5 * cos(PI * Math.min(t / 32, 1)));
    c.save();
    c.beginPath();
    c.rect(0, 0, W, horizon);
    c.clip();
    const ink = c.createLinearGradient(0, y - 112, 0, y + 113);
    ink.addColorStop(0, "#ffbe69");
    ink.addColorStop(.55, "#ff6333");
    ink.addColorStop(1, "#e74420");
    disc(c, center, y, 114 + beat * .8, ink);
    // 雲絲掠過日輪
    for (let j = 0; j < 18; j++) {
      const x = (j * 387 % 1469) - 100 + t * (1 + j % 3);
      const v = 228 + j * 47 % 103;
      const r = 23 + j * 61 % 158;
      c.beginPath();
      c.moveTo(x - r, v);
      c.quadraticCurveTo(x + 34, v - 3 - j % 4, x + r, v + 1);
      c.fillStyle = "rgba(255,224,170,.43)";
      c.fill();
    }
    c.restore();
    for (let j = 0; j < 5; j++) {
      const x = 200 + 21 * t + [112, 39, 79, -3, -62][j];
      const v = 191 + [13, -26, 50, 25, -4][j] - 44 * sin(t * .113 + j * .1) + 3 * sin(t * 2 + j);
      const r = 13 - j * 1.45;
      const flap = r * (.33 + .46 * sin(t * 5.6 + j * 9));
      c.fillStyle = "#102831";
      c.beginPath();
      c.moveTo(x - r, v - flap);
      c.quadraticCurveTo(x - .52 * r, v - .5 * r, x, v);
      c.quadraticCurveTo(x + .48 * r, v - .56 * r, x + r, v - flap - 1);
      c.quadraticCurveTo(x + r * .4, v - r * .29, x, v + 2);
      c.quadraticCurveTo(x - r * .35, v - r * .28, x - r, v - flap);
      c.fill();
    }
  }

  // 交錯的長浪與短浪共用同一條浪脊，讓反光隨海面移動。
  function sea(c, t, beat) {
    const crest = new Float32Array(W / 5 + 1);
    function ribbon(x, width, weight, ink) {
      const a = Math.max(0, Math.floor((x - width) / 5));
      const b = Math.min(crest.length - 1, Math.ceil((x + width) / 5));
      if (b <= a) return;
      c.beginPath();
      c.moveTo(a * 5, crest[a]);
      for (let j = a + 1; j <= b; j++) c.lineTo(j * 5, crest[j]);
      for (let j = b; j >= a; j--) {
        const u = (j * 5 - x) / width;
        c.lineTo(j * 5, crest[j] + weight * Math.max(0, 1 - u * u));
      }
      c.fillStyle = ink;
      c.fill();
    }
    for (let i = 0; i < 53; i++) {
      const depth = (i / 51) ** 2;
      const y = horizon + (H - horizon) * depth;
      const swell = 1.2 + 23 * depth;
      const speed = t * (1.16 - .5 * depth);
      for (let j = 0; j < crest.length; j++) {
        const x = j * 5 / (44 + 122 * depth);
        crest[j] = y + swell * (.58 * sin(x + i * .68 - speed)
          + .3 * sin(2.65 * x - i * .54 + speed * 1.42)
          + .12 * sin(5.5 * x + i * 1.43 - 1.85 * speed));
      }
      const width = 65 + depth * 211;
      for (let j = 0; j < 5; j++) {
        const x = (j * 269 + i * 89) % 1400 + width * .36 * sin(i + j + speed);
        ribbon(x, width, 2.2 + depth * 29, "rgba(1,26,44,.38)");
        ribbon(x + width * .18, width * .69, 1 + depth * 2.4, "rgba(162,222,206,.45)");
      }
      const x = center + (21 + depth * 70) * sin(i * 7.46 + speed * 2.7);
      const span = (97 + 28 * cos(i * 2.74 + speed * 3)) * (1 - depth * .6);
      c.globalAlpha = Math.max(.05, 1 - depth * .95);
      ribbon(x, span, 2 + depth * 12, "#fa6537");
      ribbon(x + span * .23, span * (.7 + beat * .12), 1.75 + depth * 5, "#ffd986");
      ribbon(x + (span + depth * 93) * cos(speed * 3.3 + i), span * .24, 2 + depth, "#ffd4a0");
      c.globalAlpha = 1;
    }
  }

  window.drawTide = function (canvas, seconds) {
    if (!backdrop) prepare();
    const c = canvas.getContext("2d");
    const t = Math.max(0, Number(seconds) || 0);
    const beat = (.5 + .5 * cos(2 * PI * t / .75)) ** 4;
    c.save();
    c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    c.drawImage(backdrop, 0, 0);
    sunset(c, t, beat);
    sea(c, t, beat);
    c.drawImage(paper, 0, 0);
    c.restore();
  };
})();
