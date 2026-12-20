let best = {}, sBest = {};
try {
  best = JSON.parse(localStorage.getItem("gdo") || "{}");
  sBest = JSON.parse(localStorage.getItem("gdo_sec") || "{}");
} catch (e) {}

let savedCp = +(localStorage.getItem("party_cp") || 0);

const SEC_LEVELS = Array.of(
  { id: "s1", n: "1. Bustaiton 😀", s: 6.4, l: 2400, m: Array.of(Array.of(384,1,0),Array.of(640,2,0),Array.of(900,3,0),Array.of(1200,1,0),Array.of(1550,2,2),Array.of(1900,1,0),Array.of(2200,1,0)) },
  { id: "s2", n: "2. ABC 😀", s: 6.6, l: 2600, m: Array.of(Array.of(384,1,0),Array.of(416,1,0),Array.of(700,2,0),Array.of(1000,4,0),Array.of(1350,13,3),Array.of(1700,13,6),Array.of(2050,5,0),Array.of(2400,1,0)) },
  { id: "s3", n: "3. Emojiround 😀", s: 6.8, l: 2800, m: Array.of(Array.of(384,3,0),Array.of(550,2,2),Array.of(850,13,1),Array.of(1200,8,0),Array.of(1600,2,0),Array.of(1600,2,8),Array.of(2000,5,0),Array.of(2500,1,0)) },
  { id: "s4", n: "4. Not.. Not.. Not.. 😐", s: 7.0, l: 3000, m: Array.of(Array.of(384,1,0),Array.of(650,10,0),Array.of(950,6,9),Array.of(1250,11,0),Array.of(1550,1,0),Array.of(1900,13,2),Array.of(2300,3,0),Array.of(2750,1,0)) },
  { id: "s5", n: "5. BuildDash 😐", s: 7.2, l: 3200, m: Array.of(Array.of(384,2,0),Array.of(550,2,1),Array.of(720,2,2),Array.of(1050,1,0),Array.of(1400,4,0),Array.of(1800,2,0),Array.of(1800,2,8),Array.of(2250,13,4),Array.of(2650,5,0),Array.of(3000,1,0)) },
  { id: "s6", n: "6. Dash Dashboard 😮‍💨", s: 7.4, l: 3400, m: Array.of(Array.of(384,1,0),Array.of(416,1,0),Array.of(700,3,0),Array.of(1050,8,0),Array.of(1450,13,2),Array.of(1850,13,7),Array.of(2250,5,0),Array.of(2650,1,0),Array.of(2682,1,0),Array.of(3150,1,0)) },
  { id: "s7", n: "7. Electronic Dash 😠", s: 7.6, l: 3600, m: Array.of(Array.of(384,1,0),Array.of(680,10,0),Array.of(1020,6,9),Array.of(1380,11,0),Array.of(1750,4,0),Array.of(2150,13,3),Array.of(2550,13,6),Array.of(2950,5,0),Array.of(3350,1,0)) },
  { id: "s8", n: "8. Partyholiday 😡", s: 7.8, l: 3800, m: Array.of(Array.of(384,1,0),Array.of(416,1,0),Array.of(720,2,0),Array.of(720,2,1),Array.of(1080,8,0),Array.of(1500,2,0),Array.of(1500,2,8),Array.of(1950,13,4),Array.of(2400,5,0),Array.of(2850,3,0),Array.of(3500,1,0)) },
  { id: "s9", n: "9. Not, Bro. 😡", s: 8.0, l: 4000, m: Array.of(Array.of(384,1,0),Array.of(416,1,0),Array.of(750,13,1),Array.of(1100,10,0),Array.of(1450,6,9),Array.of(1482,6,9),Array.of(1850,11,0),Array.of(2250,4,0),Array.of(2700,13,2),Array.of(2700,13,7),Array.of(3150,5,0),Array.of(3650,1,0),Array.of(3682,1,0)) },
  {
    id: "s10", n: "10. Electrobug 🤬 ", s: 8.3, l: 4800, bug: true,
    m: Array.of(Array.of(400,1,0),Array.of(432,1,0),Array.of(750,4,0),Array.of(1150,13,2),Array.of(1550,13,7),Array.of(1950,8,0),Array.of(2350,2,0),Array.of(2350,2,8),Array.of(2800,13,4),Array.of(3250,5,0),Array.of(3650,1,0),Array.of(3682,1,0),Array.of(4100,3,0),Array.of(4500,1,0))
  }
);

const PARTY_LEN = 11400;
const PARTY_MAP = Array.of(
  Array.of(400,1,0),Array.of(650,2,0),Array.of(900,3,0),Array.of(1150,4,0),
  Array.of(1500,1,0),Array.of(1850,6,9),Array.of(2200,13,4),Array.of(2600,1,0),Array.of(3000,6,9),Array.of(3400,5,0),
  Array.of(4100,1,0),Array.of(4132,1,0),Array.of(4450,8,0),
  Array.of(4850,2,0),Array.of(4850,2,1),Array.of(4850,2,8),Array.of(4850,2,9),
  Array.of(5300,13,5),Array.of(5750,10,0),Array.of(6150,6,9),Array.of(6550,11,0),Array.of(6950,13,2),Array.of(7250,5,0),
  Array.of(7900,1,0),Array.of(7932,1,0),Array.of(8200,12,0),
  Array.of(8600,2,0),Array.of(8600,2,1),Array.of(8600,2,2),Array.of(8600,2,8),Array.of(8600,2,9),
  Array.of(9100,13,3),Array.of(9100,13,7),
  Array.of(9650,2,0),Array.of(9650,2,1),Array.of(9650,2,7),Array.of(9650,2,8),Array.of(9650,2,9),
  Array.of(10200,13,5),Array.of(10700,5,0)
);

const c = document.getElementById("c"), x = c.getContext("2d");
let mode = "party", secLvl = null, run = false, raf = 0, lastT = 0, hld = false;
let px = 85, py = 0, vy = 0, rot = 0, md = "c", gr = 1, og = true, cx = 0, shots = new Array(), hits = 0, banner = "";

window.startParty = function(resetAll) {
  if (resetAll) {
    savedCp = 0;
    localStorage.setItem("party_cp", "0");
  }
  mode = "party";
  secLvl = null;
  document.getElementById("m").style.display = "none";
  document.getElementById("gw").style.display = "block";
  c.width = innerWidth;
  c.height = innerHeight;
  respawn();
  run = true;
  lastT = 0;
  raf = requestAnimationFrame(lp);
};

window.startSec = function(id) {
  secLvl = SEC_LEVELS.find(v => v.id === id);
  if (!secLvl) return;
  mode = "sec";
  document.getElementById("m").style.display = "none";
  document.getElementById("gw").style.display = "block";
  c.width = innerWidth;
  c.height = innerHeight;
  respawn();
  run = true;
  lastT = 0;
  raf = requestAnimationFrame(lp);
};

window.exitGame = function() {
  run = false;
  cancelAnimationFrame(raf);
  document.getElementById("gw").style.display = "none";
  document.getElementById("m").style.display = "flex";
  updMenu();
};

function updMenu() {
  const b1 = (Reflect.get(best, "party_1") || 0) >= 100;
  const b2 = (Reflect.get(best, "party_2") || 0) >= 100;
  const b3 = (Reflect.get(best, "party_3") || 0) >= 100;

  document.getElementById("p1st").innerText = b1 ? "✅ Пройден (1/3)" : "Босс 1";
  document.getElementById("p2st").innerText = b2 ? "✅ Пройден (2/3)" : "Босс 2";
  document.getElementById("p3st").innerText = b3 ? "👑 Пройден (3/3)" : "Босс 3";

  const st = document.getElementById("phoneStatus");
  const msg = document.getElementById("phoneLockedMsg");
  const list = document.getElementById("secList");

  if (b3) {
    st.innerText = "🔓 Разблокировано";
    st.style.color = "#00f5d4";
    msg.style.display = "none";
    list.style.display = "flex";
    list.innerHTML = SEC_LEVELS.map(v =>
      '<div class="sec-lvl ' + (v.bug ? 'bug' : '') + '" onclick="startSec(\'' + v.id + '\')">' +
        '<div><b>' + v.n + '</b><div style="font-size:11px;opacity:.75">Рекорд: ' + (Reflect.get(sBest, v.id) || 0) + '%</div></div>' +
        '<span style="color:' + (v.bug ? '#ff0055' : '#38bdf8') + ';font-weight:bold">' + (v.bug ? '⚡ BUG' : '▶') + '</span></div>'
    ).join("");
  } else {
    st.innerText = "🔒 Закрыто";
    st.style.color = "#ff2a5f";
    msg.style.display = "block";
    list.style.display = "none";
  }
}
updMenu();
function respawn() {
  cx = mode === "party" ? savedCp : 0;
  py = c.height - 142;
  vy = 0;
  rot = 0;
  md = "c";
  gr = 1;
  og = true;
  shots = new Array();
  hits = 0;
  if (mode === "party") {
    banner = savedCp >= 7500 ? "💎 ЧЕКПОИНТ: 3. NO A PARTY! 😡" : (savedCp >= 3700 ? "💎 ЧЕКПОИНТ: 2. IT'S A PARTY? 😐" : "1. EASY PARTY 😀");
  } else {
    banner = secLvl.n;
  }
}

onpointerdown = e => {
  if (!run || e.target.tagName === "BUTTON") return;
  hld = true;
  if (md === "c" && og) {
    vy = -13.2 * gr;
    og = false;
  } else if (md === "u") {
    vy = -9.5 * gr;
    shots.push({ x: px + 28, y: py + 16 });
  }
};
onpointerup = () => { hld = false; };

function lp(now) {
  if (!run) return;
  const dt = lastT ? Math.min(1.5, (now - lastT) / 16.67) : 1;
  lastT = now;
  const W = c.width, H = c.height, G = H - 110, T = 45, S = 32;

  const isParty = mode === "party";
  const phase = isParty ? (cx < 3800 ? 1 : (cx < 7600 ? 2 : 3)) : 0;
  const totalLen = isParty ? PARTY_LEN : secLvl.l;
  const curMap = isParty ? PARTY_MAP : secLvl.m;

  const bg = x.createLinearGradient(0, 0, 0, H);
  if (isParty) {
    bg.addColorStop(0, phase === 1 ? "#1e1b4b" : (phase === 2 ? "#3b0764" : "#450a0a"));
  } else {
    bg.addColorStop(0, secLvl.bug ? "#14020a" : "#060b19");
  }
  bg.addColorStop(1, "#050510");
  x.fillStyle = bg;
  x.fillRect(0, 0, W, H);

  if (isParty) {
    if (cx >= 3700 && savedCp < 3700) {
      savedCp = 3700;
      localStorage.setItem("party_cp", "3700");
      Reflect.set(best, "party_1", 100);
      localStorage.setItem("gdo", JSON.stringify(best));
      banner = "✅ БОСС 1 ПОВЕРЖЕН (1/3)! СОХРАНЕНИЕ! 💎";
    }
    if (cx >= 7500 && savedCp < 7500) {
      savedCp = 7500;
      localStorage.setItem("party_cp", "7500");
      Reflect.set(best, "party_2", 100);
      localStorage.setItem("gdo", JSON.stringify(best));
      banner = "✅ БОСС 2 ПОВЕРЖЕН (2/3)! СОХРАНЕНИЕ! 💎";
    }
  }

  x.fillStyle = "#05050d";
  x.fillRect(0, G, W, 110);
  x.fillRect(0, 0, W, T);
  x.strokeStyle = isParty ? (phase === 3 ? "#ff2a5f" : "#ffd60a") : (secLvl.bug ? "#ff0055" : "#38bdf8");
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(0, G);
  x.lineTo(W, G);
  x.moveTo(0, T);
  x.lineTo(W, T);
  x.stroke();

  const spd = isParty ? ((phase === 1 ? 6.4 : (phase === 2 ? 7.0 : 7.5)) * dt) : (secLvl.s * 0.9 * dt);
  cx += spd;
  const pct = Math.min(100, Math.floor((cx / totalLen) * 100));
  document.getElementById("pf").style.width = pct + "%";
  document.getElementById("pc").innerText = pct + "%";

  if (!isParty && pct > (Reflect.get(sBest, secLvl.id) || 0)) {
    Reflect.set(sBest, secLvl.id, pct);
    localStorage.setItem("gdo_sec", JSON.stringify(sBest));
  }

  x.fillStyle = "#ffd60a";
  x.font = "bold 14px sans-serif";
  x.textAlign = "center";
  x.fillText(banner, W / 2, T + 26);
  x.textAlign = "left";

  if (md === "c") {
    if (hld && og) { vy = -13.2 * gr; og = false; }
    vy += 0.78 * gr * dt;
    py += vy * dt;
    if (gr === 1 && py >= G - S) { py = G - S; vy = 0; og = true; rot = Math.round(rot / 90) * 90; }
    else if (gr === -1 && py <= T) { py = T; vy = 0; og = true; rot = Math.round(rot / 90) * 90; }
    else { og = false; rot += 6 * gr * dt; }
  } else if (md === "s") {
    vy += (hld ? -0.68 : 0.58) * dt;
    vy = Math.max(-8, Math.min(8, vy));
    py += vy * dt;
    rot = vy * 3;
    if (py >= G - S) { py = G - S; vy = 0; }
    if (py <= T) { py = T; vy = 0; }
  } else if (md === "u") {
    vy += 0.56 * gr * dt;
    vy = Math.max(-10, Math.min(9, vy));
    py += vy * dt;
    rot = vy * 1.8;
    if (py >= G - S) { py = G - S; vy = 0; }
    if (py <= T) { py = T; vy = 0; }
  } else {
    vy = hld ? -6.8 : 6.8;
    py += vy * dt;
    rot = hld ? -45 : 45;
    if (py > G - S) py = G - S;
    if (py < T) py = T;
  }

  for (const item of curMap) {
    const ox = item.at(0), t = item.at(1), oy = item.at(2), sx = ox - cx + px;
    if (sx < -50 || sx > W + 50) continue;
    const by = G - S - oy * S;

    if (t === 1) {
      x.fillStyle = "#ff2a5f"; x.beginPath(); x.moveTo(sx, by + S); x.lineTo(sx + 16, by + 4); x.lineTo(sx + S, by + S); x.fill();
      if (px + 25 > sx + 6 && px + 7 < sx + 26 && py + 28 > by + 10 && py + 6 < by + S) respawn();
    } else if (t === 6) {
      x.fillStyle = "#ff2a5f"; x.beginPath(); x.moveTo(sx, by); x.lineTo(sx + 16, by + 28); x.lineTo(sx + S, by); x.fill();
      if (px + 25 > sx + 6 && px + 7 < sx + 26 && py + 26 > by && py + 4 < by + 22) respawn();
    } else if (t === 13) {
      x.fillStyle = "#ff2a5f"; x.beginPath(); x.arc(sx + 16, by + 16, 16, 0, Math.PI * 2); x.fill();
      if (Math.hypot((px + 16) - (sx + 16), (py + 16) - (by + 16)) < 25) respawn();
    } else if (t === 2) {
      x.fillStyle = "#0f172a"; x.fillRect(sx, by, S, S); x.strokeStyle = "#00f5d4"; x.strokeRect(sx, by, S, S);
      if (px + 28 > sx && px + 4 < sx + S && py + S > by && py < by + S) {
        if ((md === "c" || md === "u") && gr === 1 && py + S - vy * dt <= by + 10) { py = by - S; vy = 0; og = true; }
        else if ((md === "c" || md === "u") && gr === -1 && py - vy * dt >= by + S - 10) { py = by + S; vy = 0; og = true; }
        else respawn();
      }
    } else if (t === 3) {
      x.fillStyle = "#ffd60a"; x.fillRect(sx + 2, by + 24, 28, 8);
      if (px + S > sx && px < sx + S && py + S >= by + 20) { vy = -17 * gr; og = false; }
    } else if (t === 4 || t === 5 || t === 8 || t === 10 || t === 11 || t === 12) {
      x.strokeStyle = "#00f5d4"; x.lineWidth = 4; x.strokeRect(sx + 6, T + 10, 20, G - T - 20);
      if (px + S > sx + 6 && px < sx + 26) {
        if (t === 4) md = "s"; else if (t === 5) md = "c"; else if (t === 8) md = "w"; else if (t === 12) md = "u";
        else if (t === 10) gr = -1; else if (t === 11) gr = 1;
      }
    }
  }

  if (isParty) {
    const bossZone = (cx >= 1200 && cx < 3400) || (cx >= 4500 && cx < 7200) || (cx >= 8200 && cx < 10700);
    if (bossZone) {
      const bx = W - 90;
      const by = (T + G) / 2 + Math.sin(now * (0.003 + phase * 0.0015)) * ((G - T) * 0.34);
      const emo = phase === 1 ? "😀" : (phase === 2 ? "😐" : "😡");
      x.fillStyle = phase === 1 ? "#ffd60a" : (phase === 2 ? "#a855f7" : "#ff2a5f");
      x.beginPath(); x.arc(bx, by, 34, 0, Math.PI * 2); x.fill();
      x.font = "32px sans-serif"; x.textAlign = "center"; x.fillText(emo, bx, by + 11); x.textAlign = "left";

      for (let si = shots.length - 1; si >= 0; si--) {
        const sh = shots.at(si); sh.x += 16 * dt;
        x.fillStyle = "#00f5d4"; x.fillRect(sh.x - 10, sh.y - 3, 20, 6);
        if (Math.hypot(sh.x - bx, sh.y - by) < 40) { hits++; shots.splice(si, 1); }
        else if (sh.x > W) shots.splice(si, 1);
      }

      const stepProj = phase === 1 ? 300 : (phase === 2 ? 240 : 195);
      const startW = phase === 1 ? 1300 : (phase === 2 ? 4600 : 8300);
      for (let sw = startW; sw < startW + 2100; sw += stepProj) {
        const d = cx - sw; if (d < 0) continue;
        const projX = bx - d * (1.4 + phase * 0.15);
        if (projX < -30 || projX > W) continue;
        const projY = (T + G) / 2 + Math.sin(sw * 0.015) * ((G - T) * 0.34);
        x.fillStyle = phase === 3 ? "#ff0055" : "#ffd60a";
        x.beginPath(); x.arc(projX, projY, phase === 3 ? 13 : 9, 0, Math.PI * 2); x.fill();
        if (Math.hypot((px + 16) - projX, (py + 16) - projY) < 20) respawn();
      }
    }
  } else if (secLvl.bug) {
    for (let lxW = 650; lxW < totalLen - 250; lxW += 480) {
      const lx = lxW - cx + px;
      if (lx < -30 || lx > W + 30) continue;
      const cycle = (now + lxW) % 1600;
      const active = cycle > 950;
      const fromTop = (lxW / 480) % 2 === 0;
      const y1 = fromTop ? T : (G - (G - T) * 0.56);
      const y2 = fromTop ? (T + (G - T) * 0.56) : G;

      if (!active) {
        x.strokeStyle = "rgba(255, 214, 10, 0.35)"; x.lineWidth = 2;
        x.beginPath(); x.moveTo(lx, y1); x.lineTo(lx, y2); x.stroke();
      } else {
        x.save(); x.shadowColor = "#00f5d4"; x.shadowBlur = 16; x.strokeStyle = "#00f5d4"; x.lineWidth = 5;
        x.beginPath(); x.moveTo(lx, y1);
        for (let zy = y1 + 18; zy < y2; zy += 18) x.lineTo(lx + (Math.random() - 0.5) * 16, zy);
        x.lineTo(lx, y2); x.stroke(); x.restore();
        if (Math.abs((px + 16) - lx) < 15 && py + S > y1 && py < y2) respawn();
      }
    }
  }

  if (cx >= totalLen) {
    if (isParty) {
      Reflect.set(best, "party_3", 100);
      localStorage.setItem("gdo", JSON.stringify(best));
      localStorage.setItem("party_cp", "0");
      alert("👑 ВСЕ 3 БОССА ПОВЕРЖЕНЫ! (3/3) Cyber Phone разблокирован снизу!");
    } else {
      Reflect.set(sBest, secLvl.id, 100);
      localStorage.setItem("gdo_sec", JSON.stringify(sBest));
      alert(secLvl.bug ? "🤬 ELECTROBUG ПОВЕРЖЕН! ТЫ ПРОШЁЛ ВСЕ СЕКРЕТНЫЕ УРОВНИ!" : "⚡ Уровень пройден на 100%!");
    }
    exitGame();
    return;
  }

  x.save(); x.translate(px + 16, py + 16); x.rotate(rot * Math.PI / 180);
  x.fillStyle = isParty ? "#ffd60a" : (secLvl.bug ? "#ff0055" : "#38bdf8");
  x.fillRect(-16, -16, S, S); x.restore();
  raf = requestAnimationFrame(lp);
}
