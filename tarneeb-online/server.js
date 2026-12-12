<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Italy — Mobile & Timed Online Table</title>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
<script src="https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js"></script>
<style>
:root {
  --bg: #0b0e14;
  --surf: rgba(22, 28, 38, 0.72);
  --ink: #f8fafc;
  --mut: #94a3b8;
  --line: rgba(255, 255, 255, 0.14);
  --us: #f5b942;
  --us-glow: rgba(245, 185, 66, 0.45);
  --them: #60a5fa;
  --them-glow: rgba(96, 165, 250, 0.45);
  --red: #e11d48;
  --acc: #f5b942;
  --acc-hover: #fbbf24;
  --accink: #0f172a;
  --felt-light: #137a52;
  --felt-mid: #0b5337;
  --felt-dark: #052e1e;
  --rail-light: #475569;
  --rail-mid: #1e293b;
  --rail-dark: #090d16;
  --gold-light: #fef08a;
  --gold-mid: #d97706;
  --gold-dark: #78350f;
  color-scheme: dark;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}

/* Table Theme Presets */
body[data-theme="royal-emerald"] {
  --felt-light: #158057;
  --felt-mid: #0b5337;
  --felt-dark: #052e1e;
  --rail-light: #475569;
  --rail-mid: #1e293b;
  --rail-dark: #090d16;
  --gold-light: #fef08a;
  --gold-mid: #d97706;
  --gold-dark: #78350f;
}

body[data-theme="midnight-sapphire"] {
  --felt-light: #1d4ed8;
  --felt-mid: #1e3a8a;
  --felt-dark: #091534;
  --rail-light: #334155;
  --rail-mid: #0f172a;
  --rail-dark: #04070d;
  --gold-light: #bae6fd;
  --gold-mid: #0284c7;
  --gold-dark: #0c4a6e;
}

body[data-theme="crimson-velvet"] {
  --felt-light: #9f1239;
  --felt-mid: #680b25;
  --felt-dark: #2c0310;
  --rail-light: #57534e;
  --rail-mid: #292524;
  --rail-dark: #0c0a09;
  --gold-light: #fde68a;
  --gold-mid: #b45309;
  --gold-dark: #451a03;
}

body[data-theme="obsidian-gold"] {
  --felt-light: #27272a;
  --felt-mid: #18181b;
  --felt-dark: #070709;
  --rail-light: #713f12;
  --rail-mid: #422006;
  --rail-dark: #140801;
  --gold-light: #fef9c3;
  --gold-mid: #eab308;
  --gold-dark: #713f12;
}

html { scroll-padding-top: env(safe-area-inset-top, 0px); }

body {
  margin: 0;
  background: radial-gradient(circle at 50% 0%, #172336 0%, var(--bg) 75%) fixed, var(--bg);
  color: var(--ink);
  font: 15px/1.45 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}

body::before {
  content: "";
  position: fixed;
  inset: -25%;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.22), transparent 42%),
    radial-gradient(circle at 82% 28%, rgba(245, 185, 66, 0.18), transparent 40%),
    radial-gradient(circle at 50% 90%, rgba(59, 130, 246, 0.18), transparent 45%);
  filter: blur(40px);
}

[hidden] { display: none !important; }

.app {
  max-width: 540px;
  margin: 0 auto;
  overflow-x: hidden;
  position: relative;
}

/* ---- Glassmorphism Panels ---- */
header, .dia, #info, .dock, #panel, .helpbox, .lobby, .tbar {
  background: linear-gradient(145deg, rgba(30, 41, 59, 0.72), rgba(15, 23, 42, 0.85));
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid var(--line);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

/* ---- Header ---- */
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  box-sizing: border-box;
  padding: 0 16px;
  gap: 10px;
  border-width: 0 0 1px 0;
  border-radius: 0 0 16px 16px;
}

h1 {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 19px;
  font-weight: 800;
  margin: 0 auto 0 0;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  background: linear-gradient(135deg, #fff6d6 0%, #f5b942 60%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 10px rgba(245, 185, 66, 0.25);
}

.tgt {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--mut);
  font-size: 12px;
  font-weight: 600;
}

/* ---- Buttons & Inputs ---- */
button {
  font: 700 15px 'Plus Jakarta Sans', system-ui, sans-serif;
  min-width: 48px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
  color: var(--accink);
  cursor: pointer;
  box-shadow: 0 4px 0 #b45309, 0 8px 18px rgba(0, 0, 0, 0.4);
  transition: transform 0.1s ease, box-shadow 0.1s ease, filter 0.15s ease;
}

button:hover:not(:disabled) {
  filter: brightness(1.06);
}

button:active:not(:disabled) {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #b45309, 0 3px 8px rgba(0, 0, 0, 0.4);
}

button.ghost {
  background: rgba(255, 255, 255, 0.06);
  color: var(--ink);
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

button.ghost:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.12);
}

button.sui {
  background: linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%);
  color: #0f172a;
  font-size: 26px;
  border-color: #fff;
  box-shadow: 0 4px 0 #94a3b8, 0 8px 16px rgba(0, 0, 0, 0.45);
}

button.sui.red { color: var(--red); }

button.seg {
  min-height: 30px;
  min-width: 42px;
  padding: 0 10px;
  font-size: 13px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--mut);
  border-color: rgba(255, 255, 255, 0.15);
  box-shadow: none;
}

button.seg.on {
  background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
  color: var(--accink);
  border-color: #fcd34d;
  box-shadow: 0 2px 8px rgba(245, 158, 11, 0.4);
}

button:disabled { opacity: 0.55; cursor: not-allowed; }
button:focus-visible, .card:focus-visible, .tchip:focus-visible { outline: 3px solid var(--us); outline-offset: 2px; }

.btns { display: flex; flex-wrap: wrap; gap: 10px; }

/* ---- Help Modal ---- */
.help { margin: 0; padding: 0; border: 0; position: relative; }
.help summary {
  list-style: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--us);
  font-weight: 800;
  transition: background 0.15s;
}
.help summary:hover { background: rgba(255, 255, 255, 0.15); }
.help summary::-webkit-details-marker { display: none; }

.helpbox {
  position: absolute;
  right: 0;
  top: 42px;
  width: min(340px, 88vw);
  border-radius: 16px;
  padding: 12px 16px;
  z-index: 60;
  font-size: 13px;
  color: var(--ink);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.75);
}
.helpbox ul { margin: 0; padding-left: 18px; }
.helpbox li { margin: 6px 0; color: #cbd5e1; }

/* ---- Advance Table Switcher Bar ---- */
.tbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 8px 14px 0;
  padding: 6px 10px;
  border-radius: 14px;
  flex: none;
}

.tbar-label {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--mut);
  white-space: nowrap;
}

.tchips {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
}
.tchips::-webkit-scrollbar { display: none; }

.tchip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  min-width: unset;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(9, 13, 22, 0.55);
  color: #e2e8f0;
  font: 700 11.5px/1 'Plus Jakarta Sans', sans-serif;
  box-shadow: none;
  white-space: nowrap;
}
.tchip:hover:not(:disabled) {
  transform: none;
  box-shadow: none;
  background: rgba(255, 255, 255, 0.12);
}
.tchip:active:not(:disabled) {
  transform: scale(0.97);
  box-shadow: none;
}
.tchip.active {
  background: rgba(245, 185, 66, 0.18);
  border-color: var(--us);
  color: #fff6d6;
  box-shadow: 0 0 12px rgba(245, 185, 66, 0.25);
}

.tswatch {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.6);
  flex: none;
}
.sw-emerald { background: radial-gradient(circle at 35% 30%, #34d399, #065f46); }
.sw-sapphire { background: radial-gradient(circle at 35% 30%, #60a5fa, #1e3a8a); }
.sw-crimson { background: radial-gradient(circle at 35% 30%, #fb7185, #881337); }
.sw-obsidian { background: radial-gradient(circle at 35% 30%, #facc15, #18181b); }

/* ---- Lobby ---- */
.lobby {
  border-radius: 20px;
  padding: 22px;
  margin: 14px 14px 18px;
}
.lobby h2 {
  font-family: 'Cinzel', serif;
  margin: 0 0 6px;
  font-size: 22px;
  color: var(--us);
  letter-spacing: 0.06em;
}
.lobby p { color: var(--mut); margin: 4px 0 14px; font-size: 14px; }
.lobby label { display: block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--mut); margin: 12px 0 6px; }

input {
  font: 600 15px 'Plus Jakarta Sans', sans-serif;
  min-height: 46px;
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(9, 13, 22, 0.65);
  color: var(--ink);
  padding: 0 14px;
  min-width: 0;
  transition: border-color 0.15s, box-shadow 0.15s;
}
input:focus {
  outline: none;
  border-color: var(--us);
  box-shadow: 0 0 0 3px rgba(245, 185, 66, 0.2);
}
#nick { width: 100%; }
.join { display: flex; gap: 10px; margin-top: 14px; }
.join input { flex: 1; text-transform: uppercase; letter-spacing: 2px; }
#lmsg { margin-top: 14px; font-size: 14px; color: #e2e8f0; }
.code { font-size: 24px; letter-spacing: 4px; color: var(--us); }
.seats { margin: 12px 0; display: flex; flex-direction: column; gap: 8px; }
.seatrow {
  display: flex;
  justify-content: space-between;
  background: rgba(9, 13, 22, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 10px 14px;
}
.seatrow span { color: var(--mut); }

/* ---- In-Game Layout ---- */
body.ingame { overflow: hidden; height: 100dvh; }
#game {
  display: flex;
  flex-direction: column;
  height: calc(100dvh - 52px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
  min-height: 520px;
}

/* ---- Top HUD ---- */
.top {
  display: grid;
  grid-template-columns: 124px 1fr 68px;
  gap: 8px;
  align-items: start;
  padding: 18px 14px 0;
  flex: none;
}

.dia {
  position: relative;
  width: 124px;
  height: 94px;
  border-radius: 20px;
  box-sizing: border-box;
}

.dia .p {
  position: absolute;
  min-width: 36px;
  height: 26px;
  padding: 0 7px;
  box-sizing: border-box;
  border-radius: 10px;
  background: rgba(9, 13, 22, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.22);
  font: 800 14px 'Plus Jakarta Sans', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
}

.p.us { color: var(--us); border-color: rgba(245, 185, 66, 0.45); }
.p.th { color: var(--them); border-color: rgba(96, 165, 250, 0.45); }

.dx {
  position: absolute;
  top: -12px;
  right: -12px;
  z-index: 5;
  font: 800 11px/1.35 'Plus Jakarta Sans', sans-serif;
  font-style: normal;
  padding: 1px 6px;
  border-radius: 8px;
  color: #fff;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.65);
  animation: pop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.dx.gain { background: #10b981; }
.dx.loss { background: #ef4444; }
@keyframes pop { from { transform: scale(0.3); opacity: 0; } to { transform: none; opacity: 1; } }

.p.t { top: -4px; left: 50%; transform: translateX(-50%); }
.p.b { bottom: -4px; left: 50%; transform: translateX(-50%); }
.p.l { left: -4px; top: 50%; transform: translateY(-50%); }
.p.r { right: -4px; top: 50%; transform: translateY(-50%); }

.dia .mid {
  position: absolute;
  left: 38px;
  right: 38px;
  top: 25px;
  bottom: 25px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}
.mid div { display: flex; justify-content: center; align-items: baseline; }
.mid small, .trumpbox small, #contract, .lg { display: none; }
.mid b { font: 800 15px/1.1 'Plus Jakarta Sans', sans-serif; font-variant-numeric: tabular-nums; }
#us { color: var(--us); }
#them { color: var(--them); }

.trumpbox { display: flex; flex-direction: column; align-items: center; justify-self: end; }
.tcard {
  width: 50px;
  height: 64px;
  border-radius: 11px;
  background: linear-gradient(155deg, #ffffff 0%, #f1f5f9 65%, #cbd5e1 100%);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  line-height: 1;
  box-shadow: 0 2px 0 #94a3b8, 0 8px 18px rgba(0, 0, 0, 0.55), inset 0 1px 0 #fff;
  border: 1px solid rgba(255, 255, 255, 0.8);
}
.tcard.empty {
  background: rgba(15, 23, 42, 0.45);
  border: 1.5px dashed rgba(255, 255, 255, 0.25);
  color: var(--mut);
  box-shadow: none;
  font-size: 20px;
}
.r { color: var(--red); }

/* ---- Advance Rectangular Casino Table ---- */
.arenawrap {
  flex: 1 1 0;
  min-height: 0;
  margin: 0 10px;
  padding-top: 22px;
  box-sizing: border-box;
  container-type: size;
  display: flex;
  justify-content: center;
  align-items: center;
}

.arena {
  position: relative;
  flex: none;
  margin: 0;
  width: min(96vw, 490px);
  height: min(74vw, 355px);
  width: min(100cqw, calc(100cqh * 1.24));
  height: min(100cqh, calc(100cqw * 0.8));
  perspective: 1100px;
  --tw: clamp(38px, 7.6dvh, 60px);
}

/* Under-table ambient glow & shadow */
.arena::before {
  content: "";
  position: absolute;
  left: 6%;
  right: 6%;
  bottom: -12px;
  height: 38px;
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.85), transparent 74%);
  filter: blur(11px);
}

.arena::after {
  content: "";
  position: absolute;
  inset: 14% 12% -6%;
  border-radius: 36px;
  background: radial-gradient(circle at 50% 60%, var(--felt-light), transparent 72%);
  opacity: 0.24;
  filter: blur(24px);
  pointer-events: none;
  z-index: 0;
}

/* Sculpted Rectangular Outer Rail */
.frame {
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 13px;
  border-radius: 34px;
  background:
    linear-gradient(145deg, var(--rail-light) 0%, var(--rail-mid) 46%, var(--rail-dark) 100%);
  outline: 1.5px dashed rgba(255, 240, 170, 0.44);
  outline-offset: -6px;
  box-shadow:
    0 2px 0 #05070a,
    0 6px 0 #05070a,
    0 10px 0 #030406,
    0 32px 54px rgba(0, 0, 0, 0.85),
    inset 0 2px 3px rgba(255, 255, 255, 0.28),
    inset 0 -4px 8px rgba(0, 0, 0, 0.85);
  transform: rotateX(13deg);
  transform-origin: 50% 100%;
  transform-style: preserve-3d;
  transition: background 0.35s ease, box-shadow 0.35s ease;
}

/* Cushioned Rectangular Felt Surface + Brass Pinstripe + Center Box */
.board2 {
  position: relative;
  height: 100%;
  border-radius: 24px;
  background:
    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(-45deg, rgba(0, 0, 0, 0.07) 0 1px, transparent 1px 3px),
    linear-gradient(90deg, transparent 0 49.6%, rgba(255, 245, 200, 0.06) 50%, transparent 50.4% 100%),
    linear-gradient(180deg, transparent 0 49.6%, rgba(255, 245, 200, 0.06) 50%, transparent 50.4% 100%),
    radial-gradient(ellipse at 50% 34%, var(--felt-light) 0%, var(--felt-mid) 58%, var(--felt-dark) 100%);
  box-shadow:
    inset 0 0 0 2.5px var(--gold-mid),
    inset 0 0 0 5.5px rgba(0, 0, 0, 0.5),
    inset 0 0 64px rgba(0, 0, 0, 0.74);
  transition: background 0.35s ease, box-shadow 0.35s ease;
}

/* Inner Rectangular Gold Trim & Subtle Dealer Crest */
.board2::before {
  content: "";
  position: absolute;
  inset: 12px;
  border-radius: 17px;
  border: 1px solid rgba(255, 240, 170, 0.42);
  box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.35);
  pointer-events: none;
}

.board2::after {
  content: "ITALIA";
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-family: 'Cinzel', Georgia, serif;
  font-size: clamp(11px, 2.1cqw, 16px);
  font-weight: 800;
  letter-spacing: 0.32em;
  color: rgba(255, 245, 200, 0.14);
  pointer-events: none;
  user-select: none;
}

.board2 .trick { z-index: 1; }

/* ---- Corner Metallic Studs & Bottom Rail Marker ---- */
.cn {
  position: absolute;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 28%, var(--gold-light), var(--gold-mid) 62%, var(--gold-dark));
  border: 2px solid rgba(15, 23, 42, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  font: normal 13px/1 'Plus Jakarta Sans', sans-serif;
  color: #160c02;
  z-index: 2;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.7), inset 0 2px 3px rgba(255, 255, 255, 0.75);
  transition: background 0.35s ease;
}
.cn.tl { left: -12px; top: -12px; }
.cn.tr { right: -12px; top: -12px; }
.cn.bl { left: -12px; bottom: -12px; }
.cn.br { right: -12px; bottom: -12px; }
.cn.bc { left: 50%; bottom: -13px; transform: translateX(-50%); }

/* ---- Trick Slots on Rectangular Felt ---- */
.trick { position: absolute; inset: 0; }
.trick > div {
  position: absolute;
  border-radius: 9px;
}
.trick > div:empty {
  width: var(--tw);
  height: calc(var(--tw) * 1.44);
  border: 1px dashed rgba(255, 255, 255, 0.16);
  background: rgba(0, 0, 0, 0.14);
  box-sizing: border-box;
}
.s2 { top: 8%; left: 50%; transform: translateX(-50%); }
.s0 { bottom: 8%; left: 50%; transform: translateX(-50%); }
.s1 { left: 10%; top: 50%; transform: translateY(-50%); }
.s3 { right: 10%; top: 50%; transform: translateY(-50%); }

.trick .card {
  --cw: var(--tw);
  height: calc(var(--tw) * 1.44);
  font-size: calc(var(--tw) * 0.38);
  box-shadow: 0 2px 0 #cbd5e1, 0 4px 0 #94a3b8, 0 14px 22px rgba(0, 0, 0, 0.75);
}
.trick .card i { font-size: calc(var(--tw) * 0.31); }
.trick .card u { font-size: calc(var(--tw) * 0.62); }

/* ---- Opponent Seats ---- */
.seat {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 86px;
  z-index: 3;
}
.s-t { top: -62px; left: 50%; transform: translateX(-50%); }
.s-l { left: -6px; top: calc(50% - 52px); }
.s-r { right: -6px; top: calc(50% - 52px); }

.fan { position: absolute; left: 50%; top: 27px; width: 0; height: 0; }
.fan i {
  position: absolute;
  width: 30px;
  height: 46px;
  left: -15px;
  bottom: 0;
  border-radius: 6px;
  transform-origin: 50% 100%;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.6);
}
.fan.navy i { background: linear-gradient(160deg, #1e293b, #0f172a); border: 1.5px solid #f5b942; }
.fan.red i { background: linear-gradient(160deg, #9f1239, #e11d48); border: 1.5px solid #fecdd3; }

.av {
  position: relative;
  z-index: 1;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  box-sizing: border-box;
  background: radial-gradient(circle at 35% 25%, #334155, #0f172a 75%);
  border: 2.5px solid var(--c, #64748b);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.65);
  transition: transform 0.2s, box-shadow 0.2s;
}
.av svg { width: 100%; height: 100%; border-radius: 50%; }
.av.us { --c: var(--us); }
.av.th { --c: var(--them); }

/* Circular 15-second online turn timer around the active player's avatar */
.av .turn-ring {
  position: absolute;
  inset: -6px;
  z-index: 2;
  border-radius: 50%;
  background: conic-gradient(#f5b942 calc(var(--turn-progress, 100) * 1%), rgba(148,163,184,.18) 0);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px));
  mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px));
  filter: drop-shadow(0 0 4px rgba(245,185,66,.65));
  pointer-events: none;
}
.av .turn-seconds {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  color: #fff7d6;
  font: 800 10px/1 'Plus Jakarta Sans', sans-serif;
  text-shadow: 0 1px 4px #000;
  pointer-events: none;
}
.av.on {
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.2), 0 0 20px 6px var(--c);
}
.av::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 22%, rgba(255, 255, 255, 0.35), transparent 48%);
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .av.on { animation: bob 1.3s ease-in-out infinite; }
  @keyframes bob { 50% { transform: translateY(-4px); } }
}

.dd {
  position: absolute;
  right: -6px;
  top: -6px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fde047, #d97706);
  color: #0f172a;
  font: 800 11px/20px 'Plus Jakarta Sans', sans-serif;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
  border: 1px solid #fff;
}

.pill {
  position: relative;
  z-index: 1;
  margin-top: 4px;
  max-width: 104px;
  padding: 2px 9px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.85);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  color: #f8fafc;
  font: 700 11px/1.3 'Plus Jakarta Sans', sans-serif;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
}

.bdg { position: relative; z-index: 1; display: flex; gap: 4px; margin-top: 3px; }
.bdg b, .bdg span {
  background: rgba(9, 13, 22, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  border-radius: 7px;
  padding: 0 7px;
  font: 800 12px/1.4 'Plus Jakarta Sans', sans-serif;
}

.seat em, #mest {
  font-style: normal;
  color: var(--us);
  font: 700 11px 'Plus Jakarta Sans', sans-serif;
  min-height: 14px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}

/* ---- Status Banner & Action Modal ---- */
#info {
  margin: 6px 14px 3px;
  padding: 6px 12px;
  min-height: 0;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  color: #e2e8f0;
  flex: none;
  line-height: 1.35;
  text-align: center;
}

#panel {
  position: absolute;
  left: 10%;
  right: 10%;
  top: 24%;
  z-index: 12;
  padding: 14px;
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.94), rgba(9, 13, 22, 0.96));
  border: 1px solid rgba(245, 185, 66, 0.55);
  border-radius: 16px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.85), 0 0 25px rgba(245, 185, 66, 0.15);
  text-align: center;
}
#panel:empty { display: none; }
#panel p { margin: 0 0 10px; font-size: 13.5px; color: #f8fafc; font-weight: 600; }
#panel .btns { justify-content: center; }
#panel button { min-height: 40px; min-width: 42px; padding: 0 13px; font-size: 15px; }

/* ---- Playing Cards & Hand ---- */
.card {
  --cw: 64px;
  width: var(--cw);
  height: 92px;
  position: relative;
  box-sizing: border-box;
  background: linear-gradient(155deg, #ffffff 0%, #f8fafc 60%, #e2e8f0 100%);
  color: #0f172a;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 0 #cbd5e1, 0 4px 0 #94a3b8, 0 10px 18px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 5px 5px 4px 6px;
  font: 800 24px/1 'Plus Jakarta Sans', system-ui, sans-serif;
  letter-spacing: -1px;
  flex: none;
  user-select: none;
}
.card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background: linear-gradient(120deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 40%);
  pointer-events: none;
}
.card i { font-style: normal; font-size: 20px; line-height: 1; margin-top: 2px; letter-spacing: 0; }
.card u { position: absolute; right: 6px; bottom: 5px; text-decoration: none; font-size: 40px; line-height: 1; letter-spacing: 0; }
.card.red { color: var(--red); }

#hand {
  --hw: clamp(52px, 10.2dvh, 76px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0 0;
  min-height: 0;
  flex: none;
}
#hand .row { display: flex; justify-content: center; }
#hand .row + .row { margin-top: calc(var(--hw) * -0.68); }
#hand .card {
  --cw: var(--hw);
  height: calc(var(--hw) * 1.44);
  font-size: calc(var(--hw) * 0.4);
  transform: rotate(var(--r, 0deg)) translateY(var(--y, 0px));
  transform-origin: 50% 120%;
}
#hand .card i { font-size: calc(var(--hw) * 0.33); }
#hand .card u { font-size: calc(var(--hw) * 0.7); }
#hand .card + .card { margin-left: calc(-1 * (var(--cw) - min(42px, (100vw - 28px - var(--cw)) / 6))); }

#hand .card:nth-child(1) { --r: -6deg; }
#hand .card:nth-child(2) { --r: -4deg; }
#hand .card:nth-child(3) { --r: -2deg; }
#hand .card:nth-child(5) { --r: 2deg; }
#hand .card:nth-child(6) { --r: 4deg; }
#hand .card:nth-child(7) { --r: 6deg; }

#hand .ok {
  cursor: pointer;
  --y: -13px;
  border-color: #fde047;
  box-shadow: 0 2px 0 #cbd5e1, 0 4px 0 #94a3b8, 0 14px 24px rgba(0, 0, 0, 0.7), 0 0 14px rgba(245, 185, 66, 0.35);
}
#hand .ok:hover {
  --y: -20px;
}
#hand .no { filter: brightness(0.58) saturate(0.8); }
#hand.dealing .nw { visibility: hidden; }

/* ---- Bottom Dock ---- */
.dock {
  display: flex;
  align-items: center;
  gap: 14px;
  border-radius: 22px 22px 0 0;
  border-width: 1px 0 0 0;
  padding: 9px 16px;
  margin-top: 4px;
  flex: none;
}
.mine { display: flex; flex-direction: row; align-items: center; gap: 10px; }
.mine .av { width: 46px; height: 46px; }
.mine .pill { margin: 0; font-size: 12px; }
.mecol { flex: 1; text-align: right; }

.tricks {
  display: flex;
  border-radius: 12px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  height: 38px;
  font: 700 14px 'Plus Jakarta Sans', sans-serif;
}
.tricks span { flex: 1; display: flex; align-items: center; justify-content: center; color: #cbd5e1; }
.tricks b {
  width: 44%;
  background: rgba(9, 13, 22, 0.65);
  color: var(--us);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 800;
}


/* ---- Online Quick Chat & Invite Bar ---- */
.qchat-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin: 4px 14px 2px;
  padding: 4px 8px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  flex: none;
}
.qchat-btns {
  display: flex;
  align-items: center;
  gap: 5px;
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
}
.qchat-btns::-webkit-scrollbar { display: none; }
.qbtn {
  min-height: 26px;
  min-width: unset;
  padding: 0 9px;
  border-radius: 999px;
  font: 700 11px/1 'Plus Jakarta Sans', sans-serif;
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: none;
  white-space: nowrap;
}
.qbtn:hover:not(:disabled) {
  background: rgba(245, 185, 66, 0.2);
  border-color: var(--us);
  color: #fff6d6;
  transform: none;
  box-shadow: none;
}
.qbtn:active:not(:disabled) {
  transform: scale(0.96);
  box-shadow: none;
}
.cbubble {
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(15, 23, 42, 0.95);
  color: #fff6d6;
  border: 1px solid var(--us);
  border-radius: 999px;
  padding: 2px 9px;
  font: 700 10.5px/1.3 'Plus Jakarta Sans', sans-serif;
  white-space: nowrap;
  z-index: 15;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.65);
  pointer-events: none;
  animation: pop 0.25s ease-out;
}
.inv-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.inv-btn {
  min-height: 36px;
  padding: 0 12px;
  font-size: 12.5px;
  border-radius: 10px;
}


/* ---- Turn Countdown Badge ---- */
.tbadge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 999px;
  font: 800 11.5px/1.2 'Plus Jakarta Sans', sans-serif;
  background: rgba(245, 185, 66, 0.16);
  border: 1px solid rgba(245, 185, 66, 0.5);
  color: #fde68a;
  margin-left: 6px;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
}
.tbadge.warn {
  background: rgba(225, 29, 72, 0.22);
  border-color: #fb7185;
  color: #fecdd3;
  animation: pulseWarn 0.7s ease-in-out infinite alternate;
}
@keyframes pulseWarn {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}

/* ---- Mobile / Phone Responsive Scaling ---- */
@media (max-width: 480px) {
  .app {
    max-width: 100%;
  }
  header {
    height: 48px;
    padding: 0 10px;
    gap: 6px;
  }
  h1 {
    font-size: 16px;
    letter-spacing: 0.14em;
  }
  .tgt {
    font-size: 11px;
    gap: 4px;
  }
  button.seg {
    min-height: 26px;
    min-width: 34px;
    padding: 0 7px;
    font-size: 11.5px;
  }
  .tbar {
    margin: 6px 10px 0;
    padding: 5px 8px;
    gap: 6px;
  }
  .tchip {
    min-height: 26px;
    padding: 0 7px;
    font-size: 10.5px;
    gap: 4px;
  }
  .lobby {
    margin: 10px 10px 14px;
    padding: 16px;
    border-radius: 16px;
  }
  .lobby h2 {
    font-size: 19px;
  }
  .top {
    grid-template-columns: 104px 1fr 56px;
    padding: 16px 10px 0;
    gap: 6px;
  }
  .dia {
    width: 104px;
    height: 82px;
    border-radius: 16px;
  }
  .dia .p {
    min-width: 30px;
    height: 22px;
    font-size: 12px;
    padding: 0 5px;
  }
  .dia .mid {
    left: 30px;
    right: 30px;
    top: 20px;
    bottom: 20px;
  }
  .dia .mid b {
    font-size: 13.5px;
  }
  .tcard {
    width: 42px;
    height: 56px;
    font-size: 26px;
  }
  #game {
    height: calc(100dvh - 48px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
    min-height: 460px;
  }
  .arenawrap {
    margin: 0 6px;
    padding-top: 14px;
  }
  .arena {
    width: min(96vw, calc(100cqh * 1.18));
    height: min(100cqh, calc(96vw * 0.78));
    --tw: clamp(32px, 6.6dvh, 52px);
  }
  .seat {
    width: 72px;
  }
  .s-t {
    top: -50px;
  }
  .s-l {
    left: -8px;
    top: calc(50% - 42px);
  }
  .s-r {
    right: -8px;
    top: calc(50% - 42px);
  }
  .av {
    width: 44px;
    height: 44px;
  }
  .pill {
    max-width: 82px;
    font-size: 10px;
    padding: 1px 6px;
  }
  .bdg b, .bdg span {
    font-size: 10.5px;
    padding: 0 5px;
  }
  #info {
    margin: 4px 10px 2px;
    padding: 5px 8px;
    font-size: 11.5px;
  }
  .qchat-bar {
    margin: 3px 10px 2px;
    padding: 3px 6px;
  }
  .qbtn {
    min-height: 24px;
    padding: 0 7px;
    font-size: 10px;
  }
  #hand {
    --hw: clamp(44px, 8.8dvh, 66px);
    padding: 8px 0 0;
  }
  #hand .card + .card {
    margin-left: calc(-1 * (var(--cw) - min(34px, (100vw - 16px - var(--cw)) / 6)));
  }
  .dock {
    padding: 7px 12px;
    gap: 10px;
    border-radius: 18px 18px 0 0;
  }
  .mine .av {
    width: 40px;
    height: 40px;
  }
  .tricks {
    height: 34px;
    font-size: 12.5px;
  }
  .tricks b {
    font-size: 15px;
  }
}

@media (max-height: 660px) {
  .arenawrap {
    padding-top: 10px;
  }
  .arena {
    --tw: clamp(30px, 6.2dvh, 48px);
  }
  #hand {
    --hw: clamp(42px, 8.2dvh, 62px);
    padding-top: 6px;
  }
  .dock {
    padding: 6px 12px;
  }
}


/* ---- Single-Page Viewport Fit & Mobile Clear-Card Layout ---- */
body {
  --zscale: 1;
}
body[data-zoom="115"] {
  --zscale: 1.15;
}
body[data-zoom="130"] {
  --zscale: 1.30;
}

body.ingame {
  height: 100dvh;
  max-height: 100dvh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
body.ingame .app {
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
body.ingame header {
  flex: none;
  height: 42px;
  padding: 0 8px;
  gap: 5px;
}
body.ingame h1 {
  font-size: 15px;
  letter-spacing: 0.12em;
}
#bZoom {
  background: rgba(245, 185, 66, 0.16);
  color: #fde68a;
  border-color: rgba(245, 185, 66, 0.5);
  font-weight: 800;
  white-space: nowrap;
}
body.ingame .tbar {
  flex: none;
  margin: 3px 8px 0;
  padding: 3px 8px;
}
body.ingame .tchip {
  min-height: 23px;
  padding: 0 7px;
  font-size: 10.5px;
}
body.ingame #game {
  flex: 1 1 auto;
  min-height: 0;
  height: auto;
  max-height: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
/* Compact floating top HUD so it does NOT squeeze the table height */
body.ingame .top {
  flex: none;
  grid-template-columns: 92px 1fr 56px;
  gap: 4px;
  padding: 6px 8px 0;
  margin-bottom: -14px;
  position: relative;
  z-index: 6;
  pointer-events: none;
}
body.ingame .top > * {
  pointer-events: auto;
}
body.ingame .dia {
  width: 92px;
  height: 66px;
  border-radius: 14px;
}
body.ingame .dia .p {
  min-width: 26px;
  height: 19px;
  font-size: 11px;
  padding: 0 4px;
}
body.ingame .dia .mid {
  left: 25px;
  right: 25px;
  top: 15px;
  bottom: 15px;
}
body.ingame .dia .mid b {
  font-size: 12.5px;
}
body.ingame .tcard {
  width: 36px;
  height: 46px;
  font-size: 22px;
}
body.ingame .trump-sub {
  font-size: 9px;
  margin-top: 2px;
}
body.ingame .stash-card {
  width: 32px;
  height: 44px;
  font-size: 11px;
}
body.ingame .arenawrap {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0 4px;
  padding-top: 28px;
  container-type: size;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: visible;
}
body.ingame .arena {
  width: min(94vw, calc(100cqh * 1.28), 500px);
  height: min(96cqh, calc(94vw * 0.78), 330px);
  --tw: calc(clamp(44px, min(8.6dvh, 11.8vw), 68px) * var(--zscale));
}
body.ingame .frame {
  padding: 10px;
  border-radius: 28px;
  transform: rotateX(9deg);
}
/* Keep opponent avatars & fans compact and anchored to the outer edges so played cards in center are 100% visible */
body.ingame .seat {
  width: 58px;
  pointer-events: none;
}
body.ingame .fan {
  top: 19px;
  transform: scale(0.76);
}
body.ingame .s-t {
  top: -38px;
}
body.ingame .s-l {
  left: -12px;
  top: calc(50% - 34px);
}
body.ingame .s-r {
  right: -12px;
  top: calc(50% - 34px);
}
body.ingame .av {
  width: 34px;
  height: 34px;
}
body.ingame .dd {
  width: 16px;
  height: 16px;
  font-size: 9.5px;
  line-height: 16px;
}
body.ingame .pill {
  max-width: 66px;
  font-size: 9px;
  padding: 1px 5px;
  margin-top: 2px;
}
body.ingame .bdg {
  margin-top: 2px;
}
body.ingame .bdg b, body.ingame .bdg span {
  font-size: 9.5px;
  padding: 0 4px;
}
/* Clear 4-player card slots around table center with high-contrast badge showing who played */
body.ingame .trick > div {
  z-index: 4;
}
body.ingame .s2 { top: 6%; left: 50%; transform: translateX(-50%); }
body.ingame .s0 { bottom: 6%; left: 50%; transform: translateX(-50%); }
body.ingame .s1 { left: 17%; top: 50%; transform: translateY(-50%); }
body.ingame .s3 { right: 17%; top: 50%; transform: translateY(-50%); }

body.ingame .trick .card {
  box-shadow: 0 2px 0 #cbd5e1, 0 4px 0 #94a3b8, 0 10px 20px rgba(0, 0, 0, 0.85);
  border: 1.5px solid #ffffff;
}
body.ingame #info {
  flex: none;
  margin: 3px 8px 2px;
  padding: 4px 8px;
  font-size: 11.5px;
  line-height: 1.25;
}
body.ingame .qchat-bar {
  flex: none;
  margin: 2px 8px;
  padding: 2px 6px;
}
body.ingame .qbtn {
  min-height: 22px;
  padding: 0 7px;
  font-size: 10px;
}
body.ingame #hand {
  flex: none;
  --hw: calc(clamp(54px, min(10.8dvh, 14.8vw), 82px) * var(--zscale));
  padding: 8px 0 0;
}
body.ingame #hand .card + .card {
  margin-left: calc(-1 * (var(--cw) - min(36px, (100vw - 14px - var(--cw)) / 6)));
}
body.ingame .dock {
  flex: none;
  margin-top: 3px;
  padding: 5px 10px calc(5px + env(safe-area-inset-bottom, 0px));
  gap: 8px;
  border-radius: 16px 16px 0 0;
}
body.ingame .mine .av {
  width: 34px;
  height: 34px;
}
body.ingame .tricks {
  height: 30px;
  font-size: 12px;
}
body.ingame .tricks b {
  font-size: 14px;
}

/* ---- Dealer Animation ---- */
.dlr {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.dlr svg { width: 104px; height: 122px; filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.65)); }
#deck { position: relative; width: 72px; height: 52px; margin-top: -20px; }
.back {
  width: 36px;
  height: 50px;
  border-radius: 6px;
  border: 1.5px solid #f5b942;
  box-sizing: border-box;
  background: repeating-linear-gradient(45deg, #1e293b 0 4px, #334155 4px 8px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
}
#deck .back { position: absolute; top: 0; }
#hl { left: 6px; }
#hr { right: 6px; }
.fly { position: fixed; z-index: 50; pointer-events: none; }

@media (prefers-reduced-motion: no-preference) {
  body::before { animation: drift 20s ease-in-out infinite alternate; }
  @keyframes drift { to { transform: translate(4%, 3%) scale(1.08); } }
  #hand .card { transition: transform 0.14s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.14s; }
  #panel { animation: glassin 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
  @keyframes glassin { from { opacity: 0; transform: translateY(10px) scale(0.95); } }
}

/* ---- Hidden Trump & Secret Trump Card ---- */
.tcard.secret {
  background: linear-gradient(155deg, #1e293b 0%, #0f172a 100%);
  border: 1.5px solid rgba(245, 185, 66, 0.65);
  color: var(--us);
  font-size: 22px;
}
.trump-sub {
  margin-top: 3px;
  font-size: 10px;
  font-weight: 700;
  color: #fde68a;
  text-align: center;
  max-width: 78px;
  line-height: 1.2;
}
#hand .card.secret-trump {
  border-color: #f59e0b;
  box-shadow: 0 2px 0 #b45309, 0 0 0 2px rgba(245, 158, 11, 0.45), 0 12px 20px rgba(0, 0, 0, 0.7);
}
#hand .card.secret-trump::after {
  content: "TRUMP";
  position: absolute;
  top: 4px;
  right: 4px;
  font-size: 7.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  background: rgba(15, 23, 42, 0.88);
  color: #fcd34d;
  padding: 1px 4px;
  border-radius: 4px;
}
.act-strip {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 2px 14px 2px;
  flex: none;
}
.act-strip button {
  min-height: 28px;
  min-width: unset;
  padding: 0 10px;
  font-size: 11.5px;
  border-radius: 9px;
}


.stash-slot {
  margin-top: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.stash-card {
  width: 38px;
  height: 54px;
  border-radius: 7px;
  border: 1.5px dashed rgba(245, 185, 66, 0.55);
  background: linear-gradient(155deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font: 800 12px/1 'Plus Jakarta Sans', sans-serif;
  color: #fde68a;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.65);
}
.stash-card.faceup {
  background: linear-gradient(155deg, #ffffff 0%, #f1f5f9 100%);
  color: #0f172a;
  border: 1px solid #fde047;
}
.stash-card.faceup.red { color: var(--red); }
.stash-lbl {
  font-size: 9px;
  font-weight: 800;
  color: #fde68a;
  letter-spacing: 0.03em;
}


/* Full-Screen Red Warning Vibe on Trump Reveal Request */
body.trump-red-alert::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 45;
  pointer-events: none;
  background: radial-gradient(circle at 50% 50%, rgba(225, 29, 72, 0.14) 25%, rgba(190, 18, 60, 0.44) 100%);
  box-shadow: inset 0 0 90px rgba(244, 63, 94, 0.72), inset 0 0 28px rgba(254, 205, 211, 0.35);
  animation: redVibePulse 1.1s ease-in-out infinite alternate;
}
@keyframes redVibePulse {
  from { opacity: 0.65; }
  to { opacity: 1; }
}
body.trump-red-alert #info {
  border-color: rgba(251, 113, 133, 0.9);
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.88), rgba(69, 10, 10, 0.94));
  color: #ffe4e6;
  box-shadow: 0 0 24px rgba(225, 29, 72, 0.55);
}


/* ---- Big Table Mode (Auto on Small Phones, Classic on Large Phones) ---- */
#bBigTbl.on {
  background: linear-gradient(180deg, #34d399 0%, #059669 100%);
  color: #042f1e;
  border-color: #6ee7b7;
  font-weight: 800;
}
.drawer-btn {
  min-width: 36px;
  min-height: 32px;
  padding: 0 9px;
  font-size: 15px;
  border-radius: 10px;
  flex: none;
}

body.ingame.big-table .tbar,
body.ingame.big-table .qchat-bar {
  display: none;
}
body.ingame.big-table.drawer-open .tbar {
  display: flex;
  position: fixed;
  left: 10px;
  right: 10px;
  bottom: 94px;
  z-index: 45;
  margin: 0;
  padding: 7px 10px;
  background: rgba(9, 13, 22, 0.96);
  border: 1px solid rgba(245, 185, 66, 0.55);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.85);
}
body.ingame.big-table.drawer-open .qchat-bar {
  display: flex;
  position: fixed;
  left: 10px;
  right: 10px;
  bottom: 52px;
  z-index: 45;
  margin: 0;
  padding: 6px 8px;
  background: rgba(9, 13, 22, 0.96);
  border: 1px solid rgba(245, 185, 66, 0.55);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.85);
}
body.ingame.big-table .drawer-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Compact corner HUD so table gets maximum height & width */
body.ingame.big-table .top {
  grid-template-columns: 82px 1fr 78px;
  padding: 4px 6px 0;
  margin-bottom: -34px;
  z-index: 7;
}
body.ingame.big-table .dia {
  width: 82px;
  height: 58px;
  border-radius: 12px;
}
body.ingame.big-table .dia .p {
  min-width: 23px;
  height: 17px;
  font-size: 10px;
  padding: 0 4px;
}
body.ingame.big-table .dia .mid {
  left: 22px;
  right: 22px;
  top: 13px;
  bottom: 13px;
}
body.ingame.big-table .dia .mid b {
  font-size: 11.5px;
}
/* Put Trump & Stashed side-by-side in top-right corner instead of stacking down */
body.ingame.big-table .trumpbox {
  flex-direction: row;
  align-items: flex-start;
  gap: 4px;
  position: relative;
}
body.ingame.big-table .tcard {
  width: 34px;
  height: 44px;
  font-size: 20px;
  border-radius: 8px;
}
body.ingame.big-table .trump-sub {
  position: absolute;
  top: 46px;
  right: 0;
  font-size: 8.5px;
  max-width: 78px;
  background: rgba(9, 13, 22, 0.78);
  padding: 1px 4px;
  border-radius: 5px;
}
body.ingame.big-table .stash-slot {
  margin-top: 0;
}
body.ingame.big-table .stash-card {
  width: 30px;
  height: 44px;
  font-size: 10.5px;
  border-radius: 7px;
}
body.ingame.big-table .stash-lbl {
  display: none;
}

/* Maximized Rectangular Table on Small Screens */
body.ingame.big-table .arenawrap {
  margin: 0 2px;
  padding-top: 34px;
  padding-bottom: 4px;
}
body.ingame.big-table .arena {
  width: min(97vw, calc(100cqh * 1.18), 520px);
  height: min(98cqh, calc(97vw * 0.86), 390px);
  --tw: calc(clamp(50px, min(9.8dvh, 13.4vw), 74px) * var(--zscale));
}
body.ingame.big-table .frame {
  padding: 9px;
  border-radius: 26px;
  transform: rotateX(6deg);
}
body.ingame.big-table .board2 {
  border-radius: 19px;
}
body.ingame.big-table .board2::before {
  inset: 8px;
  border-radius: 13px;
}
body.ingame.big-table .s2 { top: 4%; left: 50%; transform: translateX(-50%); }
body.ingame.big-table .s0 { bottom: 5%; left: 50%; transform: translateX(-50%); }
body.ingame.big-table .s1 { left: 13%; top: 50%; transform: translateY(-50%); }
body.ingame.big-table .s3 { right: 13%; top: 50%; transform: translateY(-50%); }

body.ingame.big-table .s-t { top: -36px; }
body.ingame.big-table .s-l { left: -10px; top: calc(50% - 32px); }
body.ingame.big-table .s-r { right: -10px; top: calc(50% - 32px); }

body.ingame.big-table #info {
  margin: 2px 8px;
  padding: 3px 8px;
  font-size: 11px;
}
body.ingame.big-table #hand {
  --hw: calc(clamp(52px, min(10.2dvh, 14.4vw), 78px) * var(--zscale));
  padding: 6px 0 0;
}
body.ingame.big-table .dock {
  margin-top: 2px;
  padding: 4px 8px calc(4px + env(safe-area-inset-bottom, 0px));
}

/* ---- Betting & Coin Wallet System ---- */
.wallet-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(245, 185, 66, 0.18), rgba(180, 83, 9, 0.28));
  border: 1px solid rgba(245, 185, 66, 0.55);
  color: #fef08a;
  font: 800 12.5px/1 'Plus Jakarta Sans', sans-serif;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
  white-space: nowrap;
}
.wallet-pill b { color: #fde047; }
.pot-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.18);
  border: 1px solid rgba(52, 211, 153, 0.5);
  color: #6ee7b7;
  font: 800 11.5px/1.2 'Plus Jakarta Sans', sans-serif;
  margin-left: 6px;
  vertical-align: middle;
}
.bet-lobby-box {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(9, 13, 22, 0.65);
  border: 1px solid rgba(245, 185, 66, 0.35);
}
.bet-lobby-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 800;
  color: #fde68a;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.bet-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.bchip {
  min-height: 34px;
  min-width: 56px;
  padding: 0 11px;
  border-radius: 999px;
  font: 800 12.5px/1 'Plus Jakarta Sans', sans-serif;
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  box-shadow: none;
}
.bchip:hover:not(:disabled) {
  background: rgba(245, 185, 66, 0.18);
  border-color: var(--us);
  transform: none;
  box-shadow: none;
}
.bchip.on {
  background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
  color: #0f172a;
  border-color: #fef08a;
  box-shadow: 0 3px 10px rgba(245, 158, 11, 0.45);
}
.bet-subnote {
  margin-top: 8px;
  font-size: 11.5px;
  color: var(--mut);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.refill-btn {
  min-height: 26px;
  min-width: unset;
  padding: 0 10px;
  font-size: 11px;
  border-radius: 8px;
}
.bet-pill-tag {
  display: inline-block;
  margin-top: 2px;
  padding: 1px 6px;
  border-radius: 6px;
  background: rgba(245, 185, 66, 0.2);
  border: 1px solid rgba(245, 185, 66, 0.45);
  color: #fde68a;
  font: 800 9.5px/1.25 'Plus Jakarta Sans', sans-serif;
}
@media (max-width: 480px) {
  .wallet-pill { padding: 2px 7px; font-size: 11px; }
}

</style>
</head>
<body data-theme="royal-emerald">
<div class="app">
<header>
  <h1>Italy</h1>
  <div class="wallet-pill" id="walletPill" title="Your Coin Balance">🪙 <b id="coinBal">1000</b></div>
  <div class="tgt"><span>Play to</span><button class="seg" data-t="31">31</button><button class="seg on" data-t="41">41</button></div>
  <button type="button" id="bBigTbl" class="seg" title="Move extra bars aside on small screens to maximize table size">Big Table</button>
  <button type="button" id="bZoom" class="seg" title="Adjust table & card size for small screens" aria-label="Resize table and cards">100%</button>
  <details class="help">
    <summary aria-label="How to play">?</summary>
    <div class="helpbox">
      <ul>
        <li>Switch between 4 advance card tables (Emerald, Sapphire, Crimson Velvet, Obsidian Gold) anytime from the table selector bar, and enjoy responsive scaling on phone screens.</li>
        <li>In online play, a circular 15-second countdown appears around the active player’s avatar; if time runs out, a legal card is played automatically.</li>
        <li>Choose at the top whether the match is played to 31 or 41 points. Hands follow one another automatically until a team reaches the target.</li>
        <li>You and North are a team. West and East are the other team.</li>
        <li>Online: one player creates a table and shares the code; friends join with it. Empty seats are played by the computer, and a friend who leaves is replaced by the computer.</li>
        <li>You deal first, then the deal passes to the player on your right, and so on around the table. Bidding and play also go to the right, starting with the player right of the dealer. If everyone else passes, the dealer is automatically bid 7 and may also choose a higher bid.</li>
        <li>Everyone gets 5 cards first. Each player then bids once, from 7 to 13 tricks, or passes. The top bidder picks trump, then the other 8 cards are dealt so everyone holds 13, and the bidder leads.</li>
        <li>Follow the suit led if you can. A trump beats any other suit; otherwise the highest card of the led suit wins.</li>
        <li>If the bidders take at least their bid, they score exactly their bid, even if they take more (16 for a bid of 13). If not, they lose their bid. The other team must take at least 5 tricks (13 minus the bid when the bid is 9 or more): if it does, it scores +5 and never more; if it falls short, it loses 5.</li>
      </ul>
    </div>
  </details>
</header>

<div class="tbar" role="group" aria-label="Advance table selector">
  <span class="tbar-label">Table</span>
  <div class="tchips">
    <button type="button" class="tchip active" data-theme="royal-emerald"><i class="tswatch sw-emerald"></i>Emerald</button>
    <button type="button" class="tchip" data-theme="midnight-sapphire"><i class="tswatch sw-sapphire"></i>Sapphire</button>
    <button type="button" class="tchip" data-theme="crimson-velvet"><i class="tswatch sw-crimson"></i>Crimson</button>
    <button type="button" class="tchip" data-theme="obsidian-gold"><i class="tswatch sw-obsidian"></i>Obsidian</button>
  </div>
</div>

<section id="lobby" class="lobby">
  <h2>Play Italy</h2>
  <p>Play against the computer on an advance casino table, or set up a table for up to 4 friends online (empty seats are played by the computer).</p>
  <label for="nick">Your name</label>
  <input id="nick" maxlength="12" autocomplete="nickname" placeholder="Enter your name">
  <div class="bet-lobby-box">
    <div class="bet-lobby-head">
      <span>Table Entry Bet (Per Player)</span>
      <span id="lobbyPotPreview">Total Pot: 400 🪙</span>
    </div>
    <div class="bet-chips" id="lobbyBetChips">
      <button type="button" class="bchip" data-bet="0">Free</button>
      <button type="button" class="bchip" data-bet="50">50 🪙</button>
      <button type="button" class="bchip on" data-bet="100">100 🪙</button>
      <button type="button" class="bchip" data-bet="250">250 🪙</button>
      <button type="button" class="bchip" data-bet="500">500 🪙</button>
    </div>
    <div class="bet-subnote">
      <span>2v2 Match: Winning team splits the 4x table pot!</span>
      <button type="button" class="ghost refill-btn" id="bRefill" hidden>+500 Free Coins</button>
    </div>
  </div>
  <div class="btns" style="margin-top:14px">
    <button id="bSolo">Play vs computer</button>
    <button id="bHost" class="ghost">Create table</button>
  </div>
  <div class="join">
    <input id="code" maxlength="6" placeholder="Table code" aria-label="Table code">
    <button id="bJoin" class="ghost">Join</button>
  </div>
  <div id="lmsg" role="status"></div>
  <div class="btns" style="margin-top:12px">
    <button id="bStart" hidden>Start game</button>
  </div>
</section>

<div id="game" hidden>
  <section class="top">
    <div>
      <div class="dia">
        <div class="p t us" id="pt">0</div>
        <div class="p l th" id="pl">0</div>
        <div class="p r th" id="pr">0</div>
        <div class="p b us" id="pb">0</div>
        <div class="mid">
          <small class="mh">TRICKS</small>
          <div><small>US</small><b id="us">0</b></div>
          <div><small>THEM</small><b id="them">0</b></div>
        </div>
      </div>
      <div class="lg"><i class="u"></i>You &amp; partner<i class="t"></i>Opponents<br>Score · <span id="tgl">to 41</span></div>
    </div>
    <div></div>
    <div class="trumpbox">
      <div class="tcard empty" id="tcard">–</div>
      <small>TRUMP</small>
    </div>
  </section>

  <div class="arenawrap">
    <div class="arena">
      <div id="seat2" class="seat s-t"></div>
      <div id="seat1" class="seat s-l"></div>
      <div id="seat3" class="seat s-r"></div>
      <div class="frame">
        <i class="cn tl">♥</i><i class="cn tr">♥</i><i class="cn bl">♣</i><i class="cn br">♣</i><i class="cn bc">♠</i>
        <div class="board2">
          <div class="trick">
            <div id="slot2" class="s2"></div>
            <div id="slot1" class="s1"></div>
            <div id="slot3" class="s3"></div>
            <div id="slot0" class="s0"></div>
            <div id="dlr" class="dlr" hidden>
              <svg id="dsvg" viewBox="0 0 140 165" role="img" aria-label="Dealer">
                <defs>
                  <linearGradient id="dsk" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ffe7d6"/>
                    <stop offset="55%" stop-color="#f7c4a5"/>
                    <stop offset="100%" stop-color="#e39d7b"/>
                  </linearGradient>
                  <linearGradient id="dsk-shade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#d88d6c" stop-opacity="0.45"/>
                    <stop offset="100%" stop-color="#c97754" stop-opacity="0"/>
                  </linearGradient>
                  <linearGradient id="dhr" x1="0.15" y1="0" x2="0.85" y2="1">
                    <stop offset="0%" stop-color="#4a2518"/>
                    <stop offset="40%" stop-color="#28120b"/>
                    <stop offset="100%" stop-color="#140804"/>
                  </linearGradient>
                  <linearGradient id="dhr-hi" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#8c4e32" stop-opacity="0"/>
                    <stop offset="50%" stop-color="#b86b49" stop-opacity="0.65"/>
                    <stop offset="100%" stop-color="#8c4e32" stop-opacity="0"/>
                  </linearGradient>
                  <linearGradient id="dvest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#1e293b"/>
                    <stop offset="55%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#060913"/>
                  </linearGradient>
                  <linearGradient id="dgold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fef08a"/>
                    <stop offset="50%" stop-color="#f59e0b"/>
                    <stop offset="100%" stop-color="#b45309"/>
                  </linearGradient>
                  <linearGradient id="druby" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fb7185"/>
                    <stop offset="50%" stop-color="#e11d48"/>
                    <stop offset="100%" stop-color="#881337"/>
                  </linearGradient>
                  <radialGradient id="dir" cx="0.45" cy="0.35" r="0.65">
                    <stop offset="0%" stop-color="#38bdf8"/>
                    <stop offset="45%" stop-color="#1d4ed8"/>
                    <stop offset="100%" stop-color="#0f172a"/>
                  </radialGradient>
                  <filter id="dbl"><feGaussianBlur stdDeviation="2.2"/></filter>
                  <filter id="dsoft"><feGaussianBlur stdDeviation="1.1"/></filter>
                </defs>
                <path d="M31 62 C22 20, 118 20, 109 62 C114 96, 122 126, 108 148 C98 136, 94 114, 92 98 L48 98 C46 114, 42 136, 32 148 C18 126, 26 96, 31 62 Z" fill="url(#dhr)"/>
                <path d="M36 74 C30 100, 26 124, 34 142 M104 74 C110 100, 114 124, 106 142" stroke="#5c2f1e" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.55"/>
                <path d="M22 162 C22 122, 44 108, 70 108 C96 108, 118 122, 118 162 Z" fill="#f8fafc"/>
                <path d="M24 162 C25 123, 44 109, 56 109 L70 144 L84 109 C96 109, 115 123, 116 162 Z" fill="url(#dvest)"/>
                <path d="M55 109 L45 119 L67 148 L70 144 Z M85 109 L95 119 L73 148 L70 144 Z" fill="#1e293b" stroke="url(#dgold)" stroke-width="1.3" stroke-linejoin="round"/>
                <circle cx="70" cy="151" r="2" fill="url(#dgold)"/>
                <circle cx="70" cy="159" r="2" fill="url(#dgold)"/>
                <path d="M61 84 H79 V111 C74 117, 66 117, 61 111 Z" fill="url(#dsk)"/>
                <path d="M61 85 H79 V96 C74 101, 66 101, 61 96 Z" fill="url(#dsk-shade)"/>
                <path d="M61 103 Q70 107 79 103" stroke="url(#dgold)" stroke-width="1.8" fill="none" stroke-linecap="round"/>
                <circle cx="70" cy="106.5" r="2.3" fill="url(#druby)" stroke="#fef08a" stroke-width="0.7"/>
                <path d="M70 114 L56 108 Q53 114 56 120 Z" fill="url(#druby)"/>
                <path d="M70 114 L84 108 Q87 114 84 120 Z" fill="url(#druby)"/>
                <rect x="67" y="110.5" width="6" height="7" rx="2.5" fill="#9f1239" stroke="#fda4af" stroke-width="0.6"/>
                <path d="M45 55 C45 29, 95 29, 95 55 C95 73, 87 88, 76 93 C72 95, 68 95, 64 93 C53 88, 45 73, 45 55 Z" fill="url(#dsk)"/>
                <ellipse cx="53" cy="71" rx="6.5" ry="3.8" fill="#fb7185" opacity="0.34" filter="url(#dbl)"/>
                <ellipse cx="87" cy="71" rx="6.5" ry="3.8" fill="#fb7185" opacity="0.34" filter="url(#dbl)"/>
                <ellipse cx="70" cy="69" rx="1.6" ry="3" fill="#fff" opacity="0.45" filter="url(#dsoft)"/>
                <circle cx="43.5" cy="72" r="2.2" fill="url(#dgold)"/>
                <path d="M43.5 74.5 L41.5 79 L43.5 83.5 L45.5 79 Z" fill="#e0f2fe" stroke="url(#dgold)" stroke-width="0.8"/>
                <circle cx="96.5" cy="72" r="2.2" fill="url(#dgold)"/>
                <path d="M96.5 74.5 L94.5 79 L96.5 83.5 L98.5 79 Z" fill="#e0f2fe" stroke="url(#dgold)" stroke-width="0.8"/>
                <path d="M51 51.5 Q57.5 47.5 64.5 50.5" stroke="#2c150c" stroke-width="1.9" fill="none" stroke-linecap="round"/>
                <path d="M75.5 50.5 Q82.5 47.5 89 51.5" stroke="#2c150c" stroke-width="1.9" fill="none" stroke-linecap="round"/>
                <path d="M51 59.5 Q58 53.5 65 59.5 Q58 65 51 59.5 Z" fill="#ffffff"/>
                <circle cx="58.2" cy="59.3" r="4.1" fill="url(#dir)"/>
                <circle cx="58.2" cy="59.3" r="1.9" fill="#090d16"/>
                <circle cx="59.6" cy="57.7" r="1.35" fill="#ffffff"/>
                <circle cx="56.6" cy="60.8" r="0.65" fill="#bae6fd"/>
                <path d="M50 59.5 Q58 52.8 65.5 59.5 M50.5 59 L48 56.8 M52.5 57.2 L50.5 55" stroke="#180b06" stroke-width="2" fill="none" stroke-linecap="round"/>
                <path d="M75 59.5 Q82 53.5 89 59.5 Q82 65 75 59.5 Z" fill="#ffffff"/>
                <circle cx="81.8" cy="59.3" r="4.1" fill="url(#dir)"/>
                <circle cx="81.8" cy="59.3" r="1.9" fill="#090d16"/>
                <circle cx="83.2" cy="57.7" r="1.35" fill="#ffffff"/>
                <circle cx="80.2" cy="60.8" r="0.65" fill="#bae6fd"/>
                <path d="M74.5 59.5 Q82 52.8 90 59.5 M89.5 59 L92 56.8 M87.5 57.2 L89.5 55" stroke="#180b06" stroke-width="2" fill="none" stroke-linecap="round"/>
                <path d="M70 61 C69 66, 68 69, 69.5 71 Q71 72, 72.2 70.8" stroke="#c47d5e" stroke-width="1.35" fill="none" stroke-linecap="round"/>
                <path d="M62 78.5 Q66 76 70 77.3 Q74 76 78 78.5 Q70 81.2 62 78.5 Z" fill="#be123c"/>
                <path d="M62.8 78.8 Q70 85.8 77.2 78.8 Q70 81.2 62.8 78.8 Z" fill="#f43f5e"/>
                <path d="M65.5 79.3 Q70 81.2 74.5 79.3" stroke="#fff1f2" stroke-width="1.3" fill="none" stroke-linecap="round" opacity="0.85"/>
                <ellipse cx="70" cy="82.4" rx="2.6" ry="0.8" fill="#ffffff" opacity="0.55"/>
                <path d="M43 58 C39 22, 101 20, 97 58 C93 43, 83 36, 72 35 C63 43, 53 49, 43 58 Z" fill="url(#dhr)"/>
                <path d="M71 35 C81 37, 91 44, 97 58 C95 46, 88 38, 76 35 Z" fill="#3a1c11"/>
                <path d="M49 38 Q70 28 91 38" stroke="url(#dhr-hi)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
                <path d="M44 55 C41 72, 43 90, 37 112" stroke="#28120b" stroke-width="6.5" fill="none" stroke-linecap="round"/>
                <path d="M96 55 C99 72, 97 90, 103 112" stroke="#28120b" stroke-width="6.5" fill="none" stroke-linecap="round"/>
                <g transform="translate(86, 41) rotate(18)">
                  <rect x="-5" y="-1.2" width="10" height="2.4" rx="1.2" fill="url(#dgold)"/>
                  <circle cx="0" cy="0" r="2.2" fill="url(#druby)" stroke="#fef08a" stroke-width="0.6"/>
                </g>
                <path d="M28 128 C23 144, 38 156, 59 154 M112 128 C117 144, 102 156, 81 154" stroke="#0f172a" stroke-width="15" stroke-linecap="round" fill="none"/>
                <path d="M28 128 C23 144, 38 156, 59 154 M112 128 C117 144, 102 156, 81 154" stroke="#334155" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.5"/>
                <ellipse cx="59" cy="153" rx="6.5" ry="7.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
                <ellipse cx="81" cy="153" rx="6.5" ry="7.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
                <circle cx="56" cy="155" r="1.4" fill="url(#dgold)"/>
                <circle cx="84" cy="155" r="1.4" fill="url(#dgold)"/>
                <ellipse cx="62" cy="156" rx="7.2" ry="5.4" fill="url(#dsk)"/>
                <ellipse cx="78" cy="156" rx="7.2" ry="5.4" fill="url(#dsk)"/>
              </svg>
              <div id="deck"><div class="back" id="hl"></div><div class="back" id="hr"></div></div>
            </div>
          </div>
        </div>
      </div>
      <div id="panel"></div>
    </div>
  </div>

  <div id="info"></div>
  <div id="trumpBar" class="act-strip"></div>
  <div id="contract"></div>
  <div class="qchat-bar" id="qchatBar" aria-label="Quick table messages">
    <div class="qchat-btns" id="qchatBtns"></div>
  </div>
  <div id="hand"></div>
  <div class="dock">
    <div class="mine" id="mine"></div>
    <button type="button" id="bDrawer" class="ghost drawer-btn" hidden aria-expanded="false" title="Table Themes & Quick Chat">☰</button>
    <div class="mecol">
      <div id="mest"></div>
      <div class="tricks"><span>Tricks</span><b id="mytr">0</b></div>
    </div>
  </div>
</div>
</div>

<script>
const SU=["♠","♥","♣","♦"],RL={11:"J",12:"Q",13:"K",14:"A"};
const $=id=>document.getElementById(id),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const safe=s=>String(s==null?"":s).replace(/<(?!\/?b>|\/?span>|span class="r">)/g,"&lt;");
const mk=(s,r)=>({s,r,k:s*15+r}),dec=k=>mk(Math.floor(k/15),k%15);
let me=0,host=true,online=false,started=false,room=null,myPeer=null,hostPeer=null,code="",lastSt=0,bcT=null,pk="";
let userCoins=1000,betAmount=100,tablePot=0,matchBetPaid=false,matchPayoutDone=false,handDoubleMult=1,doubleOfferTeam=-1;
let playerCoins=[1000,1000,1000,1000];
let hands=[[],[],[],[]],tp=[0,0,0,0],rest=[],trump=null,bidder=0,bidVal=0,bidTeam=-1,tw=[0,0],scores=[0,0],dealer=0,cur=[null,null,null,null],status=["","","",""],turn=-1,info="",contract="",pr=null,led=null,nm=["You","West","North","East"],occ=[null,null,null,null],target=41,res=null,nx=false,ow=-1,dg=false,fr=null,from=null,pend=null;
let trumpHidden=false,trumpRevealed=false,trumpCardKey=null,trumpReqBy=-1,trumpHolder=-1,trumpHideChoice=true,playedCards=[];
let trumpStashed=false,trumpStashCard=null,trumpStashOwner=-1,trumpPickMode=false;
const BOT=["","Bot West","Bot North","Bot East"];
const N=p=>esc(nm[p]),V=p=>(p-me+4)%4,P=v=>(me+v)%4;
const sym=s=>`<span class="${s%2?"r":""}">${SU[s]}</span>`;
const sort=h=>h.sort((a,b)=>a.s-b.s||b.r-a.r);

/* ---- Advance Table Switcher ---- */
function setTableTheme(theme){
  document.body.setAttribute("data-theme", theme);
  document.querySelectorAll(".tchip").forEach(ch=>{
    ch.classList.toggle("active", ch.dataset.theme === theme);
  });
  try{localStorage.setItem("italy_table_theme", theme)}catch(e){}
}

document.querySelectorAll(".tchip").forEach(ch=>{
  ch.onclick=()=>setTableTheme(ch.dataset.theme);
});

/* ---- Screen Resize / Big Table & Zoom Toggle for Small Displays ---- */
const ZOOM_STEPS = ["100", "115", "130"];
function setZoomLevel(z){
  const val = ZOOM_STEPS.includes(String(z)) ? String(z) : "100";
  document.body.setAttribute("data-zoom", val);
  const zb = $("bZoom");
  if(zb) zb.textContent = val + "%";
  try{ localStorage.setItem("italy_zoom_level", val); }catch(e){}
}
if($("bZoom")){
  $("bZoom").onclick = ()=>{
    const curZ = document.body.getAttribute("data-zoom") || "100";
    const nextZ = ZOOM_STEPS[(ZOOM_STEPS.indexOf(curZ) + 1) % ZOOM_STEPS.length];
    setZoomLevel(nextZ);
  };
}

function setBigTableMode(on, persist){
  document.body.classList.toggle("big-table", !!on);
  if(!on) document.body.classList.remove("drawer-open");
  const bt = $("bBigTbl");
  if(bt){
    bt.classList.toggle("on", !!on);
    bt.textContent = on ? "Big Table: ON" : "Big Table";
  }
  const dr = $("bDrawer");
  if(dr) dr.hidden = !on;
  if(persist){
    try{ localStorage.setItem("italy_big_table", on ? "1" : "0"); }catch(e){}
  }
}

if($("bBigTbl")){
  $("bBigTbl").onclick = ()=>{
    const next = !document.body.classList.contains("big-table");
    setBigTableMode(next, true);
  };
}

if($("bDrawer")){
  $("bDrawer").onclick = ()=>{
    const open = document.body.classList.toggle("drawer-open");
    $("bDrawer").setAttribute("aria-expanded", open ? "true" : "false");
  };
}

function applyResponsivePreset(){
  let savedBT = null;
  try{ savedBT = localStorage.getItem("italy_big_table"); }catch(e){}
  if(savedBT === "1" || savedBT === "0"){
    setBigTableMode(savedBT === "1", false);
  } else {
    const isSmallPhone = window.innerWidth <= 460 || window.innerHeight <= 760;
    setBigTableMode(isSmallPhone, false);
  }
}
applyResponsivePreset();
window.addEventListener("resize", ()=>{
  let savedBT = null;
  try{ savedBT = localStorage.getItem("italy_big_table"); }catch(e){}
  if(savedBT !== "1" && savedBT !== "0"){
    setBigTableMode(window.innerWidth <= 460 || window.innerHeight <= 760, false);
  }
});

try{
  const savedZ = localStorage.getItem("italy_zoom_level");
  if(savedZ) setZoomLevel(savedZ);
  else if(window.innerWidth <= 420) setZoomLevel("115");
}catch(e){}

try{
  const savedTheme=localStorage.getItem("italy_table_theme");
  if(savedTheme && document.querySelector(`.tchip[data-theme="${savedTheme}"]`)){
    setTableTheme(savedTheme);
  }
}catch(e){}

/* ---- Betting & Coin Wallet Management ---- */
function loadWallet(){
  try{
    const c = parseInt(localStorage.getItem("italy_coins"), 10);
    if(!isNaN(c) && c >= 0) userCoins = c;
    const b = parseInt(localStorage.getItem("italy_bet_amt"), 10);
    if(!isNaN(b) && [0,50,100,250,500].includes(b)) betAmount = b;
  }catch(e){}
  if(betAmount > userCoins){
    betAmount = [500,250,100,50,0].find(x => x <= userCoins) || 0;
  }
  updateWalletUI();
}
function saveWallet(){
  try{
    localStorage.setItem("italy_coins", String(userCoins));
    localStorage.setItem("italy_bet_amt", String(betAmount));
  }catch(e){}
  updateWalletUI();
}
function updateWalletUI(){
  const cb = $("coinBal");
  if(cb) cb.textContent = userCoins.toLocaleString();
  const prev = $("lobbyPotPreview");
  if(prev) prev.textContent = betAmount > 0 ? `Total Pot: ${(betAmount * 4).toLocaleString()} 🪙` : "Friendly Match (No Bet)";
  const rf = $("bRefill");
  if(rf) rf.hidden = userCoins >= 100;
  document.querySelectorAll("#lobbyBetChips .bchip").forEach(btn=>{
    const val = +btn.dataset.bet;
    btn.classList.toggle("on", val === betAmount);
    btn.disabled = val > userCoins;
  });
}
function setLobbyBet(amt){
  const v = +amt;
  if(v > userCoins){
    msg(`Not enough coins for a ${v} 🪙 bet! Your balance is ${userCoins} 🪙.`);
    return;
  }
  betAmount = v;
  saveWallet();
}
document.querySelectorAll("#lobbyBetChips .bchip").forEach(btn=>{
  btn.onclick = ()=>setLobbyBet(btn.dataset.bet);
});
if($("bRefill")){
  $("bRefill").onclick = ()=>{
    userCoins += 500;
    saveWallet();
    msg("Added +500 free bonus coins to your wallet!");
  };
}
function collectMatchEntryBets(){
  matchPayoutDone = false;
  handDoubleMult = 1;
  if(betAmount <= 0){
    tablePot = 0;
    matchBetPaid = false;
    return true;
  }
  if(userCoins < betAmount){
    betAmount = [500,250,100,50,0].find(x => x <= userCoins) || 0;
    saveWallet();
    if(betAmount <= 0){
      tablePot = 0;
      matchBetPaid = false;
      return true;
    }
  }
  userCoins -= betAmount;
  saveWallet();
  matchBetPaid = true;
  playerCoins = [userCoins, 2500, 2500, 2500];
  tablePot = betAmount * 4;
  return true;
}
function settleMatchBetPayout(winningTeam){
  if(matchPayoutDone) return "";
  matchPayoutDone = true;
  if(tablePot <= 0) return "";
  const myTeam = me % 2;
  if(winningTeam === myTeam){
    const myShare = Math.floor(tablePot / 2);
    userCoins += myShare;
    saveWallet();
    return ` 🏆 Your team won the ${tablePot.toLocaleString()} 🪙 pot! (+${myShare.toLocaleString()} 🪙 each)`;
  } else {
    return ` 💸 Opponents won the ${tablePot.toLocaleString()} 🪙 pot.`;
  }
}
loadWallet();

function deal(){
  const d=[];for(let s=0;s<4;s++)for(let r=2;r<=14;r++)d.push(mk(s,r));
  for(let i=51;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
  hands=[0,1,2,3].map(p=>sort(d.slice(p*5,p*5+5)));rest=[0,1,2,3].map(p=>d.slice(20+p*8,28+p*8))
}

const cardHTML=c=>`<div class="card ${c.s%2?"red":""}"><span>${RL[c.r]||c.r}</span><i>${SU[c.s]}</i><u>${SU[c.s]}</u></div>`;
const AV='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="25" r="11" fill="#cbd5e1"/><path d="M9 62C9 45 20 39 32 39S55 45 55 62Z" fill="#cbd5e1"/></svg>';
const symL=s=>`<span style="color:${s%2?"#fb7185":"#fff"}">${SU[s]}</span>`;

function seatHTML(p,v){
  const n=Math.min(hands[p].length,9);let fan="";for(let i=0;i<n;i++)fan+=`<i style="transform:rotate(${(i-(n-1)/2)*8}deg)"></i>`;
  return `<div class="fan ${v==2?"navy":"red"}">${fan}</div><div class="av ${p%2==me%2?"us":"th"}${turn==p?" on":""}" data-seat="${p}">${AV}${p==dealer?'<b class="dd">D</b>':""}</div><div class="pill">${esc(nm[p])}</div><div class="bdg"><b>${tp[p]}</b>${bidder==p&&bidTeam>=0&&trump!==null?`<span>${(trumpHidden&&!trumpRevealed)?`<span style="color:#fde68a">?</span> ${bidVal}`:`${symL(trump)} ${bidVal}`}</span>`:""}</div>${betAmount>0&&started?`<div class="bet-pill-tag">🪙 ${betAmount}</div>`:""}<em>${esc(status[p])}</em>`
}

function resText(){
  const m=me%2,tm=t=>t==m?"Your team":"The other team",x=res;
  return `${tm(x.bt)} bid ${x.bv} and took ${x.bk}: ${x.made?"made it":"went down"} (${x.db>0?"+":""}${x.db}). ${tm(1-x.bt)} needed ${x.need}, took ${x.ok} (${x.dd>=0?"+":""}${x.dd}).`+(nx?" Next hand starts shortly.":"")
}

function segs(){document.querySelectorAll(".seg").forEach(x=>{x.classList.toggle("on",+x.dataset.t==target);x.disabled=!host})}

function render(){
  const mt=me%2;
  $("us").textContent=tw[mt];$("them").textContent=tw[1-mt];const dv=t=>res?(t==res.bt?res.db:res.dd):null,sd=d=>d<0?"−"+(-d):"+"+d;
  const setp=(id,t)=>{const d=dv(t),h=scores[t]+(d===null?"":`<i class="dx ${d<0?"loss":"gain"}">${sd(d)}</i>`),e=$(id);if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}};
  setp("pt",mt);setp("pb",mt);setp("pl",1-mt);setp("pr",1-mt);$("tgl").textContent="to "+target;
  const tc=$("tcard");
  if(trump===null){
    tc.className="tcard empty";tc.innerHTML="–";
  } else if(trumpHidden&&!trumpRevealed){
    if(me===trumpHolder){
      tc.className="tcard secret";
      tc.innerHTML=`${sym(trump)}<span style="font-size:11px;display:block;margin-top:2px">HIDDEN</span>`;
    } else {
      tc.className="tcard secret";
      tc.innerHTML=`?`;
    }
  } else {
    tc.className="tcard";tc.innerHTML=sym(trump);
  }
  let tsub=tc.parentElement.querySelector(".trump-sub");
  if(!tsub){tsub=document.createElement("div");tsub.className="trump-sub";tc.parentElement.appendChild(tsub)}
  if(trump===null)tsub.textContent="";
  else if(trumpHidden&&!trumpRevealed)tsub.textContent=me===trumpHolder?"Secret (Only you)":(trumpReqBy>=0?`Req by ${N(trumpReqBy)}`:"Hidden");
  else tsub.textContent="Revealed";
  let stashEl=tc.parentElement.querySelector(".stash-slot");
  if(!stashEl){stashEl=document.createElement("div");stashEl.className="stash-slot";tc.parentElement.appendChild(stashEl)}
  if(trumpHidden&&!trumpRevealed&&trumpStashed){
    if(me===trumpHolder&&trumpStashCard){
      stashEl.innerHTML=`<div class="stash-card faceup ${trumpStashCard.s%2?"red":""}">${RL[trumpStashCard.r]||trumpStashCard.r}${SU[trumpStashCard.s]}</div><span class="stash-lbl">Stashed</span>`;
    } else {
      stashEl.innerHTML=`<div class="stash-card">?</div><span class="stash-lbl">Stashed</span>`;
    }
  } else {
    stashEl.innerHTML="";
  }
  $("contract").innerHTML=contract+(bidTeam>=0?` · Defenders need <b>${Math.min(5,13-bidVal)}</b><br>Tricks this hand: Us <b>${tw[mt]}</b> · Them <b>${tw[1-mt]}</b>`:"");
  for(let v=1;v<4;v++){const p=P(v),e=$("seat"+v);e.className="seat "+["","s-l","s-t","s-r"][v];e.innerHTML=seatHTML(p,v)}
  updateTurnRing();
  $("mine").innerHTML=`<div class="av us${turn==me?" on":""}" data-seat="${me}">${AV}${dealer==me?'<b class="dd">D</b>':""}</div><div class="pill">You</div>`;
  $("mest").innerHTML=(bidder==me&&bidTeam>=0&&trump!==null?`${(trumpHidden&&!trumpRevealed)?`<span style="color:#fde68a">${symL(trump)} (Hidden)</span> ${bidVal}`:`${symL(trump)} ${bidVal}`} · `:"")+esc(status[me]);$("mytr").textContent=tp[me];
  for(let v=0;v<4;v++){const p=P(v),sl=$("slot"+v),k=cur[p]?String(cur[p].k):"";
  if(sl.dataset.k!==k){const had=sl.dataset.k;sl.dataset.k=k;sl.innerHTML=cur[p]?cardHTML(cur[p]):"";
  if(k&&!had){const src=v==0?(from||$("hand").getBoundingClientRect()):$("seat"+v).getBoundingClientRect();from=null;flyIn(sl.firstChild,src)}}}
  let it=res?resText():info;
  if(pr&&pr.s==me){if(pr.t=="card")it=led===null?"You lead. Play a card.":`Follow ${SU[led]} if you can.`;else if(pr.t=="bid")it=pr.f?"Everyone passed. If you pass, your bid is 7.":"Your turn to bid.";else if(pr.t=="trump")it=""}
  const potTag = (tablePot > 0 && started) ? `<span class="pot-badge">Pot: ${tablePot.toLocaleString()} 🪙${handDoubleMult>1?" ("+handDoubleMult+"x)":""}</span>` : "";
  $("info").innerHTML = it + potTag;
  const h=$("hand");h.innerHTML="";let row=null;const mine=hands[me]||[];
  const lg=pr&&pr.t=="card"&&pr.s==me?legalCards(mine,led):null;
  mine.forEach((c,i)=>{if(i%7==0){row=document.createElement("div");row.className="row";h.appendChild(row)}
  const t=document.createElement("div");t.innerHTML=cardHTML(c);const d=t.firstChild;if(fr&&fr.has(c.k)&&!trumpPickMode)d.classList.add("nw");
  if(trump!==null&&trumpHidden&&!trumpRevealed&&me===trumpHolder&&trumpCardKey!==null&&c.k===trumpCardKey)d.classList.add("secret-trump");
  if(trumpPickMode||(pend&&pend.p===me&&pend.t==="stashPick")){
    d.classList.add("ok");d.tabIndex=0;
    const pickStash=(ev)=>{
      if(ev){ev.preventDefault();ev.stopPropagation();}
      from=d.getBoundingClientRect();
      completeStashPick(c.k);
    };
    d.onclick=pickStash;
    d.onpointerup=pickStash;
    d.onkeydown=e=>{if(e.key=="Enter"||e.key==" ")pickStash(e)};
  } else if(lg){if(lg.includes(c)){d.classList.add("ok");d.tabIndex=0;const pick=()=>{from=d.getBoundingClientRect();act("card",c.k)};d.onmouseenter=()=>{if(window._hovCard!==c.k){window._hovCard=c.k;render()}};d.onmouseleave=()=>{if(window._hovCard===c.k){window._hovCard=null;render()}};d.onfocus=()=>{if(window._hovCard!==c.k){window._hovCard=c.k;render()}};d.onclick=pick;d.onkeydown=e=>{if(e.key=="Enter"||e.key==" ")pick()}}else d.classList.add("no")}
  row.appendChild(d)});
  h.classList.toggle("dealing",dg);panel();

  const tb=$("trumpBar");if(tb){tb.innerHTML="";
    if(trump!==null&&trumpHidden&&!trumpRevealed&&!res){
      const hovCard = (lg && window._hovCard!=null) ? lg.find(x=>x.k===window._hovCard) : null;
      const relLabel = {1:"Left",2:"Partner",3:"Right"};
      const missingOthers = hovCard
        ? [0,1,2,3].filter(p=>p!==me && !(hands[p]||[]).some(x=>x.s===hovCard.s))
        : [];
      const missingNames = missingOthers.map(p=>`${relLabel[(p-me+4)%4]||N(p)} (${N(p)})`);
      if(missingNames.length>0){
        const hint=document.createElement("span");
        hint.style.fontSize="11px";
        hint.style.color="#fde68a";
        hint.textContent=`Missing ${SU[hovCard.s]}: ${missingNames.join(", ")}`;
        tb.appendChild(hint);
      }
      if(me===trumpHolder&&(trumpReqBy>=0||canHolderSelfReveal(me))){
        const lbl = trumpReqBy>=0
          ? `Reveal Trump (Req by ${N(trumpReqBy)})`
          : "Reveal Trump";
        add(tb,lbl,()=>act("reveal",1));
      } else if(canRequestReveal(me)&&trumpReqBy!==me){
        add(tb,"Request Trump Reveal",()=>act("reqReveal",1),"ghost");
      } else if(trumpReqBy===me){
        const sp=document.createElement("span");sp.style.fontSize="11px";sp.style.color="#fde68a";sp.textContent="Reveal requested...";tb.appendChild(sp);
      }
    } else if(trump!==null&&trumpRevealed&&!res){
      const sp=document.createElement("span");
      sp.style.fontSize="11px";
      sp.style.color="#86efac";
      sp.innerHTML=`Trump revealed: ${sym(trump)}`;
      tb.appendChild(sp);
    }
    if(trump!==null && !res && betAmount>0 && handDoubleMult===1 && userCoins>=betAmount){
      add(tb, `Double Pot (+${betAmount} 🪙)`, ()=>act("doublePot", 1), "ghost");
    }
  }
  const reqActive = isTrumpRevealRequiredNow();
  document.body.classList.toggle("trump-red-alert", !!reqActive);
  segs();renderBubbles();if(host)bc()
}

function add(parent,txt,fn,cls){const b=document.createElement("button");b.textContent=txt;if(cls)b.className=cls;b.onclick=fn;parent.appendChild(b)}
const clr=()=>{pk="";$("panel").innerHTML=""};

function panel(){
  const p=$("panel");let key="";
  if(pr&&pr.t!="card"&&(pr.s==me||pr.t=="new"))key=JSON.stringify(pr)+ow;
  if(key===pk)return;pk=key;p.innerHTML="";if(!key)return;
  if(pr.t=="bid"){p.innerHTML=`<p>${pr.f?"Everyone passed. As dealer, you can bid higher, or pass and your bid is 7.":"Your bid: how many of the 13 tricks will your team take?"}</p><div class='btns'></div>`;const b=p.lastChild;
  for(let n=Math.max(7,pr.hi+1);n<=13;n++)add(b,n,()=>{clr();act("bid",n)});add(b,"Pass",()=>{clr();act("bid",0)},"ghost")}
  else if(pr.t=="trump"){
    p.innerHTML=`<p>You won the bid. Choose trump suit &amp; mode:</p>
    <div class='btns' style='margin-bottom:8px'>
      <button type='button' class='seg ${trumpHideChoice?"on":""}' id='mHide'>Hide Trump (Secret)</button>
      <button type='button' class='seg ${!trumpHideChoice?"on":""}' id='mOpen'>Show Openly</button>
    </div>
    <div class='btns'></div>`;
    const b=p.lastChild;
    $("mHide").onclick=()=>{trumpHideChoice=true;pk="";panel()};
    $("mOpen").onclick=()=>{trumpHideChoice=false;pk="";panel()};
    SU.forEach((s,i)=>add(b,s,()=>{clr();act("trump",{s:i,hide:trumpHideChoice})},i%2?"sui red":"sui"));
  }
  else if(pr.t=="stashPick"){
    const sTxt = typeof pr.suit === "number" ? ` (${SU[pr.suit]})` : "";
    p.innerHTML=`<p>Tap <b>1 card</b> from your hand below to stash as hidden trump${sTxt}. It moves to the hidden slot and leaves <b>4 cards</b> in your hand.</p>`;
  }
  else if(pr.t=="new"){
    const m=me%2;
    const payMsg = settleMatchBetPayout(ow);
    p.innerHTML=`<p><b>Match over. ${ow==m?"Your team wins":"The other team wins"}, ${scores[m]} to ${scores[1-m]}.</b>${payMsg}<br><small style="color:#fde68a">Wallet: ${userCoins.toLocaleString()} 🪙 · Next Stake: ${betAmount} 🪙</small></p><div class='btns'></div>`;
    if(host){
      add(p.lastChild, betAmount>0 ? `Play Again (${betAmount} 🪙)` : "New Match (Free)", ()=>{clr();act("new",1)});
      add(p.lastChild, "Change Bet / Lobby", ()=>{
        clr();
        started=false;
        document.body.classList.remove("ingame");
        $("game").hidden=true;
        $("lobby").hidden=false;
        updateWalletUI();
      }, "ghost");
    } else {
      p.lastChild.textContent="Waiting for the host to start a new match.";
    }
  }
}

function suitScore(h,s){const a=h.filter(c=>c.s==s);return a.length*2+a.reduce((t,c)=>t+(c.r==14?3:c.r==13?2:c.r==12?1:0),0)}
const aiTrump=h=>[0,1,2,3].reduce((m,s)=>suitScore(h,s)>suitScore(h,m)?s:m,0);

function aiBid(h,high){
  const t=aiTrump(h);let e=0;
  for(let s=0;s<4;s++){const a=h.filter(c=>c.s==s);
  if(s==t)e+=a.length*.8+a.reduce((x,c)=>x+(c.r==14?1:c.r==13?.7:c.r==12?.5:c.r==11?.3:0),0);
  else{if(a.some(c=>c.r==14))e+=.8;if(a.some(c=>c.r==13))e+=.3}}
  const b=Math.floor(e+3.6+Math.random()*.8-.3),need=Math.max(7,high+1);
  return b>=need&&need<=13?need:0
}

const legalCards=(h,l)=>{if(l===null)return h;const f=h.filter(c=>c.s==l);return f.length?f:h};
const isTrumpActive=()=>trump!==null&&(!trumpHidden||trumpRevealed);
const effTrump=()=>isTrumpActive()?trump:null;
const beats=(c,w,l)=>{const et=effTrump();return c.s==w.s?c.r>w.r:(et!==null&&c.s==et)||(c.s==l&&w.s!=et)};

function aiPickStashCard(p, suitIdx){
  const h=hands[p]||[];
  if(!h.length)return null;
  const nonTrump=h.filter(c=>c.s!==suitIdx);
  if(nonTrump.length){
    return nonTrump.reduce((m,c)=>c.r<m.r?c:m);
  }
  return h.reduce((m,c)=>c.r<m.r?c:m);
}
function stashTrumpCardFromHand(p, cardObj){
  if(!cardObj)return false;
  hands[p]=(hands[p]||[]).filter(c=>c.k!==cardObj.k);
  trumpStashed=true;
  trumpStashCard=dec(cardObj.k);
  trumpStashOwner=p;
  trumpCardKey=cardObj.k;
  return true;
}
function returnStashedTrumpCard(){
  if(!trumpStashed||!trumpStashCard)return;
  const owner=trumpStashOwner>=0?trumpStashOwner:trumpHolder;
  if(owner>=0&&owner<4){
    const exists=(hands[owner]||[]).some(c=>c.k===trumpStashCard.k);
    if(!exists){
      hands[owner]=sort((hands[owner]||[]).concat(dec(trumpStashCard.k)));
    }
    fr=new Set([trumpStashCard.k]);
  }
  trumpStashed=false;
  trumpStashCard=null;
  trumpStashOwner=-1;
  trumpCardKey=null;
}
function triggerTrumpReveal(byWho){
  if(trump===null||!trumpHidden||trumpRevealed)return false;
  trumpRevealed=true;
  trumpReqBy=-1;
  stopRevealWarningLoop();
  window._hovCard=null;
  status=status.map(st=>st==="Req Trump!"?"":st);
  returnStashedTrumpCard();
  info=`Trump revealed: ${sym(trump)}! Hidden card returned to ${N(trumpHolder)}'s hand.`;
  return true;
}

function isMissingLedSuit(p){
  if(p<0||p>3||led===null)return false;
  return !(hands[p]||[]).some(c=>c.s===led);
}
function canHolderSelfReveal(p){
  return trump!==null&&trumpHidden&&!trumpRevealed&&p===trumpHolder&&isMissingLedSuit(p);
}
function canRequestReveal(p){
  return trump!==null&&trumpHidden&&!trumpRevealed&&p!==trumpHolder&&isMissingLedSuit(p);
}
function aiShouldReveal(p){
  if(trump===null||!trumpHidden||trumpRevealed||p!==trumpHolder)return false;
  if(trumpReqBy>=0)return true;
  if(!canHolderSelfReveal(p))return false;
  const w=winnerOf(cur,led);
  const trCards=(hands[p]||[]).filter(c=>c.s===trump);
  if(!trCards.length)return false;
  if(w<0)return true;
  if(w==(p+2)%4)return false;
  return beats(trCards[trCards.length-1],cur[w],led);
}
function aiBotWantsRequest(p){
  if(trump===null||!trumpHidden||trumpRevealed||p===trumpHolder||trumpReqBy===p)return false;
  if(!canRequestReveal(p))return false;
  const w=winnerOf(cur,led);
  if(w>=0&&w==(p+2)%4)return false;
  return true;
}
function winnerOf(cu,l){let w=-1;for(let p=0;p<4;p++){if(!cu[p])continue;if(w<0||beats(cu[p],cu[w],l))w=p}return w}

function aiPlay(p,lg,l){
  const lo=a=>a.reduce((m,c)=>c.r<m.r?c:m),hi=a=>a.reduce((m,c)=>c.r>m.r?c:m);
  const nt=lg.filter(c=>c.s!=trump),tr=lg.filter(c=>c.s==trump);
  if(l===null){const ace=nt.find(c=>c.r==14);if(ace)return ace;
  if(p==bidder&&tr.length&&hi(tr).r>=12)return hi(tr);
  return nt.length?lo(nt):lo(lg)}
  const w=winnerOf(cur,l),follow=lg[0].s==l;
  const dump=()=>follow?lo(lg):lo(nt.length?nt:lg);
  if(w==(p+2)%4)return dump();
  const win=lg.filter(c=>beats(c,cur[w],l));
  return win.length?lo(win):dump()
}

function flyIn(el,f){
  if(!el||!f||RM())return;const t=el.getBoundingClientRect();
  el.animate([{transform:`perspective(700px) translate(${f.left+f.width/2-t.left-t.width/2}px,${f.top+f.height/2-t.top-t.height/2}px) rotateX(55deg) rotateZ(-14deg) scale(.8)`,opacity:.7},{transform:"none",opacity:1}],{duration:400,easing:"cubic-bezier(.2,.8,.2,1)"})
}

async function sweep(w){
  if(RM())return;const v=V(w),to=$(v==0?"hand":"seat"+v).getBoundingClientRect();
  const as=[0,1,2,3].map(q=>$("slot"+q).firstChild).filter(Boolean).map(el=>{const r=el.getBoundingClientRect();
  return el.animate([{transform:"none",opacity:1},{transform:`translate(${to.left+to.width/2-r.left-r.width/2}px,${to.top+to.height/2-r.top-r.height/2}px) scale(.5) rotateZ(140deg)`,opacity:0}],{duration:450,easing:"ease-in",fill:"forwards"}).finished});
  await Promise.all(as)
}

function reveal(){
  if(RM())return;document.querySelectorAll("#hand .nw").forEach((el,i)=>el.animate([{transform:"perspective(600px) rotateY(-90deg)"}],{duration:260,delay:i*35,fill:"backwards",easing:"ease-out"}))
}

async function dealShow(n,shuf){
  if(RM())return;
  const d=$("dlr"),dk=$("deck"),sv=$("dsvg");d.hidden=false;
  d.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:250});await sleep(250);
  if(shuf){$("hl").animate([{transform:"translateX(0) rotate(0)"},{transform:"translateX(-16px) rotate(-10deg)"},{transform:"translateX(8px) rotate(0)"}],{duration:380,iterations:3,easing:"ease-in-out"});
  $("hr").animate([{transform:"translateX(0) rotate(0)"},{transform:"translateX(16px) rotate(10deg)"},{transform:"translateX(-8px) rotate(0)"}],{duration:380,iterations:3,easing:"ease-in-out"});
  sv.animate([{transform:"translateY(0)"},{transform:"translateY(-4px)"},{transform:"translateY(0)"}],{duration:380,iterations:3});await sleep(1150)}
  const f=dk.getBoundingClientRect();
  for(let c=0;c<n;c++)for(let k=1;k<=4;k++){const v=V((dealer+4-k)%4),t=$(v==0?"hand":"seat"+v).getBoundingClientRect();
  const el=document.createElement("div");el.className="back fly";el.style.left=f.left+f.width/2-18+"px";el.style.top=f.top+f.height/2-25+"px";document.body.appendChild(el);
  const a=el.animate([{transform:"none",opacity:1},{transform:`translate(${t.left+t.width/2-f.left-f.width/2}px,${t.top+t.height/2-f.top-t.height/2}px) rotate(${Math.floor(Math.random()*60-30)}deg) scale(.7)`,opacity:.9}],{duration:320,easing:"ease-out",fill:"forwards"});
  a.onfinish=()=>el.remove();
  sv.animate([{transform:"rotate(0)"},{transform:`rotate(${v==3?4:v==1?-4:0}deg)`},{transform:"rotate(0)"}],{duration:120});
  await sleep(n==5?60:48)}
  await sleep(350);
  const out=d.animate([{opacity:1},{opacity:0}],{duration:250,fill:"forwards"});await out.finished;d.hidden=true;out.cancel()
}

/* ---- host-side game engine ---- */
const wait=(p,t,bot)=>new Promise(r=>{pend={p,t,res:r,bot}});

let revealWarnTimer = null, revealWarnCount = 0;
function isTrumpRevealRequiredNow(){
  return trump!==null && trumpHidden && !trumpRevealed && trumpReqBy>=0 && trumpHolder>=0 && occ[trumpHolder];
}
function startRevealWarningLoop(){
  if(revealWarnTimer) return;
  revealWarnTimer = setInterval(()=>{
    if(!isTrumpRevealRequiredNow()){
      stopRevealWarningLoop();
      return;
    }
    revealWarnCount++;
    const bang = revealWarnCount % 2 === 0 ? "🚨" : "⚠️";
    info = `${bang} Warning: ${N(trumpReqBy)} requested to reveal trump! No card can be played until you click "Reveal Trump"!`;
    if(typeof render === "function") render();
  }, 1400);
}
function stopRevealWarningLoop(){
  if(revealWarnTimer){ clearInterval(revealWarnTimer); revealWarnTimer = null; }
  revealWarnCount = 0;
}

function onMove(p,t,v){
  if(t=="card" && trump!==null && trumpHidden && !trumpRevealed && trumpReqBy>=0 && p===trumpHolder){
    startRevealWarningLoop();
    info = `⚠️ Warning: ${N(trumpReqBy)} requested to reveal trump! Click "Reveal Trump" first before playing a card!`;
    render();
    return;
  }
  if(!pend||pend.p!==p||pend.t!==t)return;let val;
  if(t=="bid"){v=+v;if(v!==0&&!(Number.isInteger(v)&&v>=Math.max(7,pr.hi+1)&&v<=13))return;val=v}
  else if(t=="trump"){
    if(typeof v==="object"&&v!==null){const s=+v.s;if(!(s>=0&&s<4))return;val={s,hide:!!v.hide};}
    else {const s=+v;if(!(s>=0&&s<4))return;val={s,hide:true};}
  }
  else if(t=="stashPick"){val=(hands[p]||[]).find(x=>x.k===+v)||(hands[p]||[])[0];if(!val)return}
  else if(t=="card"){val=legalCards(hands[p],led).find(x=>x.k===+v);if(!val)return}
  else if(t=="new")val=1;else return;
  const r=pend;pend=null;pr=null;r.res(val)
}

function handleTrumpAction(p,t,v){
  if(t==="doublePot"){
    if(trump!==null && !res && betAmount>0 && handDoubleMult===1){
      if(p===me){
        if(userCoins < betAmount) return true;
        userCoins -= betAmount;
        saveWallet();
      }
      handDoubleMult = 2;
      tablePot += betAmount * 4;
      info = `🔥 ${N(p)} DOUBLED the table stakes! Total Pot is now ${tablePot.toLocaleString()} 🪙!`;
      render();
    }
    return true;
  }
  if(t==="reqReveal"){
    if(canRequestReveal(p)){
      trumpReqBy=p;
      info=`${N(p)} requested to reveal trump!`;
      if(trumpHolder>=0&&!occ[trumpHolder]){
        triggerTrumpReveal(trumpHolder);
      }
      render();
    }
    return true;
  }
  if(t==="reveal"){
    if(trump!==null&&trumpHidden&&!trumpRevealed&&p===trumpHolder&&(trumpReqBy>=0||canHolderSelfReveal(p))){
      triggerTrumpReveal(p);
      render();
    }
    return true;
  }
  return false;
}
function act(t,v){
  if(t==="card" && trump!==null && trumpHidden && !trumpRevealed && trumpReqBy>=0 && me===trumpHolder){
    startRevealWarningLoop();
    info = `⚠️ Warning: ${N(trumpReqBy)} requested to reveal trump! Click "Reveal Trump" first before playing a card!`;
    render();
    return;
  }
  if(t==="reqReveal"||t==="reveal"||t==="doublePot"){
    if(host){handleTrumpAction(me,t,v);return;}
    if(room){room.emit("mv",{t,v}).catch(()=>{});return;}
  }
  if(host)onMove(me,t,v);else if(room)room.emit("mv",{t,v}).catch(()=>{})
}

async function getBid(p,high,force){
  turn=p;info=force?`${N(p)} deals and must bid.`:`${N(p)} to bid.`;let b;
  if(occ[p]){pr={s:p,t:"bid",hi:high,f:force};render();b=await wait(p,"bid",()=>aiBid(hands[p],high))}
  else{render();await sleep(800);b=aiBid(hands[p],high)}
  return force&&!b?7:b
}

let stashResolver = null;
function completeStashPick(cardKey){
  const k = +cardKey;
  const h = hands[me] || [];
  const chosen = h.find(c => c.k === k) || h[0] || null;
  if(!chosen) return false;
  stashTrumpCardFromHand(me, chosen);
  trumpPickMode = false;
  pr = null;
  pend = null;
  info = `${RL[chosen.r]||chosen.r}${SU[chosen.s]} stashed in hidden slot. You now have ${hands[me].length} cards in hand.`;
  render();
  if(stashResolver){
    const fn = stashResolver;
    stashResolver = null;
    fn(chosen);
  }
  return true;
}

async function getTrump(p){
  turn=p;info=`${N(p)} is choosing trump.`;
  if(occ[p]){
    pr={s:p,t:"trump"};render();
    const chosen=await wait(p,"trump",()=>({s:aiTrump(hands[p]),hide:true,stashCard:null}));
    if(chosen.hide){
      trump=chosen.s;trumpHidden=true;trumpRevealed=false;trumpHolder=p;trumpReqBy=-1;
      dg=false;fr=null;
      trumpPickMode=true;
      pr={s:p,t:"stashPick",suit:chosen.s};
      info=`Which of these 5 cards do you want to stash as hidden trump? Tap 1 card (4 cards will remain in your hand).`;
      render();
      const pickedCard=await new Promise(r=>{
        stashResolver = r;
        pend={p,t:"stashPick",res:(val)=>{
          stashResolver = null;
          r(val);
        },bot:()=>{
          const h=hands[p]||[];
          return h.find(c=>c.s===chosen.s)||h[0]||null;
        }};
      });
      trumpPickMode=false;
      pr=null;
      if(pickedCard && !trumpStashed)stashTrumpCardFromHand(p,pickedCard);
      render();
      return {...chosen,stashed:!!(pickedCard||trumpStashed)};
    }
    return chosen;
  }
  render();await sleep(800);
  const s=aiTrump(hands[p]);
  const botHide=true;
  trump=s;trumpHidden=botHide;trumpRevealed=!botHide;trumpHolder=p;trumpReqBy=-1;
  const stashPick=aiPickStashCard(p,s);
  if(stashPick)stashTrumpCardFromHand(p,stashPick);
  render();
  return {s,hide:botHide,stashCard:stashPick};
}

async function getCard(p,lg){
  turn=p;info=`${N(p)} to play.`;
  if(!occ[p] && aiBotWantsRequest(p)){
    trumpReqBy=p;
    status[p]="Req Trump!";
    info=led!==null
      ? `⚠️ ${N(p)} has no ${SU[led]} — requested to reveal trump!`
      : `⚠️ ${N(p)} requested to reveal trump!`;
    render();await sleep(850);
    if(!occ[trumpHolder] && aiShouldReveal(trumpHolder)){
      triggerTrumpReveal(trumpHolder);
      status[p]="";
      render();await sleep(650);
    }
  } else if(!occ[p] && trump!==null && trumpHidden && !trumpRevealed && p===trumpHolder && canHolderSelfReveal(p) && aiShouldReveal(p)){
    triggerTrumpReveal(p);
    info=`${N(p)} revealed trump!`;
    render();await sleep(650);
  }
  while(isTrumpRevealRequiredNow()){
    startRevealWarningLoop();
    info=`⚠️ Warning: ${N(trumpReqBy)} requested to reveal trump! No play will happen until you reveal trump!`;
    render();
    await sleep(400);
  }
  stopRevealWarningLoop();
  if(occ[p]){
    pr={s:p,t:"card"};
    const tok = Date.now() + "-" + p + "-" + (hands[p]||[]).length;
    render();
    if(online) startOnlineTurnTimer(p, tok);
    const played = await wait(p,"card",()=>aiPlay(p,lg,led));
    clearOnlineTimer();
    return played;
  }
  clearOnlineTimer();
  render();await sleep(700);return aiPlay(p,lg,led)
}

async function round(){
  deal();playedCards=[];trump=null;trumpHidden=false;trumpRevealed=false;trumpCardKey=null;trumpReqBy=-1;trumpHolder=-1;trumpStashed=false;trumpStashCard=null;trumpStashOwner=-1;trumpPickMode=false;bidTeam=-1;tw=[0,0];tp=[0,0,0,0];cur=[null,null,null,null];status=["","","",""];turn=-1;contract="";res=null;pr=null;led=null;
  info=`New hand. ${N(dealer)} deals, ${N((dealer+3)%4)} bids first.`;
  fr=new Set(hands.flat().map(c=>c.k));dg=true;render();await dealShow(5,true);dg=false;render();reveal();fr=null;await sleep(500);
  let high=0,hb=-1;
  for(let i=1;i<=4;i++){const p=(dealer+4-i)%4,force=i==4&&hb<0;const b=await getBid(p,high,force);
  if(b){high=b;hb=p}status[p]=b?"Bid "+b:"Pass";contract=hb>=0?`Highest bid: <b>${high}</b> by ${N(hb)}`:"";turn=-1;render()}
  bidder=hb;bidVal=high;bidTeam=hb%2;status=["","","",""];
  contract=`${N(hb)} won the bid with <b>${high}</b>.`;
  const tChoice=await getTrump(hb);
  trump=tChoice.s;trumpHidden=!!tChoice.hide;trumpRevealed=!trumpHidden;trumpHolder=hb;trumpReqBy=-1;
  if(trumpHidden&&!trumpStashed){
    const h=hands[hb]||[];
    const match=h.find(c=>c.s===trump)||h[0];
    if(match)stashTrumpCardFromHand(hb,match);
  }
  if(trumpHidden){
    contract=`Contract: <b>${high}</b> by ${N(hb)} · Trump hidden (card stashed)`;
  } else {
    trumpCardKey=null;
    contract=`Contract: <b>${high}</b> by ${N(hb)}, trump ${sym(trump)}`;
  }
  turn=-1;
  info="Dealing remaining cards so each player has 13.";render();await sleep(500);
  const allRem=rest.flat();
  for(let i=allRem.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[allRem[i],allRem[j]]=[allRem[j],allRem[i]]}
  let ptr=0;
  const added=[];
  for(let p=0;p<4;p++){
    const stashedCount=(trumpStashed&&trumpStashOwner===p)?1:0;
    const needCards=13-stashedCount-(hands[p]||[]).length;
    const slice=allRem.slice(ptr,ptr+Math.max(0,needCards));
    ptr+=Math.max(0,needCards);
    added.push(slice);
    hands[p]=sort((hands[p]||[]).concat(slice));
  }
  fr=new Set(added.flat().map(c=>c.k));dg=true;render();await dealShow(8,false);dg=false;render();reveal();await sleep(700);fr=null;
  let lead=(hb+3)%4;
  info=`${N(hb)} won the bid; ${N(lead)} (to their right) leads the first trick.`;render();await sleep(800);
  for(let t=0;t<13;t++){cur=[null,null,null,null];led=null;
  for(let i=0;i<4;i++){const p=(lead+4-i)%4,lg=legalCards(hands[p],led);const c=await getCard(p,lg);
  hands[p]=hands[p].filter(x=>x!==c);cur[p]=c;if(c&&!playedCards.includes(c.k))playedCards.push(c.k);if(i==0)led=c.s;turn=-1;render()}
  const w=winnerOf(cur,led);tw[w%2]++;tp[w]++;info=`${N(w)} takes the trick.`;status=["","","",""];status[w]="Trick";render();
  await sleep(1100);await sweep(w);status[w]="";lead=w}
  cur=[null,null,null,null];led=null;
  const bt=bidder%2,ot=1-bt,made=tw[bt]>=bidVal,need=Math.min(5,13-bidVal),db=made?(bidVal==13?16:bidVal):-bidVal,dd=tw[ot]>=need?need:-need;
  clearOnlineTimer();
  scores[bt]+=db;scores[ot]+=dd;res={bt,bv:bidVal,bk:tw[bt],made,db,need,ok:tw[ot],dd};turn=-1;render()
}

function waitNext(){
  return new Promise(r=>{const o=(scores[0]>=target||scores[1]>=target)&&scores[0]!==scores[1];
  if(!o){nx=true;render();setTimeout(()=>{nx=false;dealer=(dealer+3)%4;r()},4500);return}
  ow=scores[0]>scores[1]?0:1;pr={s:0,t:"new"};pend={p:0,t:"new",res:()=>{scores=[0,0];dealer=0;pr=null;ow=-1;collectMatchEntryBets();r()},bot:()=>1};render()})
}

async function hostLoop(){
  for(;;){
    try{
      await round();
      await waitNext();
    }catch(err){
      console.error("Round error:", err);
      await sleep(500);
    }
  }
}

/* ---- online ---- */
const QUICK_MSGS = ["Nice play!", "Good bid!", "Watch out!", "Lucky card!", "GG!"];
let chatBubbles = ["","","",""], chatTimers = [null,null,null,null], turnSec = 0, turnIv = null;

function showBubble(seatIdx, text){
  if(seatIdx < 0 || seatIdx > 3) return;
  chatBubbles[seatIdx] = text;
  if(chatTimers[seatIdx]) clearTimeout(chatTimers[seatIdx]);
  chatTimers[seatIdx] = setTimeout(()=>{ chatBubbles[seatIdx] = ""; renderBubbles(); }, 3200);
  renderBubbles();
}

function renderBubbles(){
  document.querySelectorAll(".cbubble").forEach(el=>el.remove());
  for(let v=1; v<4; v++){
    const p = P(v), txt = chatBubbles[p];
    if(txt){
      const el = document.createElement("div");
      el.className = "cbubble";
      el.textContent = txt;
      $("seat"+v).appendChild(el);
    }
  }
  if(chatBubbles[me]){
    const el = document.createElement("div");
    el.className = "cbubble";
    el.style.top = "-32px";
    el.style.left = "36px";
    el.textContent = chatBubbles[me];
    $("mine").appendChild(el);
  }
}

function sendQuickChat(txt){
  if(!txt) return;
  showBubble(me, txt);
  if(online && room){
    room.emit("ch", { s: me, m: txt }).catch(()=>{});
  }
}

function initQuickChat(){
  const box = $("qchatBtns");
  if(!box || box.childElementCount) return;
  QUICK_MSGS.forEach(m=>{
    const b = document.createElement("button");
    b.type = "button";
    b.className = "qbtn";
    b.textContent = m;
    b.onclick = ()=>sendQuickChat(m);
    box.appendChild(b);
  });
}

function copyText(txt, btn, okLabel){
  if(!txt) return;
  const done = ()=>{
    if(!btn) return;
    const prev = btn.textContent;
    btn.textContent = okLabel || "Copied!";
    setTimeout(()=>{ btn.textContent = prev; }, 1600);
  };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done).catch(()=>{
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      try{ document.execCommand("copy"); }catch(e){}
      ta.remove();
      done();
    });
  } else {
    done();
  }
}

function inviteUrl(){
  try{
    const u = new URL(location.href);
    u.searchParams.set("table", code.toUpperCase());
    return u.toString();
  }catch(e){
    return location.href;
  }
}

const ONLINE_TURN_LIMIT = 15;
let onlineLeft = 0, onlineTimerId = null, autoPlayedKey = "";

function clearOnlineTimer(){
  if(onlineTimerId){ clearInterval(onlineTimerId); onlineTimerId = null; }
  onlineLeft = 0;
  document.querySelectorAll(".turn-ring, .turn-seconds").forEach(el=>el.remove());
}

function updateTurnRing(){
  document.querySelectorAll(".turn-ring, .turn-seconds").forEach(el=>el.remove());
  if(!online || !started || res || !pr || pr.t !== "card" || onlineLeft <= 0) return;
  const avatar = document.querySelector(`.av[data-seat="${pr.s}"]`);
  if(!avatar) return;
  const progress = Math.max(0, Math.min(100, (onlineLeft / ONLINE_TURN_LIMIT) * 100));
  avatar.style.setProperty("--turn-progress", progress);
  const ring = document.createElement("span");
  ring.className = "turn-ring";
  avatar.appendChild(ring);
  const seconds = document.createElement("span");
  seconds.className = "turn-seconds";
  seconds.textContent = `${onlineLeft}`;
  avatar.appendChild(seconds);
}

function updateTimerBadge(){
  // Kept as a compatibility hook; the countdown is now shown around the active avatar.
  updateTurnRing();
}

function startOnlineTurnTimer(targetSeat, turnToken){
  clearOnlineTimer();
  if(!online || !started || res) return;
  onlineLeft = ONLINE_TURN_LIMIT;
  updateTurnRing();
  onlineTimerId = setInterval(()=>{
    if(!online || !started || res || !pr || pr.t !== "card" || pr.s !== targetSeat){
      clearOnlineTimer();
      return;
    }
    onlineLeft -= 1;
    if(onlineLeft < 0) onlineLeft = 0;
    updateTurnRing();
    if(onlineLeft === 0){
      const actKey = `${turnToken}-${targetSeat}`;
      if(autoPlayedKey === actKey) return;
      autoPlayedKey = actKey;
      clearOnlineTimer();
      const lg = legalCards(hands[targetSeat] || [], led);
      const chosen = lg && lg.length ? aiPlay(targetSeat, lg, led) : null;
      if(chosen){
        if(host){
          onMove(targetSeat, "card", chosen.k);
        } else if(targetSeat === me && room){
          const handEl = $("hand");
          const cardNodes = [...handEl.querySelectorAll(".card.ok")];
          const matchNode = cardNodes.find(el => {
            const rLabel = RL[chosen.r] || String(chosen.r);
            return el.firstElementChild && el.firstElementChild.textContent === rLabel && el.children[1] && el.children[1].textContent === SU[chosen.s];
          });
          if(matchNode) from = matchNode.getBoundingClientRect();
          act("card", chosen.k);
        }
      }
    }
  }, 1000);
}
const snap=()=>({go:started?1:2,btAmt:betAmount,tPot:tablePot,hMult:handDoubleMult,h:hands.map(h=>h.map(c=>c.k)),pc:playedCards,tr:trump,thid:trumpHidden?1:0,trev:trumpRevealed?1:0,treq:trumpReqBy,thld:trumpHolder,tst:trumpStashed?1:0,tsh:trumpStashCard?trumpStashCard.k:-1,tso:trumpStashOwner,bd:bidder,bv:bidVal,bt:bidTeam,tw,tp,sc:scores,dl:dealer,c:cur.map(c=>c?c.k:-1),st:status,tn:turn,inf:info,ct:contract,pr,ld:led,nm,rs:res,nx:nx?1:0,ow,tg:target,dg:dg?1:0,fr:fr?[...fr]:null,pl:occ});
function bc(){if(!online||!host||!room||bcT)return;bcT=setTimeout(()=>{bcT=null;try{room.emit("st",snap()).catch(()=>{})}catch(e){}},100)}
function apply(S){
  if(online && !host && room && room.myId) myPeer = room.myId;
  const a=x=>Array.isArray(x)?x:[];
  if(typeof S.btAmt==="number" && S.btAmt!==betAmount){betAmount=S.btAmt;updateWalletUI();}
  if(typeof S.tPot==="number")tablePot=S.tPot;
  if(typeof S.hMult==="number")handDoubleMult=S.hMult;
  if(S.go===1 && !matchBetPaid && betAmount>0 && userCoins>=betAmount){userCoins-=betAmount;saveWallet();matchBetPaid=true;}
  hands=a(S.h).map(h=>a(h).map(k=>dec(+k)));while(hands.length<4)hands.push([]);
  playedCards=a(S.pc).map(Number);trump=S.tr==null?null:+S.tr;trumpHidden=!!S.thid;trumpRevealed=S.trev==null?!trumpHidden:!!S.trev;trumpReqBy=S.treq==null?-1:+S.treq;trumpHolder=S.thld==null?-1:+S.thld;trumpStashed=!!S.tst;trumpStashOwner=S.tso==null?-1:+S.tso;trumpStashCard=(trumpStashed&&S.tsh!=null&&+S.tsh>=0&&me===trumpStashOwner)?dec(+S.tsh):null;if(me!==trumpHolder)trumpCardKey=null;bidder=+S.bd||0;bidVal=+S.bv||0;bidTeam=S.bt==null?-1:+S.bt;tw=a(S.tw).map(Number);tp=a(S.tp).map(Number);while(tp.length<4)tp.push(0);scores=a(S.sc).map(Number);dealer=+S.dl||0;
  cur=a(S.c).map(k=>k<0?null:dec(+k));status=a(S.st).map(String);turn=S.tn==null?-1:+S.tn;info=safe(S.inf);contract=safe(S.ct);pr=S.pr||null;led=S.ld==null?null:+S.ld;
  nm=a(S.nm).map(n=>String(n).slice(0,12));res=S.rs||null;nx=!!S.nx;ow=S.ow==null?-1:+S.ow;target=+S.tg||41;dg=!!S.dg;fr=S.fr?new Set(a(S.fr)):null;occ=a(S.pl);
  const i=occ.indexOf(myPeer);if(i>=0)me=i;render();
  if(!host && online && started && !res && pr && pr.t==="card"){
    const tok = `${pr.s}-${(hands[pr.s]||[]).length}-${cur.filter(Boolean).length}`;
    if(!onlineTimerId) startOnlineTurnTimer(pr.s, tok);
  } else if(!host) {
    clearOnlineTimer();
  }
}
const nick=()=>String($("nick").value||"").replace(/[^\p{L}\p{N} _.-]/gu,"").trim().slice(0,12);
const msg=t=>{$("lmsg").innerHTML=t};

function makePeerRoom(roomName, asHost){
  return new Promise((resolve, reject)=>{
    if(typeof Peer === "undefined"){
      return reject(new Error("PeerJS library failed to load"));
    }
    const cleanSlug = String(roomName).toLowerCase().replace(/[^a-z0-9-]/g, "");
    const hostPeerId = "italy-v4-" + cleanSlug;
    const myPeerId = asHost
      ? hostPeerId
      : "italy-v4-" + cleanSlug + "-" + Math.random().toString(36).slice(2, 7);

    const peer = new Peer(myPeerId, { debug: 0 });
    const handlers = {};
    const peerListeners = [];
    const conns = new Map();
    const peersMeta = new Map();
    peersMeta.set(myPeerId, { peer: myPeerId, isMe: true, sameTab: true });

    const fire = (ev, payload)=>{
      (handlers[ev] || []).forEach(fn=>{
        try{ fn(payload); }catch(err){ console.error(err); }
      });
    };
    const firePeers = (change)=>{
      peerListeners.forEach(fn=>{
        try{ fn(change); }catch(err){ console.error(err); }
      });
    };

    const attachConn = (conn)=>{
      conns.set(conn.peer, conn);
      if(!peersMeta.has(conn.peer)){
        peersMeta.set(conn.peer, { peer: conn.peer, isMe: false, sameTab: false });
      }
      conn.on("open", ()=>{
        firePeers({ joined: [{ peer: conn.peer }], left: [] });
        if(asHost && started){
          try{ conn.send({ ev: "st", data: snap() }); }catch(e){}
        }
      });
      conn.on("data", (msg)=>{
        if(!msg || !msg.ev) return;
        fire(msg.ev, { peer: conn.peer, data: msg.data });
      });
      const cleanup = ()=>{
        if(conns.has(conn.peer)){
          conns.delete(conn.peer);
          peersMeta.delete(conn.peer);
          firePeers({ joined: [], left: [{ peer: conn.peer }] });
        }
      };
      conn.on("close", cleanup);
      conn.on("error", cleanup);
    };

    const api = {
      myId: myPeerId,
      on(ev, fn){
        if(!handlers[ev]) handlers[ev] = [];
        handlers[ev].push(fn);
      },
      onPeers(fn){
        peerListeners.push(fn);
      },
      peers(){
        return [...peersMeta.values()];
      },
      async emit(ev, data){
        const packet = { ev, data };
        if(asHost){
          conns.forEach(conn=>{
            if(conn.open){
              try{ conn.send(packet); }catch(e){}
            }
          });
        } else {
          const hostConn = conns.get(hostPeerId);
          if(hostConn && hostConn.open){
            hostConn.send(packet);
          }
        }
      }
    };

    let settled = false;
    const timer = setTimeout(()=>{
      if(!settled){
        settled = true;
        reject(new Error("Connection timeout"));
      }
    }, 10000);

    peer.on("open", ()=>{
      peer.on("connection", (conn)=>{
        attachConn(conn);
      });
      if(!asHost){
        const conn = peer.connect(hostPeerId, { reliable: true });
        attachConn(conn);
        conn.on("open", ()=>{
          if(!settled){
            settled = true;
            clearTimeout(timer);
            resolve(api);
          }
        });
        conn.on("error", (err)=>{
          if(!settled){
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        });
      } else if(!settled){
        settled = true;
        clearTimeout(timer);
        resolve(api);
      }
    });

    peer.on("error", (err)=>{
      if(!settled){
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    });
  });
}

async function rtm(asHost = true){
  try{
    if(window.claude && typeof claude.use==="function"){
      const r = await claude.use("room");
      if(r) return r;
    }
  }catch(e){}
  return {
    async join(roomName){
      return await makePeerRoom(roomName, asHost);
    }
  };
}

const NOROOM="Online multiplayer room could not be initialized. Check your internet connection or try again.";
function showGame(){$("lobby").hidden=true;$("game").hidden=false;started=true;document.body.classList.add("ingame");initQuickChat();renderBubbles()}
function lobbyHost(){if(started)return;const lab=["You (host)","Opponent","Partner","Opponent"];
const rows=[0,2,1,3].map(i=>`<div class="seatrow"><span>${lab[i]}</span><b>${occ[i]?N(i):"computer (bot)"}</b></div>`).join("");const n=occ.filter(Boolean).length;
msg(`Table code <b class="code">${code.toUpperCase()}</b><br>Share the code or invite link so friends can join.<div class="inv-row"><button type="button" class="ghost inv-btn" id="bCopyCode">Copy code</button><button type="button" class="ghost inv-btn" id="bCopyLink">Copy invite link</button></div><div class="seats">${rows}</div>${n}/4 human players seated`);
const cc=$("bCopyCode"),cl=$("bCopyLink");
if(cc)cc.onclick=()=>copyText(code.toUpperCase(),cc,"Code copied");
if(cl)cl.onclick=()=>copyText(inviteUrl(),cl,"Link copied");
$("bStart").textContent=n==4?"Start game with 4 friends":"Start now (bots fill open seats)";$("bStart").className=n==4?"":"ghost"}
function seatPeer(peer,name){let s=occ.indexOf(peer);if(s<0){s=[2,1,3].find(i=>!occ[i]);if(s==null)return;occ[s]=peer}
nm[s]=String(name||"Friend").replace(/[^\p{L}\p{N} _.-]/gu,"").trim().slice(0,12)||"Friend";lobbyHost();bc()}
function drop(i){occ[i]=null;nm[i]=BOT[i];if(pend&&pend.p==i&&pend.t!="new"){const r=pend;pend=null;pr=null;r.res(r.bot())}lobbyHost();bc()}

$("bSolo").onclick=()=>{if(betAmount>userCoins){msg("Not enough coins! Lower your bet or claim free coins.");return;}host=true;online=false;me=0;occ=["me",null,null,null];nm=[nick()||"You","West","North","East"];collectMatchEntryBets();showGame();hostLoop()};
$("bHost").onclick=async()=>{
  if(betAmount>userCoins){msg("Not enough coins! Lower your bet or claim free coins.");return;}
  msg("Connecting to the online room… this can take up to 10 seconds.");
  const rt=await rtm(true);if(!rt)return msg(NOROOM);
  code=(Math.random().toString(36)+"0000").slice(2,6);
  try{room=await rt.join("tarneeb-"+code)}catch(e){return msg("Couldn’t open an online table ("+esc((e&&(e.code||e.message))||"unknown error")+"). Try again.")}
  online=true;host=true;me=0;myPeer=room.myId||"host";occ=[myPeer,null,null,null];nm=[nick()||"Host",BOT[1],BOT[2],BOT[3]];
  room.on("jn",m=>{if(host)seatPeer(m.peer,m.data&&m.data.n)});
  room.on("mv",m=>{const s=occ.indexOf(m.peer),d=m.data||{};if(s>0){if(!handleTrumpAction(s,d.t,d.v))onMove(s,d.t,d.v)}});
  room.on("ch",m=>{const s=occ.indexOf(m.peer),d=m.data||{};if(s>0&&d.m){const txt=String(d.m).slice(0,32);showBubble(s,txt);try{room.emit("ch",{s,m:txt}).catch(()=>{})}catch(e){}}});
  room.onPeers(ch=>{ch.left.forEach(pe=>{const i=occ.indexOf(pe.peer);if(i>0)drop(i)});if(ch.joined.length)bc()});
  document.querySelector(".join").hidden=true;$("bSolo").hidden=true;$("bHost").hidden=true;$("bStart").hidden=false;lobbyHost()
};
$("bStart").onclick=()=>{collectMatchEntryBets();showGame();hostLoop()};
$("bJoin").onclick=async()=>{
  const c=$("code").value.trim().toLowerCase().replace(/[^a-z0-9]/g,"");if(c.length<3)return msg("Enter the table code first.");
  msg("Connecting to the online room… this can take up to 10 seconds.");
  const rt=await rtm(false);if(!rt)return msg(NOROOM);
  try{room=await rt.join("tarneeb-"+c)}catch(e){return msg("Couldn’t join that table ("+esc((e&&(e.code||e.message))||"unknown error")+"). Try again.")}
  online=true;host=false;myPeer=room.myId||null;msg("Looking for the table…");
  room.on("st",m=>{
    if(hostPeer&&m.peer!==hostPeer)return;const S=m.data;if(!S||!S.go)return;hostPeer=m.peer;lastSt=Date.now();
    myPeer=room.myId||((room.peers().find(p=>p.isMe)||{}).peer);
    if(!Array.isArray(S.pl)||S.pl.indexOf(myPeer)<0){if(!started)msg("Connected. Waiting for a seat. The table may be full.");return}
    if(S.go==2){matchBetPaid=false;matchPayoutDone=false;msg(`You’re seated. Table stake: ${(S.btAmt||0)>0?(S.btAmt+" 🪙"):"Free"}. Waiting for host… ${S.pl.filter(Boolean).length}/4 joined`);return}
    if(!started)showGame();try{apply(S)}catch(e){}
  });
  room.on("ch",m=>{const d=m.data||{};if(d.m&&typeof d.s==="number"){const senderIdx=d.s;if(senderIdx!==me)showBubble(senderIdx,String(d.m).slice(0,32));}});
  const jn=()=>room.emit("jn",{n:nick()||"Friend"}).catch(()=>{});jn();
  setInterval(()=>{if(!started)jn()},1500);
  setInterval(()=>{if(started&&Date.now()-lastSt>9000)$("info").textContent="Lost connection to the host."},3000)
};
document.querySelectorAll(".seg").forEach(b=>b.onclick=()=>{if(!host)return;target=+b.dataset.t;segs();if(started)render()});
setInterval(()=>{if(host&&online&&started)bc()},3000);
segs();

// Auto-fill table code from ?table=XXXX query string if present
try{
  const qp = new URLSearchParams(location.search).get("table");
  if(qp && $("code")) $("code").value = qp.trim().toUpperCase().slice(0, 6);
}catch(e){}
</script>
</body>
</html>
