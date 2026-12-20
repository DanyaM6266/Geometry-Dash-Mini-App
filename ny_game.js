(function() {
  const mc = document.getElementById("menuSnow"), mctx = mc.getContext("2d");
  let flakes = new Array();
  function rsz() {
    mc.width = innerWidth; mc.height = innerHeight;
    flakes = Array.from({ length: 60 }, () => ({ x: Math.random() * mc.width, y: Math.random() * mc.height, r: 1.2 + Math.random() * 2.8, vy: 0.6 + Math.random() * 1.2, vx: -0.4 + Math.random() * 0.8, a: 0.4 + Math.random() * 0.55 }));
  }
  rsz(); addEventListener("resize", rsz);
  const bulbs = Array.of("#ff2a5f", "#ffd60a", "#00f5d4", "#70e000", "#00bbf9");
  function loop(now) {
    if (document.getElementById("m").style.display !== "none") {
      const W = mc.width, H = mc.height; mctx.clearRect(0, 0, W, H);
      mctx.strokeStyle = "rgba(255,255,255,0.25)"; mctx.lineWidth = 2; mctx.beginPath(); mctx.moveTo(0, 4);
      for (let gx = 0; gx <= W; gx += 40) mctx.quadraticCurveTo(gx + 20, 18, gx + 40, 4);
      mctx.stroke();
      const ph = Math.floor((now || 0) / 450);
      for (let gx = 20; gx < W; gx += 40) {
        const col = bulbs.at((Math.floor(gx / 40) + ph) % bulbs.length);
        mctx.save(); mctx.shadowColor = col; mctx.shadowBlur = 10; mctx.fillStyle = col; mctx.beginPath(); mctx.arc(gx, 12, 4, 0, Math.PI * 2); mctx.fill(); mctx.restore();
      }
      for (const f of flakes) {
        f.y += f.vy; f.x += f.vx; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } if (f.x < 0) f.x = W; if (f.x > W) f.x = 0;
        mctx.fillStyle = "rgba(255,255,255," + f.a + ")"; mctx.beginPath(); mctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); mctx.fill();
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

function unl(s) {
  if (!s || s.req === null) return true;
  if (s.id === 4 && ((Reflect.get(best, 3) || 0) >= 100 || (Reflect.get(best, "ny_10") || 0) >= 100)) return true;
  return (Reflect.get(best, s.req) || 0) >= 100;
}
if (!unl(SKINS.at(curSkin) || SKINS.at(0))) curSkin = 0;

function beep(f, d) {
  if (!snd) return;
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f; g.gain.setValueAtTime(0.05, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
  } catch (e) {}
}

let bgmTimer = null, stepIdx = 0;
function stopBgm() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
function playSynthNote(freq, type, dur, vol, slideTo) {
  if (!snd) return;
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const t = ac.currentTime, osc = ac.createOscillator(), gain = ac.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol, t); gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain); gain.connect(ac.destination); osc.start(t); osc.stop(t + dur);
  } catch (e) {}
}

function startBgm() {
  stopBgm(); if (!snd) return; stepIdx = 0;
  const TRACKS = {
    ny_1: Array.of(659,659,659,0,659,659,659,0,659,784,523,587,659,0,0,0,698,698,698,698,698,659,659,659,659,587,587,659,587,0,784,0),
    ny_2: Array.of(784,0,659,784,988,0,880,0,784,0,740,784,659,0,0,0,784,0,659,784,1046,0,988,0,880,0,784,0,659,0,0,0),
    ny_3: Array.of(392,0,523,0,523,587,523,494,440,0,440,0,440,0,587,0,587,659,587,523,494,0,392,0,659,0,659,698,659,587,523,440),
    ny_4: Array.of(523,659,784,1046,784,659,523,659,587,740,880,1175,880,740,587,740,659,784,988,1318,988,784,659,784,523,0,784,0,1046,0,0,0),
    ny_5: Array.of(784,0,698,659,587,0,523,0,587,0,659,0,523,0,0,0,587,659,698,587,659,0,587,523,494,0,523,0,0,0,0,0),
    ny_6: Array.of(330,330,659,330,392,330,494,330,330,330,659,330,587,494,392,330,294,294,587,294,349,294,440,294,330,392,494,587,659,0,659,0),
    ny_7: Array.of(523,0,659,0,784,0,1046,0,988,784,880,659,784,0,0,0,698,0,880,0,1046,0,1175,0,1046,880,784,659,523,0,0,0),
    ny_8: Array.of(659,587,659,523,659,587,659,523,659,587,659,523,659,587,659,523,784,740,784,659,784,740,784,659,880,784,880,659,880,784,880,659),
    ny_9: Array.of(330,294,330,262,659,587,659,523,330,294,330,262,784,740,784,659,440,392,440,330,880,784,880,659,659,494,523,587,659,0,659,0)
  };
  const bossLead = Array.of(220,220,440,220,247,220,392,220,220,220,494,220,440,392,330,294);
  const waveLead = Array.of(440,880,440,988,440,1046,440,1175,440,1318,1175,1046,988,880,659,587);
  const bassLine = Array.of(110,0,110,110,131,0,131,131,147,0,147,147,165,0,131,98);
  const tempo = (cur && (cur.id === "ny_9" || cur.id === "ny_8" || cur.boss)) ? 100 : 115;

  bgmTimer = setInterval(() => {
    if (!run || !snd) { stopBgm(); return; }
    if (cur && cur.boss) {
      if (cx < 1120) {
        const n = TRACKS.ny_1.at(stepIdx % TRACKS.ny_1.length);
        if (n > 0) playSynthNote(n, "triangle", 0.16, 0.045);
      } else if (cx < 1800) {
        if (stepIdx % 4 === 0) playSynthNote(120, "sine", 0.14, 0.15, 40);
        const n = TRACKS.ny_1.at(stepIdx % TRACKS.ny_1.length);
        if (n > 0) playSynthNote(n, "triangle", 0.16, 0.09);
      } else if (cx < 3600) {
        if (stepIdx % 4 === 0) playSynthNote(145, "sine", 0.16, 0.30, 32);
        if (stepIdx % 8 === 4) playSynthNote(280, "triangle", 0.11, 0.16, 70);
        const b = bassLine.at(stepIdx % bassLine.length);
        if (b > 0) playSynthNote(b, "sawtooth", 0.14, 0.16);
        const m = bossLead.at(stepIdx % bossLead.length);
        if (m > 0) playSynthNote(m, "sawtooth", 0.11, 0.11);
      } else if (cx < 4900) {
        if (stepIdx % 2 === 0) playSynthNote(175, "sine", 0.14, 0.42, 30);
        if (stepIdx % 4 === 2) playSynthNote(340, "square", 0.09, 0.22, 65);
        const b = bassLine.at(stepIdx % bassLine.length);
        if (b > 0) playSynthNote(b * 1.5, "sawtooth", 0.13, 0.22);
        const w = waveLead.at(stepIdx % waveLead.length);
        if (w > 0) playSynthNote(w, "square", 0.10, 0.15);
      } else if (cx < 6300) {
        playSynthNote(stepIdx % 2 === 0 ? 195 : 130, "sawtooth", 0.11, 0.48, 28);
        playSynthNote(stepIdx % 4 === 0 ? 420 : 620, "square", 0.08, 0.26, 55);
        const ufoNotes = Array.of(880, 1175, 659, 1318, 988, 1397, 784, 1568);
        playSynthNote(ufoNotes.at(stepIdx % ufoNotes.length), "sawtooth", 0.09, 0.20);
      } else {
        const winMel = TRACKS.ny_7;
        const n = winMel.at(stepIdx % winMel.length);
        if (n > 0) playSynthNote(n, "triangle", 0.2, 0.12);
      }
      stepIdx++; return;
    }
    if (stepIdx % 4 === 0) playSynthNote(140, "sine", 0.16, 0.25, 32);
    if (stepIdx % 8 === 4) playSynthNote(280, "triangle", 0.11, 0.12, 70);
    const bNote = bassLine.at(stepIdx % bassLine.length);
    if (bNote > 0) playSynthNote(bNote, "sawtooth", 0.14, 0.08);
    const mel = (cur && Reflect.get(TRACKS, cur.id)) || TRACKS.ny_1;
    const wave = (cur && (cur.id === "ny_4" || cur.id === "ny_6" || cur.id === "ny_9")) ? "sawtooth" : "triangle";
    const n = mel.at(stepIdx % mel.length);
    if (n > 0) playSynthNote(n, wave, 0.16, 0.085);
    stepIdx++;
  }, tempo);
}
function toggleSnd() { snd = !snd; document.getElementById("sb").innerText = snd ? "🔊" : "🔇"; if (!snd) stopBgm(); else if (run) startBgm(); }

function drawCube(ctx, sk, S) {
  ctx.fillStyle = sk.c1; ctx.fillRect(-16, -16, S, S); ctx.strokeStyle = sk.c2; ctx.lineWidth = 2; ctx.strokeRect(-15, -15, S - 2, S - 2); ctx.fillStyle = sk.c2;
  if (sk.f === 1) { ctx.fillRect(-11, -7, 22, 6); ctx.fillRect(-6, 4, 12, 4); }
  else if (sk.f === 2) { ctx.fillRect(-10, -9, 7, 7); ctx.fillRect(3, -9, 7, 7); ctx.fillRect(-10, 3, 20, 4); }
  else if (sk.f === 3) { ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(-10, -22); ctx.lineTo(-6, -16); ctx.moveTo(6, -16); ctx.lineTo(10, -22); ctx.lineTo(14, -16); ctx.fill(); ctx.fillRect(-9, -7, 6, 5); ctx.fillRect(3, -7, 6, 5); ctx.fillRect(-8, 4, 16, 4); }
  else if (sk.f === 4) { ctx.fillStyle = "#d90429"; ctx.beginPath(); ctx.moveTo(-15, -16); ctx.lineTo(0, -25); ctx.lineTo(15, -16); ctx.fill(); ctx.fillStyle = "#38b000"; ctx.fillRect(-12, -19, 24, 3); ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.arc(0, -25, 3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#111"; ctx.fillRect(-8, -8, 4, 4); ctx.fillRect(4, -8, 4, 4); ctx.fillStyle = "#ff7b00"; ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(10, -1); ctx.lineTo(0, 2); ctx.fill(); }
  else if (sk.f === 5) { ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.moveTo(-15, -16); ctx.lineTo(-22, -26); ctx.lineTo(-6, -16); ctx.moveTo(15, -16); ctx.lineTo(22, -26); ctx.lineTo(6, -16); ctx.fill(); ctx.fillStyle = "#00f5d4"; ctx.fillRect(-10, -7, 7, 5); ctx.fillRect(3, -7, 7, 5); ctx.fillStyle = "#ffd60a"; ctx.fillRect(-9, 4, 18, 4); }
  else { ctx.fillRect(-9, -8, 6, 6); ctx.fillRect(3, -8, 6, 6); ctx.fillRect(-9, 3, 18, 5); }
}

function drawIcon(ctx, md, sk, S, fire) {
  if (md === "c") drawCube(ctx, sk, S);
  else if (md === "s") {
    if (fire) { ctx.fillStyle = "#ff9e00"; ctx.beginPath(); ctx.moveTo(-16, 2); ctx.lineTo(-27, 6); ctx.lineTo(-16, 10); ctx.fill(); ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(-22, 6); ctx.lineTo(-16, 8); ctx.fill(); }
    ctx.save(); ctx.translate(0, -3); ctx.scale(0.45, 0.45); drawCube(ctx, sk, S); ctx.restore();
    ctx.fillStyle = "rgba(0,245,212,0.28)"; ctx.beginPath(); ctx.arc(1, -3, 9, Math.PI, 0); ctx.fill();
    ctx.fillStyle = sk.c1; ctx.beginPath(); ctx.moveTo(-16, 2); ctx.lineTo(10, 2); ctx.lineTo(20, 7); ctx.lineTo(10, 12); ctx.lineTo(-16, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sk.c2; ctx.fillRect(-14, 12, 26, 3); ctx.fillRect(-18, 0, 4, 13);
  } else if (md === "u") {
    ctx.save(); ctx.translate(0, -4); ctx.scale(0.45, 0.45); drawCube(ctx, sk, S); ctx.restore();
function drawLevelBg(ctx, id, cx, W, G, T, now) {
  ctx.save();
  if (id === "ny_5") {
    const wx = W - ((cx * 0.25) % (W + 320)) + 40;
    ctx.fillStyle = "#3d1e10"; ctx.fillRect(wx, G - 150, 240, 150);
    ctx.fillStyle = "#5c2e18"; ctx.fillRect(wx + 20, G - 180, 32, 45);
    ctx.fillStyle = "#ffd60a"; ctx.shadowColor = "#ff9e00"; ctx.shadowBlur = 15;
    ctx.fillRect(wx + 25, G - 115, 42, 42); ctx.fillRect(wx + 170, G - 115, 42, 42);
    ctx.shadowBlur = 0; ctx.fillStyle = "#8d0801"; ctx.fillRect(wx + 98, G - 85, 44, 85);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(wx - 16, G - 150); ctx.lineTo(wx + 120, G - 215); ctx.lineTo(wx + 256, G - 150); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const gx = wx + 35 + ((now * 0.04 + i * 55) % 180);
      ctx.fillStyle = i % 2 === 0 ? "#ff2a5f" : "#00f5d4"; ctx.fillRect(gx, G - 24, 22, 22);
      ctx.fillStyle = "#ffd60a"; ctx.fillRect(gx + 9, G - 24, 4, 22);
    }
  } else if (id === "ny_6") {
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, G - 48, W, 12);
    for (let bx = -(cx * 0.3) % 70; bx < W; bx += 70) ctx.fillRect(bx, G - 36, 14, 36);
    const tx = ((now * 0.14) % (W + 460)) - 360;
    ctx.fillStyle = "#0f172a"; ctx.fillRect(tx + 240, G - 112, 95, 58); ctx.fillRect(tx + 295, G - 135, 22, 25);
    ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.moveTo(tx + 335, G - 85); ctx.lineTo(tx + 440, G - 115); ctx.lineTo(tx + 440, G - 55); ctx.fill();
    for (let w = 0; w < 3; w++) {
      const vx = tx + w * 78;
      ctx.fillStyle = "#1e1b4b"; ctx.fillRect(vx, G - 102, 70, 48);
      ctx.fillStyle = "#ffd60a"; ctx.fillRect(vx + 10, G - 90, 20, 18); ctx.fillRect(vx + 40, G - 90, 20, 18);
    }
    ctx.fillStyle = "#ff2a5f";
    for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.arc(tx + 20 + k * 42, G - 52, 8, 0, Math.PI * 2); ctx.fill(); }
  } else if (id === "ny_10" && cx >= 6300) {
    ctx.fillStyle = "rgba(5, 5, 16, 0.84)"; ctx.fillRect(14, T + 26, W - 28, 56);
    ctx.strokeStyle = "#ffd60a"; ctx.lineWidth = 2; ctx.strokeRect(14, T + 26, W - 28, 56);
    ctx.textAlign = "center";
    if (cx < 6750) {
      ctx.fillStyle = "#ff2a5f"; ctx.font = "900 16px sans-serif";
      ctx.fillText("Boss killed... You save New Year! ⚔️", W / 2, T + 59);
    } else if (cx < 7200) {
      ctx.fillStyle = "#ffd60a"; ctx.font = "900 13px sans-serif";
      ctx.fillText("Thanks for playing Geometry Dash New Year!", W / 2, T + 49);
      ctx.fillStyle = "#00f5d4"; ctx.font = "bold 13px sans-serif";
      ctx.fillText("You saved winter holiday! 🎄", W / 2, T + 70);
    } else {
      ctx.fillStyle = "#70e000"; ctx.font = "900 22px sans-serif";
      ctx.fillText("Level Complete! 🎉", W / 2, T + 61);
    }
    ctx.textAlign = "left";
    if (cx >= 7100) {
      const ex = W - 130;
      ctx.fillStyle = "#4a2511"; ctx.fillRect(ex - 14, G - 38, 28, 38);
      const tiers = Array.of(Array.of(95, 110, 38), Array.of(78, 165, 95), Array.of(58, 215, 145), Array.of(38, 260, 195));
      for (const tr of tiers) {
        ctx.fillStyle = "#0b5d1e"; ctx.beginPath();
        ctx.moveTo(ex - tr.at(0), G - tr.at(2)); ctx.lineTo(ex, G - tr.at(1)); ctx.lineTo(ex + tr.at(0), G - tr.at(2)); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = "#ffd60a"; ctx.shadowColor = "#ffd60a"; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(ex, G - 268, 12, 0, Math.PI * 2); ctx.fill();
      const cols = Array.of("#ff2a5f", "#00f5d4", "#ffd60a", "#00bbf9");
      for (let b = 0; b < 10; b++) {
        ctx.fillStyle = cols.at((b + Math.floor(now / 300)) % cols.length);
        ctx.beginPath(); ctx.arc(ex - 45 + (b * 23) % 90, G - 55 - b * 18, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ff2a5f"; ctx.fillRect(ex - 65, G - 26, 28, 26);
      ctx.fillStyle = "#00bbf9"; ctx.fillRect(ex + 35, G - 30, 32, 30);
    }
  }
  ctx.restore();
}

function openPartsModal() {
  document.getElementById("pm").style.display = "flex";
  document.getElementById("partsBody").innerHTML =
    '<div class="part-card" style="border-color:#00f5d4"><div style="display:flex;align-items:center;gap:12px"><canvas id="ic_orig" width="60" height="60" style="border-radius:14px;background:#0a1931;border:2px solid #00f5d4;flex-shrink:0"></canvas><div><b style="font-size:17px;color:#ffd60a">1. Geometry Dash 💿</b><div style="font-size:12px;opacity:.85;margin-top:3px">Классические уровни и редактор</div></div></div><button class="btn-big" onclick="location.href=\'index.html\'" style="background:#ffd60a;border-color:#fff;color:#000">Играть ▶</button></div>' +
    '<div class="part-card" style="border-color:#ff2a5f;box-shadow:0 0 15px #ff2a5f44"><div style="display:flex;align-items:center;gap:12px"><canvas id="ic_ny" width="60" height="60" style="border-radius:14px;background:#1a051d;border:2px solid #ff2a5f;flex-shrink:0"></canvas><div><b style="font-size:17px;color:#fff">2. Geometry Dash New Year ❄️</b><div style="font-size:12px;color:#00f5d4;margin-top:3px">✓ Вы сейчас в ней</div></div></div></div>' +
    '<div class="part-card" style="border-color:#ffd60a"><div style="display:flex;align-items:center;gap:12px"><canvas id="ic_pt" width="60" height="60" style="border-radius:14px;background:#3b0764;border:2px solid #ffd60a;flex-shrink:0"></canvas><div><b style="font-size:17px;color:#ffd60a">3. Geometry Party 😈</b><div style="font-size:12px;opacity:.85;margin-top:3px">3 Босса подряд + Cyber Phone 📱 снизу</div></div></div><button class="btn-big" onclick="location.href=\'party.html\'" style="background:#ff2a5f;border-color:#fff;color:#fff">Играть ⚔️</button></div>';
  const c1 = document.getElementById("ic_orig"); if (c1) { const ctx = c1.getContext("2d"); ctx.translate(30, 30); drawCube(ctx, { c1: "#ffd60a", c2: "#00f5d4", f: 0 }, 36); }
  const c2 = document.getElementById("ic_ny"); if (c2) { const ctx = c2.getContext("2d"); ctx.translate(30, 34); drawCube(ctx, { c1: "#00bbf9", c2: "#0a1931", f: 4 }, 34); }
  const c3 = document.getElementById("ic_pt"); if (c3) { const ctx = c3.getContext("2d"); ctx.translate(30, 34); drawCube(ctx, { c1: "#9e001c", c2: "#ffd60a", f: 5 }, 34); }
}

function openSkins() {
  document.getElementById("sm").style.display = "flex";
  document.getElementById("sg").innerHTML = SKINS.map(s => {
    const ok = unl(s), col = ok ? '#00f5d4' : '#ffd60a';
    return '<div class="scard ' + (curSkin === s.id ? 'act ' : '') + (ok ? '' : 'lck') + '" onclick="selSkin(' + s.id + ')"><canvas id="sc_' + s.id + '" width="52" height="52"></canvas><b>' + s.name + '</b><div style="font-size:11px;color:' + col + '">' + (ok ? (curSkin === s.id ? '✓ Выбран' : 'Доступен') : '🔒 ' + s.txt) + '</div></div>';
  }).join("");
  SKINS.forEach(s => { const cv = document.getElementById("sc_" + s.id); if (cv) { const ct = cv.getContext("2d"); ct.translate(26, 30); drawIcon(ct, "c", s, 32, false); } });
}
function selSkin(id) { if (!unl(SKINS.at(id))) return; curSkin = id; try { localStorage.setItem("gdo_s", id); } catch (e) {} openSkins(); }

function countNyPassed() { return NY_LEVELS.filter(v => !v.boss && (Reflect.get(best, v.id) || 0) >= 100).length; }

function dm() {
  const el = document.getElementById("ll"), passed = countNyPassed();
  el.innerHTML = NY_LEVELS.map(x => {
    const d1 = (Reflect.get(best, x.id) || 0) >= 100 ? '👑' : '', d2 = (Reflect.get(pBest, x.id) || 0) >= 100 ? '💎' : '';
    const locked = x.boss && passed < 5, cls = x.boss ? 'lvl boss-lvl' : 'lvl';
    const sub = locked ? ('🔒 Пройди 5 уровней чтобы открыть (' + passed + '/5)') : ('Обычный: ' + (Reflect.get(best, x.id) || 0) + '% • Практика: ' + (Reflect.get(pBest, x.id) || 0) + '%');
    return '<div class="' + cls + '" style="' + (locked ? 'opacity:0.65' : '') + '" onclick="go(\'' + x.id + '\')"><div><b>' + x.n + ' ' + d1 + d2 + '</b><div style="font-size:12px;opacity:.85;margin-top:4px">' + sub + '</div></div><span class="tag">' + (locked ? '🔒 5 LVL' : x.d) + '</span></div>';
  }).join("");
}

const c = document.getElementById("c"), x = c.getContext("2d");
let cur = null, run = false, raf = 0, lastT = 0, hld = false, orb = false, att = 1, px = 85, py = 0, vy = 0, rot = 0, md = "c", gr = 1, og = false, cx = 0, tr = new Array(), bg1 = "", bg2 = "", ln = "#ff2a5f";
let prac = false, cps = new Array(), autoT = 0, shots = new Array(), bossHits = 0;
let snow = Array.from({ length: 32 }, () => ({ x: Math.random() * 900, y: Math.random() * 800, r: 1.5 + Math.random() * 2.5, v: 0.8 + Math.random() * 1.5 }));

function togglePrac() {
  prac = !prac; cps = new Array(); autoT = 0; const b = document.getElementById("prb");
  b.style.background = prac ? "#38b000" : "#0009"; b.style.color = prac ? "#fff" : "#38b000";
  document.getElementById("pf").style.background = prac ? "#70e000" : "#00f5d4";
  document.getElementById("pbtns").style.display = prac ? "flex" : "none"; att = 1; rst(true);
}
function addCp(m) { if (prac && run) { cps.push({ cx, py, vy, rot, md, gr, og, bg1, bg2, ln, bossHits }); if (m) beep(950, 0.08); } }
function delCp() { if (cps.length) { cps.pop(); beep(300, 0.08); } }
function go(id) {
  cur = NY_LEVELS.find(v => v.id === id); if (!cur) return;
  const passed = countNyPassed();
  if (cur.boss && passed < 5) { alert("🔒 Чтобы открыть финальный баттл с Боссом, пройди любые 5 уровней на 100%! (Сейчас: " + passed + "/5)"); return; }
  if (raf) cancelAnimationFrame(raf);
  prac = false; cps = new Array(); att = 1; lastT = 0;
  document.getElementById("prb").style.background = "#0009"; document.getElementById("prb").style.color = "#38b000";
  document.getElementById("pf").style.background = "#00f5d4"; document.getElementById("pbtns").style.display = "none";
  document.getElementById("m").style.display = "none"; document.getElementById("gw").style.display = "block";
  c.width = innerWidth; c.height = innerHeight; rst(true); run = true; raf = requestAnimationFrame(lp);
}
        if (isSawShot) {
          drawSaw(x, projX - 16, shotY - 16, 32, now * 0.015);
          if (Math.hypot((px + 16) - projX, (py + 16) - shotY) < 22) die();
        } else {
          x.save(); x.shadowColor = "#ff2a5f"; x.shadowBlur = 12; x.fillStyle = "#ff2a5f";
          x.beginPath(); x.arc(projX, shotY, 10, 0, Math.PI * 2); x.fill();
          x.fillStyle = "#ffd60a"; x.beginPath(); x.arc(projX, shotY, 5, 0, Math.PI * 2); x.fill();
          x.restore();
          if (Math.hypot((px + 16) - projX, (py + 16) - shotY) < 20) die();
        }
      }
  
if (cx >= cur.l) {
    stopBgm();
    if (prac) { Reflect.set(pBest, cur.id, 100); try { localStorage.setItem("gdo_p", JSON.stringify(pBest)); } catch (e) {} alert("💎 Практика 100%!"); }
    else { Reflect.set(best, cur.id, 100); try { localStorage.setItem("gdo", JSON.stringify(best)); } catch (e) {} alert(cur.boss ? "Thanks for playing Geometry Dash New Year! You saved winter holiday! 🎄" : "🎉 100%!"); }
    exit(); return;
  }
  x.save(); x.translate(px + 16, py + 16); x.rotate(rot * Math.PI / 180); drawIcon(x, md, sk, S, hld); x.restore();
  raf = requestAnimationFrame(lp);
}
function openPartsModal() {
  document.getElementById("pm").style.display = "flex";
  document.getElementById("partsBody").innerHTML =
    '<div class="part-card" style="border-color:#00f5d4"><div style="display:flex;align-items:center;gap:12px"><canvas id="ic_orig" width="60" height="60" style="border-radius:14px;background:#0a1931;border:2px solid #00f5d4;flex-shrink:0"></canvas><div><b style="font-size:17px;color:#ffd60a">1. Geometry Dash 💿</b><div style="font-size:12px;opacity:.85;margin-top:3px">Классические уровни и редактор</div></div></div><button class="btn-big" onclick="location.href=\'index.html\'" style="background:#ffd60a;border-color:#fff;color:#000">Играть ▶</button></div>' +
    '<div class="part-card" style="border-color:#ff2a5f;box-shadow:0 0 15px #ff2a5f44"><div style="display:flex;align-items:center;gap:12px"><canvas id="ic_ny" width="60" height="60" style="border-radius:14px;background:#1a051d;border:2px solid #ff2a5f;flex-shrink:0"></canvas><div><b style="font-size:17px;color:#fff">2. Geometry Dash New Year ❄️</b><div style="font-size:12px;color:#00f5d4;margin-top:3px">✓ Вы сейчас в ней</div></div></div></div>' +
    '<div class="part-card" style="border-color:#ffd60a"><div style="display:flex;align-items:center;gap:12px"><canvas id="ic_pt" width="60" height="60" style="border-radius:14px;background:#3b0764;border:2px solid #ffd60a;flex-shrink:0"></canvas><div><b style="font-size:17px;color:#ffd60a">3. Geometry Party 😈</b><div style="font-size:12px;opacity:.85;margin-top:3px">3 Босса подряд + Cyber Phone 📱 снизу</div></div></div><button class="btn-big" onclick="location.href=\'party.html\'" style="background:#ff2a5f;border-color:#fff;color:#fff">Играть ⚔️</button></div>';
  const c1 = document.getElementById("ic_orig"); if (c1) { const ctx = c1.getContext("2d"); ctx.translate(30, 30); drawCube(ctx, { c1: "#ffd60a", c2: "#00f5d4", f: 0 }, 36); }
  const c2 = document.getElementById("ic_ny"); if (c2) { const ctx = c2.getContext("2d"); ctx.translate(30, 34); drawCube(ctx, { c1: "#00bbf9", c2: "#0a1931", f: 4 }, 34); }
  const c3 = document.getElementById("ic_pt"); if (c3) { const ctx = c3.getContext("2d"); ctx.translate(30, 34); drawCube(ctx, { c1: "#9e001c", c2: "#ffd60a", f: 5 }, 34); }
}

function openSkins() {
  document.getElementById("sm").style.display = "flex";
  document.getElementById("sg").innerHTML = SKINS.map(s => {
    const ok = unl(s), col = ok ? '#00f5d4' : '#ffd60a';
    return '<div class="scard ' + (curSkin === s.id ? 'act ' : '') + (ok ? '' : 'lck') + '" onclick="selSkin(' + s.id + ')"><canvas id="sc_' + s.id + '" width="52" height="52"></canvas><b>' + s.name + '</b><div style="font-size:11px;color:' + col + '">' + (ok ? (curSkin === s.id ? '✓ Выбран' : 'Доступен') : '🔒 ' + s.txt) + '</div></div>';
  }).join("");
  SKINS.forEach(s => { const cv = document.getElementById("sc_" + s.id); if (cv) { const ct = cv.getContext("2d"); ct.translate(26, 30); drawIcon(ct, "c", s, 32, false); } });
}
function selSkin(id) { if (!unl(SKINS.at(id))) return; curSkin = id; try { localStorage.setItem("gdo_s", id); } catch (e) {} openSkins(); }

const c = document.getElementById("c"), x = c.getContext("2d");
let cur = null, run = false, raf = 0, lastT = 0, hld = false, orb = false, att = 1, px = 85, py = 0, vy = 0, rot = 0, md = "c", gr = 1, og = false, cx = 0, tr = new Array(), bg1 = "", bg2 = "", ln = "#ff2a5f";
let prac = false, cps = new Array(), autoT = 0, shots = new Array(), bossHits = 0;
let snow = Array.from({ length: 32 }, () => ({ x: Math.random() * 900, y: Math.random() * 800, r: 1.5 + Math.random() * 2.5, v: 0.8 + Math.random() * 1.5 }));

function togglePrac() {
  prac = !prac; cps = new Array(); autoT = 0; const b = document.getElementById("prb");
  b.style.background = prac ? "#38b000" : "#0009"; b.style.color = prac ? "#fff" : "#38b000";
  document.getElementById("pf").style.background = prac ? "#70e000" : "#00f5d4";
  document.getElementById("pbtns").style.display = prac ? "flex" : "none"; att = 1; rst(true);
}
function addCp(m) { if (prac && run) { cps.push({ cx, py, vy, rot, md, gr, og, bg1, bg2, ln, bossHits }); if (m) beep(950, 0.08); } }
function delCp() { if (cps.length) { cps.pop(); beep(300, 0.08); } }
function go(id) {
  cur = NY_LEVELS.find(v => v.id === id); if (!cur) return;
  const passed = NY_LEVELS.filter(v => !v.boss && (Reflect.get(best, v.id) || 0) >= 100).length;
  if (cur.boss && passed < 5) { alert("🔒 Чтобы открыть финальный баттл с Боссом, пройди любые 5 уровней на 100%! (Сейчас: " + passed + "/5)"); return; }
  if (raf) cancelAnimationFrame(raf);
  prac = false; cps = new Array(); att = 1; lastT = 0;
  document.getElementById("prb").style.background = "#0009"; document.getElementById("prb").style.color = "#38b000";
  document.getElementById("pf").style.background = "#00f5d4"; document.getElementById("pbtns").style.display = "none";
  document.getElementById("m").style.display = "none"; document.getElementById("gw").style.display = "block";
  c.width = innerWidth; c.height = innerHeight; rst(true); run = true; raf = requestAnimationFrame(lp);
}
function exit() { stopBgm(); run = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } document.getElementById("gw").style.display = "none"; document.getElementById("m").style.display = "flex"; dm(); }
function rst(full) {
  px = 85; tr = new Array(); shots = new Array(); autoT = 0;
  if (!full && prac && cps.length) { const cp = cps.at(-1); cx = cp.cx; py = cp.py; vy = cp.vy; rot = cp.rot; md = cp.md; gr = cp.gr; og = cp.og; bg1 = cp.bg1; bg2 = cp.bg2; ln = cp.ln; bossHits = cp.bossHits || 0; }
  else { py = c.height - 142; vy = 0; rot = 0; md = "c"; gr = 1; og = true; cx = 0; bossHits = 0; bg1 = cur.c1; bg2 = cur.c2; ln = "#ff2a5f"; startBgm(); }
}
function die() { beep(100, 0.2); att++; rst(false); }
onpointerdown = e => {
  if (run && e.target.tagName !== "BUTTON") {
    hld = true; orb = true;
    if (md === "c" && og) { vy = -13.2 * gr; og = false; beep(520, 0.08); }
    else if (md === "u") { vy = -9.6 * gr; shots.push({ x: px + 28, y: py + 16 }); beep(980, 0.05); }
  }
};
onpointerup = () => { hld = false; orb = false; };
function drawLevelBg(ctx, id, cx, W, G, T, now) {
  ctx.save();
  if (id === "ny_5") {
    const wx = W - ((cx * 0.25) % (W + 320)) + 40;
    ctx.fillStyle = "#3d1e10"; ctx.fillRect(wx, G - 150, 240, 150);
    ctx.fillStyle = "#5c2e18"; ctx.fillRect(wx + 20, G - 180, 32, 45);
    ctx.fillStyle = "#ffd60a"; ctx.shadowColor = "#ff9e00"; ctx.shadowBlur = 15;
    ctx.fillRect(wx + 25, G - 115, 42, 42); ctx.fillRect(wx + 170, G - 115, 42, 42);
    ctx.shadowBlur = 0; ctx.fillStyle = "#8d0801"; ctx.fillRect(wx + 98, G - 85, 44, 85);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(wx - 16, G - 150); ctx.lineTo(wx + 120, G - 215); ctx.lineTo(wx + 256, G - 150); ctx.closePath(); ctx.fill();
  } else if (id === "ny_6") {
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, G - 48, W, 12);
    const tx = ((now * 0.14) % (W + 460)) - 360;
    ctx.fillStyle = "#0f172a"; ctx.fillRect(tx + 240, G - 112, 95, 58); ctx.fillRect(tx + 295, G - 135, 22, 25);
    for (let w = 0; w < 3; w++) { const vx = tx + w * 78; ctx.fillStyle = "#1e1b4b"; ctx.fillRect(vx, G - 102, 70, 48); ctx.fillStyle = "#ffd60a"; ctx.fillRect(vx + 10, G - 90, 20, 18); }
  } else if (id === "ny_10" && cx >= 6300) {
    ctx.fillStyle = "rgba(5, 5, 16, 0.84)"; ctx.fillRect(14, T + 26, W - 28, 56);
    ctx.strokeStyle = "#ffd60a"; ctx.lineWidth = 2; ctx.strokeRect(14, T + 26, W - 28, 56);
    ctx.textAlign = "center";
    if (cx < 6750) { ctx.fillStyle = "#ff2a5f"; ctx.font = "900 16px sans-serif"; ctx.fillText("Boss killed... You save New Year! ⚔️", W / 2, T + 59); }
    else if (cx < 7200) { ctx.fillStyle = "#ffd60a"; ctx.font = "900 13px sans-serif"; ctx.fillText("Thanks for playing Geometry Dash New Year!", W / 2, T + 49); ctx.fillStyle = "#00f5d4"; ctx.fillText("You saved winter holiday! 🎄", W / 2, T + 70); }
    else { ctx.fillStyle = "#70e000"; ctx.font = "900 22px sans-serif"; ctx.fillText("Level Complete! 🎉", W / 2, T + 61); }
    ctx.textAlign = "left";
    if (cx >= 7100) {
      const ex = W - 130; ctx.fillStyle = "#4a2511"; ctx.fillRect(ex - 14, G - 38, 28, 38);
      for (const tr of Array.of(Array.of(95,110,38),Array.of(78,165,95),Array.of(58,215,145),Array.of(38,260,195))) { ctx.fillStyle = "#0b5d1e"; ctx.beginPath(); ctx.moveTo(ex - tr.at(0), G - tr.at(2)); ctx.lineTo(ex, G - tr.at(1)); ctx.lineTo(ex + tr.at(0), G - tr.at(2)); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.arc(ex, G - 268, 12, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function lp(now) {
  if (!run) return;
  const dt = lastT ? Math.min(1.5, (now - lastT) / 16.67) : 1; lastT = now;
  const W = c.width, H = c.height, G = H - 110, T = 45, S = 32, sk = SKINS.at(curSkin) || SKINS.at(0);
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg1); g.addColorStop(1, bg2); x.fillStyle = g; x.fillRect(0, 0, W, H);
  drawLevelBg(x, cur.id, cx, W, G, T, now);
  x.fillStyle = "rgba(255,255,255,0.5)";
  for (const s of snow) { s.y += s.v * dt; s.x -= 0.6 * dt; if (s.y > G) { s.y = T; s.x = Math.random() * W; } if (s.x < 0) s.x = W; x.beginPath(); x.arc(s.x, s.y, s.r, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = "#05050d"; x.fillRect(0, G, W, 110); x.fillRect(0, 0, W, T); x.strokeStyle = ln; x.lineWidth = 3; x.beginPath(); x.moveTo(0, G); x.lineTo(W, G); x.moveTo(0, T); x.lineTo(W, T); x.stroke();
  const step = cur.s * 0.92 * dt; cx += step;
  if (prac) { autoT += dt; if (autoT >= 150 && (og || md !== "c")) { addCp(false); autoT = 0; } }
  let p = Math.min(100, Math.floor(cx / cur.l * 100)); document.getElementById("pf").style.width = p + "%"; document.getElementById("pc").innerText = p + "%";
  if (prac) { if (p > (Reflect.get(pBest, cur.id) || 0)) { Reflect.set(pBest, cur.id, p); try { localStorage.setItem("gdo_p", JSON.stringify(pBest)); } catch (e) {} } }
  else { if (p > (Reflect.get(best, cur.id) || 0)) { Reflect.set(best, cur.id, p); try { localStorage.setItem("gdo", JSON.stringify(best)); } catch (e) {} } }

  if (md === "c") {
    if (hld && og) { vy = -13.2 * gr; og = false; beep(520, 0.08); }
    vy += 0.78 * gr * dt; py += vy * dt;
    if (gr === 1 && py >= G - S) { py = G - S; vy = 0; og = true; rot = Math.round(rot / 90) * 90; }
    else if (gr === -1 && py <= T) { py = T; vy = 0; og = true; rot = Math.round(rot / 90) * 90; }
    else { og = false; rot += 6 * gr * dt; }
  } else if (md === "s") {
    vy += (hld ? -0.68 : 0.58) * dt; vy = Math.max(-8, Math.min(8, vy)); py += vy * dt; rot = vy * 3;
    if (py >= G - S) { py = G - S; vy = 0; } if (py <= T) { py = T; vy = 0; }
  } else if (md === "u") {
    vy += 0.56 * gr * dt; vy = Math.max(-10, Math.min(9, vy)); py += vy * dt; rot = vy * 1.8;
    if (py >= G - S) { py = G - S; vy = 0; } if (py <= T) { py = T; vy = 0; }
  } else {
    vy = (hld ? -cur.s * 0.9 : cur.s * 0.9); py += vy * dt; rot = hld ? -45 : 45;
    if (py > G - S) py = G - S; if (py < T) py = T;
    tr.push({ x: px + 16, y: py + 16 }); if (tr.length > 22) tr.shift();
  }
  if (md === "w" && tr.length > 1) { x.strokeStyle = sk.c1; x.lineWidth = 5; x.beginPath(); tr.forEach((pt, i) => { pt.x -= step; i === 0 ? x.moveTo(pt.x, pt.y) : x.lineTo(pt.x, pt.y); }); x.stroke(); }
  for (const cp of cps) { const dx = cp.cx - cx + px + 16; if (dx > -30 && dx < W + 30) drawDiamond(x, dx, cp.py + 16); }

  const mapArr = Array.isArray(cur.m) ? cur.m : new Array();
  for (let i = 0; i < mapArr.length; i++) {
    const item = mapArr.at(i); if (!Array.isArray(item)) continue;
    const ox = item.at(0), t = item.at(1), oy = item.at(2), sx = ox - cx + px; if (sx < -50 || sx > W + 50) continue; const by = G - S - oy * S;
    if (t === 1) { x.fillStyle = "#ff2a5f"; x.beginPath(); x.moveTo(sx, by + S); x.lineTo(sx + 16, by + 4); x.lineTo(sx + S, by + S); x.fill(); if (px + 25 > sx + 6 && px + 7 < sx + 26 && py + 28 > by + 10 && py + 6 < by + S) die(); }
    else if (t === 6) { x.fillStyle = "#ff2a5f"; x.beginPath(); x.moveTo(sx, by); x.lineTo(sx + 16, by + 28); x.lineTo(sx + S, by); x.fill(); if (px + 25 > sx + 6 && px + 7 < sx + 26 && py + 26 > by && py + 4 < by + 22) die(); }
    else if (t === 13) { drawSaw(x, sx, by, S, now * 0.008); if (Math.hypot((px + 16) - (sx + 16), (py + 16) - (by + 16)) < 26) die(); }
    else if (t === 2) { x.fillStyle = "#0f172a"; x.fillRect(sx, by, S, S); x.strokeStyle = ln; x.strokeRect(sx, by, S, S); if (px + 28 > sx && px + 4 < sx + S && py + S > by && py < by + S) { if ((md === "c" || md === "u") && gr === 1 && py + S - vy * dt <= by + 10) { py = by - S; vy = 0; og = true; rot = Math.round(rot / 90) * 90; } else if ((md === "c" || md === "u") && gr === -1 && py - vy * dt >= by + S - 10) { py = by + S; vy = 0; og = true; rot = Math.round(rot / 90) * 90; } else die(); } }
    else if (t === 3) { x.fillStyle = "#ffd60a"; x.fillRect(sx + 2, by + 24, 28, 8); if (px + S > sx && px < sx + S && py + S >= by + 20 && py < by + S) { vy = -17.2 * gr; og = false; beep(780, 0.1); } }
    else if (t === 7) { x.strokeStyle = "#ffd60a"; x.lineWidth = 3; x.beginPath(); x.arc(sx + 16, by + 16, 13, 0, Math.PI * 2); x.stroke(); if (orb && px + S > sx - 6 && px < sx + S + 6 && py + S > by - 6 && py < by + S + 6) { vy = -13.8 * gr; og = false; orb = false; beep(880, 0.1); } }
    else if (t === 4 || t === 5 || t === 8 || t === 10 || t === 11 || t === 12) { drawPortal(x, sx, T, G, t); if (px + S > sx + 6 && px < sx + 26) { if (t === 4) md = "s"; else if (t === 5) md = "c"; else if (t === 12) md = "u"; else if (t === 8) { if (md !== "w") { md = "w"; tr = new Array(); if (py >= G - S - 4) py = G - S - 16; if (py <= T + 4) py = T + 16; } } else if (t === 10) gr = -1; else if (t === 11) gr = 1; } }
  }

  if (cur.boss && cx >= 1800) {
    const bx = W - 95, ultra = cx >= 4900, rage = cx >= 3600, bossDead = bossHits >= 18 || cx >= 6300;
    if (cx >= 6300 && bossHits < 18) die();
    const by = (T + G) / 2 + Math.sin(now * (ultra ? 0.0075 : (rage ? 0.0055 : 0.0035))) * ((G - T) * 0.34) + (bossDead ? Math.max(0, (cx - Math.min(cx, 6280)) * 3.8) : 0);
    const hp = bossDead ? 0 : Math.max(0, Math.ceil(100 - (bossHits / 18) * 100));
    if (!bossDead) { x.fillStyle = "#000a"; x.fillRect(W / 2 - 90, T + 10, 180, 12); x.fillStyle = ultra ? "#ff0055" : "#ffd60a"; x.fillRect(W / 2 - 88, T + 12, 176 * (hp / 100), 8); x.fillStyle = "#fff"; x.font = "bold 11px sans-serif"; x.fillText(ultra ? ("🛸 СТРЕЛЯЙ! HP: " + hp + "%") : ("❄️ БОСС: " + hp + "%"), W / 2 - 88, T + 34); }
    for (let si = shots.length - 1; si >= 0; si--) { const sh = shots.at(si); sh.x += 16 * dt; x.fillStyle = "#00f5d4"; x.fillRect(sh.x - 10, sh.y - 3, 20, 6); if (!bossDead && Math.hypot(sh.x - bx, sh.y - by) < 42) { bossHits++; shots.splice(si, 1); beep(1200, 0.06); } else if (sh.x > W + 20) shots.splice(si, 1); }
    if (by < G + 70) { x.save(); x.translate(bx, by); if (bossDead) x.rotate(now * 0.01); x.fillStyle = bossDead ? "#334155" : (ultra ? "#780000" : "#0f172a"); x.strokeStyle = "#ffd60a"; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 34, 0, Math.PI * 2); x.fill(); x.stroke(); x.fillStyle = "#ffd60a"; x.beginPath(); x.moveTo(-22, -24); x.lineTo(-36, -46); x.lineTo(-8, -32); x.moveTo(22, -24); x.lineTo(36, -46); x.lineTo(8, -32); x.fill(); x.fillStyle = "#00f5d4"; x.fillRect(-16, -8, 10, 7); x.fillRect(6, -8, 10, 7); x.restore(); }
    if (!bossDead) {
      const shotStep = ultra ? 195 : (rage ? 210 : 260);
      for (let sxW = Math.ceil(1900 / shotStep) * shotStep; sxW < 6220; sxW += shotStep) {
        const d = cx - sxW; if (d < 0) continue; const isSaw = sxW >= 4900, projX = bx - d * (isSaw ? 1.75 : 1.5); if (projX < -30 || projX > W + 30) continue;
        const shotY = (T + G) / 2 + Math.sin(sxW * 0.015) * ((G - T) * 0.34);
        if (isSaw) { drawSaw(x, projX - 16, shotY - 16, 32, now * 0.015); if (Math.hypot((px + 16) - projX, (py + 16) - shotY) < 22) die(); }

function dm() {
  const el = document.getElementById("ll");
  const passed = NY_LEVELS.filter(v => !v.boss && (Reflect.get(best, v.id) || 0) >= 100).length;
  el.innerHTML = NY_LEVELS.map(x => {
    const d1 = (Reflect.get(best, x.id) || 0) >= 100 ? '👑' : '';
    const d2 = (Reflect.get(pBest, x.id) || 0) >= 100 ? '💎' : '';
    const locked = x.boss && passed < 5;
    const cls = x.boss ? 'lvl boss-lvl' : 'lvl';
    const sub = locked
      ? ('🔒 Пройди 5 уровней чтобы открыть (' + passed + '/5)')
      : ('Обычный: ' + (Reflect.get(best, x.id) || 0) + '% • Практика: ' + (Reflect.get(pBest, x.id) || 0) + '%');
    return '<div class="' + cls + '" style="' + (locked ? 'opacity:0.65' : '') + '" onclick="go(\'' + x.id + '\')">' +
      '<div><b>' + x.n + ' ' + d1 + d2 + '</b><div style="font-size:12px;opacity:.85;margin-top:4px">' + sub + '</div></div>' +
      '<span class="tag">' + (locked ? '🔒 5 LVL' : x.d) + '</span></div>';
  }).join("");
}
dm()
}
dm();
  
