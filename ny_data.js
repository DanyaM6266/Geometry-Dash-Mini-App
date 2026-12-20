const NY_LEVELS = Array.of(
  {
    id: "ny_1", n: "1. Jingle Dash 🔔", d: "EASY", s: 6.0, l: 2600, c1: "#1a051d", c2: "#093829",
    m: Array.of(Array.of(384,1,0),Array.of(576,2,0),Array.of(608,2,0),Array.of(768,1,0),Array.of(960,3,0),Array.of(1088,2,2),Array.of(1120,2,2),Array.of(1312,1,0),Array.of(1504,4,0),Array.of(1728,2,0),Array.of(1920,2,5),Array.of(2144,5,0),Array.of(2368,1,0))
  },
  {
    id: "ny_2", n: "2. Snowfall Step ❄️", d: "EASY", s: 6.2, l: 2800, c1: "#0a1931", c2: "#004b49",
    m: Array.of(Array.of(352,1,0),Array.of(512,2,0),Array.of(640,2,1),Array.of(768,2,2),Array.of(960,1,0),Array.of(992,1,0),Array.of(1184,7,1),Array.of(1344,2,2),Array.of(1536,13,1),Array.of(1760,3,0),Array.of(1888,2,2),Array.of(2080,1,0),Array.of(2272,2,0),Array.of(2464,1,0),Array.of(2496,1,0))
  },
  {
    id: "ny_3", n: "3. Candy Cane 🍬", d: "NORMAL", s: 6.4, l: 3000, c1: "#330019", c2: "#1a002b",
    m: Array.of(Array.of(384,1,0),Array.of(416,1,0),Array.of(608,3,0),Array.of(736,2,2),Array.of(896,7,2),Array.of(1056,13,1),Array.of(1248,4,0),Array.of(1440,2,0),Array.of(1440,2,1),Array.of(1632,2,5),Array.of(1632,2,6),Array.of(1824,13,3),Array.of(2016,5,0),Array.of(2208,1,0),Array.of(2400,2,0),Array.of(2528,2,1),Array.of(2720,1,0),Array.of(2752,1,0))
  },
  {
    id: "ny_4", n: "4. Frosty Peaks 🏔️", d: "NORMAL", s: 6.6, l: 3200, c1: "#00291c", c2: "#0a1931",
    m: Array.of(Array.of(352,2,0),Array.of(480,2,1),Array.of(608,2,2),Array.of(736,2,3),Array.of(928,13,2),Array.of(1120,10,0),Array.of(1312,6,8),Array.of(1504,6,8),Array.of(1696,11,0),Array.of(1888,1,0),Array.of(1920,1,0),Array.of(2112,7,1),Array.of(2272,2,2),Array.of(2464,8,0),Array.of(2656,13,2),Array.of(2848,5,0),Array.of(3008,1,0))
  },
  {
    id: "ny_5", n: "5. Santa's Workshop 🎅", d: "HARD", s: 6.8, l: 3400, c1: "#330011", c2: "#0a2e22",
    m: Array.of(Array.of(352,1,0),Array.of(384,1,0),Array.of(576,2,0),Array.of(672,7,1),Array.of(768,2,2),Array.of(800,1,3),Array.of(992,10,0),Array.of(1184,6,8),Array.of(1376,11,0),Array.of(1568,8,0),Array.of(1760,2,0),Array.of(1760,2,1),Array.of(1920,2,5),Array.of(1920,2,6),Array.of(2112,13,3),Array.of(2304,5,0),Array.of(2496,3,0),Array.of(2624,7,3),Array.of(2784,2,4),Array.of(2976,1,0),Array.of(3008,1,0),Array.of(3168,13,1))
  },
  {
    id: "ny_6", n: "6. Polar Express 🚂", d: "HARD", s: 7.0, l: 3500, c1: "#10002b", c2: "#240046",
    m: Array.of(Array.of(384,1,0),Array.of(416,1,0),Array.of(576,7,1),Array.of(704,7,2),Array.of(864,2,3),Array.of(1056,4,0),Array.of(1248,13,1),Array.of(1248,13,6),Array.of(1472,13,3),Array.of(1696,5,0),Array.of(1888,1,0),Array.of(1920,1,0),Array.of(2112,3,0),Array.of(2240,10,2),Array.of(2432,6,8),Array.of(2624,11,8),Array.of(2816,13,1),Array.of(3008,2,0),Array.of(3136,2,1),Array.of(3296,1,0),Array.of(3328,1,0))
  },
  {
    id: "ny_7", n: "7. Midnight Fireworks 🎆", d: "HARDER", s: 7.1, l: 3600, c1: "#2b0918", c2: "#091d36",
    m: Array.of(Array.of(352,1,0),Array.of(384,1,0),Array.of(544,3,0),Array.of(672,7,3),Array.of(832,2,4),Array.of(1024,8,0),Array.of(1216,2,0),Array.of(1216,2,1),Array.of(1376,2,5),Array.of(1376,2,6),Array.of(1536,13,3),Array.of(1728,5,0),Array.of(1920,13,1),Array.of(2112,7,1),Array.of(2272,7,2),Array.of(2432,2,3),Array.of(2624,10,0),Array.of(2816,6,8),Array.of(3008,11,0),Array.of(3200,1,0),Array.of(3232,1,0),Array.of(3424,13,1))
  },
  {
    id: "ny_8", n: "8. Ice Citadel 🏰", d: "INSANE", s: 7.2, l: 3800, c1: "#031926", c2: "#004e64",
    m: Array.of(Array.of(352,1,0),Array.of(384,1,0),Array.of(416,1,0),Array.of(608,7,1),Array.of(768,13,1),Array.of(928,3,0),Array.of(1056,10,2),Array.of(1248,6,8),Array.of(1280,6,8),Array.of(1472,11,8),Array.of(1664,4,0),Array.of(1856,13,0),Array.of(1856,13,6),Array.of(2080,13,2),Array.of(2080,13,7),Array.of(2304,8,0),Array.of(2496,2,0),Array.of(2496,2,1),Array.of(2688,2,5),Array.of(2688,2,6),Array.of(2880,5,0),Array.of(3072,7,1),Array.of(3232,2,2),Array.of(3424,1,0),Array.of(3456,1,0),Array.of(3616,13,1))
  },
  {
    id: "ny_9", n: "9. Blizzard Demon ❄️", d: "DEMON", s: 7.4, l: 4000, c1: "#1e002b", c2: "#071e3d",
    m: Array.of(Array.of(352,1,0),Array.of(384,1,0),Array.of(416,1,0),Array.of(608,7,1),Array.of(736,13,0),Array.of(896,10,0),Array.of(1088,6,8),Array.of(1120,6,8),Array.of(1280,11,0),Array.of(1440,4,0),Array.of(1632,13,1),Array.of(1632,13,6),Array.of(1856,13,2),Array.of(1856,13,7),Array.of(2080,8,0),Array.of(2272,2,0),Array.of(2272,2,1),Array.of(2272,2,2),Array.of(2464,2,4),Array.of(2464,2,5),Array.of(2464,2,6),Array.of(2688,5,0),Array.of(2880,3,0),Array.of(3008,7,3),Array.of(3168,7,4),Array.of(3360,1,0),Array.of(3392,1,0),Array.of(3552,13,1),Array.of(3744,1,0),Array.of(3776,1,0))
  },
  {
    id: "ny_10", n: "10. Battle for New Year ⚔️🎄", d: "BOSS", s: 6.9, l: 7600, boss: true, c1: "#1a0010", c2: "#050518",
    m: Array.of(
      Array.of(384,1,0),Array.of(416,1,0),Array.of(608,2,0),Array.of(608,2,1),Array.of(768,3,0),Array.of(928,13,2),
      Array.of(1120,4,0),Array.of(1344,13,1),Array.of(1344,13,7),Array.of(1568,13,4),
      Array.of(1800,4,0),Array.of(2050,1,0),Array.of(2050,6,9),Array.of(2350,2,0),Array.of(2350,2,1),Array.of(2350,1,2),Array.of(2650,6,9),Array.of(2650,6,8),Array.of(2950,1,0),Array.of(2950,1,1),Array.of(3250,13,5),Array.of(3500,1,0),Array.of(3500,6,9),
      Array.of(3600,8,0),Array.of(3850,13,2),Array.of(3850,13,8),Array.of(4150,2,0),Array.of(4150,2,1),Array.of(4150,2,2),Array.of(4450,2,7),Array.of(4450,2,8),Array.of(4450,2,9),Array.of(4700,13,5),
      Array.of(4900,12,0),Array.of(5150,2,0),Array.of(5150,2,1),Array.of(5150,2,2),Array.of(5150,2,7),Array.of(5150,2,8),Array.of(5150,2,9),
      Array.of(5450,13,4),Array.of(5450,13,6),
      Array.of(5750,2,0),Array.of(5750,2,1),Array.of(5750,2,2),Array.of(5750,2,3),Array.of(5750,2,8),Array.of(5750,2,9),
      Array.of(6050,13,2),Array.of(6050,13,7),
      Array.of(6300,5,0)
    )
  }
);

const SKINS = Array.of(
  { id: 0, name: "Classic", req: null, pMode: false, txt: "Базовый", c1: "#ffd60a", c2: "#00f5d4", f: 0 },
  { id: 1, name: "Stereo", req: 0, pMode: false, txt: "Stereo Madness 100%", c1: "#00f5d4", c2: "#0a1931", f: 1 },
  { id: 2, name: "Track", req: 1, pMode: false, txt: "Back On Track 100%", c1: "#9d4edd", c2: "#ffd60a", f: 2 },
  { id: 3, name: "Demon", req: 2, pMode: false, txt: "Clubstep 100%", c1: "#ff2a5f", c2: "#1a0000", f: 3 },
  { id: 4, name: "Snowman ⛄", req: "ny_10", pMode: false, txt: "Battle for New Year 100%", c1: "#ffffff", c2: "#d90429", f: 4 },
  { id: 5, name: "Frost ❄️", req: "ny_3", pMode: false, txt: "Candy Cane 100%", c1: "#00bbf9", c2: "#ffffff", f: 1 },
  { id: 6, name: "Emerald 💎", req: "ny_6", pMode: false, txt: "Polar Express 100%", c1: "#70e000", c2: "#00291c", f: 2 },
  { id: 7, name: "Void 🌀", req: "ny_9", pMode: false, txt: "Blizzard Demon 100%", c1: "#c77dff", c2: "#10002b", f: 3 },
  { id: 8, name: "Boss 😈👑", req: "ny_10", pMode: false, txt: "Battle for New Year 100%", c1: "#9e001c", c2: "#ffd60a", f: 5 }
);

let best = {}, pBest = {}, snd = true, ac = null, curSkin = 0;
try {
  best = JSON.parse(localStorage.getItem("gdo") || "{}");
  pBest = JSON.parse(localStorage.getItem("gdo_p") || "{}");
  curSkin = +localStorage.getItem("gdo_s") || 0;
} catch (e) {}
