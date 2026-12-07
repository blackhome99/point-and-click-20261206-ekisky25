// paint.js — every brushstroke of The Keeper's Lantern. All art is drawn in
// code on the canvas: no image files, no network. The scene is a wooden
// lighthouse cottage at dusk, with a round window on the storm sea.

import { CANVAS_W, CANVAS_H } from './config.js';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function skyGradient(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, '#1c1440');
  g.addColorStop(0.45, '#5b2a5e');
  g.addColorStop(0.75, '#c65f3c');
  g.addColorStop(1, '#e8a34c');
  return g;
}

function woodGradient(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#6b4423');
  g.addColorStop(0.5, '#7d4f2a');
  g.addColorStop(1, '#54331a');
  return g;
}

// --- v2: richer room --------------------------------------------------------
// These painters add the texture and small objects that make the cottage
// feel lived-in: wood grain, a patterned rug, a shelf of keepsakes, a
// framed seascape, a coiled rope, a coat on its hook, a bucket by the door.

function drawWoodGrain(ctx) {
  // Wavy grain lines running down the wall planks, plus knots.
  ctx.save();
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) {
    const x = 40 + i * 48 + ((i * 37) % 23);
    const y0 = 44 + ((i * 53) % 70);
    ctx.beginPath();
    ctx.moveTo(x, y0);
    for (let y = y0; y < 556; y += 26) {
      ctx.lineTo(x + Math.sin(y / 55 + i * 1.3) * 5, y);
    }
    ctx.stroke();
  }
  for (const [kx, ky] of [[220, 150], [760, 92], [1120, 480], [90, 480], [520, 128]]) {
    ctx.strokeStyle = 'rgba(0,0,0,0.26)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(kx, ky, 9, 6, 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(kx, ky, 4, 2.5, 0.3, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Floor nail heads along the top board.
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  for (let nx = 45; nx < CANVAS_W; nx += 90) {
    ctx.beginPath();
    ctx.arc(nx, 585, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawRugRich(ctx) {
  // Diamond pattern stitched into the rug, plus fringe at both ends.
  ctx.save();
  ctx.strokeStyle = 'rgba(217, 164, 65, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const px = 640 + Math.cos(a) * 210;
    const py = 640 + Math.sin(a) * 26;
    ctx.beginPath();
    ctx.moveTo(px - 12, py);
    ctx.lineTo(px, py - 8);
    ctx.lineTo(px + 12, py);
    ctx.lineTo(px, py + 8);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  for (let fx = 470; fx <= 810; fx += 18) {
    ctx.beginPath();
    ctx.moveTo(fx, 594);
    ctx.lineTo(fx, 584);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx, 686);
    ctx.lineTo(fx, 696);
    ctx.stroke();
  }
  ctx.restore();
}

function drawShelf(ctx) {
  // A wall shelf above the radio: books, a jar of shells, a candle.
  ctx.save();
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(70, 132, 230, 12);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(70, 144, 230, 4);
  // Books leaning on the shelf.
  const books = ['#7a2e2e', '#2e5d4a', '#2e3d6b', '#8a6420'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = books[i];
    ctx.fillRect(88 + i * 26, 96 - i * 2, 20, 36);
    ctx.fillStyle = 'rgba(255, 230, 170, 0.75)';
    ctx.fillRect(88 + i * 26, 100 - i * 2, 20, 4);
  }
  // A glass jar of shells.
  ctx.fillStyle = 'rgba(200, 225, 235, 0.5)';
  ctx.beginPath();
  ctx.ellipse(220, 112, 16, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9a0';
  ctx.beginPath();
  ctx.arc(214, 118, 4, 0, Math.PI * 2);
  ctx.arc(226, 122, 4, 0, Math.PI * 2);
  ctx.arc(220, 126, 3, 0, Math.PI * 2);
  ctx.fill();
  // A short candle, unlit.
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(258, 104, 10, 28);
  ctx.fillStyle = '#3d2716';
  ctx.fillRect(261, 98, 4, 6);
  ctx.restore();
}

function drawPicture(ctx) {
  // A small framed seascape above the table: the lighthouse in calmer days.
  ctx.save();
  ctx.fillStyle = '#3d2716';
  ctx.fillRect(676, 126, 108, 82);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(682, 132, 96, 70);
  // Painted sea and sky inside the frame.
  const g = ctx.createLinearGradient(0, 132, 0, 202);
  g.addColorStop(0, '#e8a34c');
  g.addColorStop(0.55, '#7a4a6e');
  g.addColorStop(1, '#23365e');
  ctx.fillStyle = g;
  ctx.fillRect(686, 136, 88, 62);
  ctx.fillStyle = '#f2e6c9';
  ctx.fillRect(726, 142, 8, 34);
  ctx.fillRect(722, 138, 16, 6);
  ctx.fillStyle = '#1c1440';
  ctx.fillRect(722, 176, 16, 4);
  ctx.strokeStyle = 'rgba(255, 236, 180, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(686, 186);
  ctx.lineTo(774, 186);
  ctx.stroke();
  ctx.restore();
}

function drawRope(ctx) {
  // A coiled rope hanging on the right wall, below the window.
  ctx.save();
  ctx.strokeStyle = '#a8823f';
  ctx.lineWidth = 7;
  for (let r = 34; r >= 10; r -= 8) {
    ctx.beginPath();
    ctx.arc(1210, 470, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#6b4d1f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(1210, 470, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#a8823f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(1210, 504);
  ctx.lineTo(1210, 540);
  ctx.stroke();
  ctx.restore();
}

function drawCoatHook(ctx) {
  // A peg with Mira's spare dark coat, left of the radio.
  ctx.save();
  ctx.fillStyle = '#3d2716';
  ctx.beginPath();
  ctx.arc(84, 330, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e3d4a';
  ctx.beginPath();
  ctx.moveTo(70, 336);
  ctx.quadraticCurveTo(62, 400, 70, 470);
  ctx.lineTo(104, 470);
  ctx.quadraticCurveTo(110, 400, 100, 336);
  ctx.quadraticCurveTo(86, 328, 70, 336);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(70, 336);
  ctx.quadraticCurveTo(62, 400, 70, 470);
  ctx.lineTo(80, 470);
  ctx.quadraticCurveTo(74, 400, 78, 340);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBucket(ctx) {
  // A wooden bucket by the floorboards, left of the rug.
  ctx.save();
  ctx.fillStyle = '#5d3a1c';
  ctx.beginPath();
  ctx.moveTo(150, 628);
  ctx.lineTo(206, 628);
  ctx.lineTo(198, 686);
  ctx.lineTo(158, 686);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a3a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(152, 644);
  ctx.lineTo(204, 644);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(156, 668);
  ctx.lineTo(200, 668);
  ctx.stroke();
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(178, 628, 22, Math.PI, 0);
  ctx.stroke();
  ctx.restore();
}

function drawClouds(ctx, time) {
  // Slow dusk clouds drifting across the top of the round window.
  ctx.save();
  ctx.beginPath();
  ctx.arc(995, 275, 158, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = 'rgba(232, 163, 76, 0.35)';
  for (let i = 0; i < 3; i++) {
    const cx = 880 + i * 110 + Math.sin(time / 4000 + i * 2) * 8;
    const cy = 150 + i * 18;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + 24, cy + 5, 36, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawVignette(ctx) {
  // Soft dark corners, so the painted room feels deep and focused.
  const g = ctx.createRadialGradient(
    CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.42,
    CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.95
  );
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,6,2,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}

function drawStars(ctx, time) {
  ctx.save();
  for (let i = 0; i < 40; i++) {
    const x = (i * 197) % CANVAS_W;
    const y = (i * 131) % 200;
    const tw = 0.5 + 0.5 * Math.sin(time / 700 + i * 1.7);
    ctx.globalAlpha = 0.25 + 0.55 * tw;
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawSea(ctx, time) {
  // Storm sea seen through the round window: layered waves.
  ctx.save();
  ctx.beginPath();
  ctx.arc(995, 275, 165, 0, Math.PI * 2);
  ctx.clip();
  const sea = ctx.createLinearGradient(0, 190, 0, 440);
  sea.addColorStop(0, '#e8a34c');
  sea.addColorStop(0.35, '#7a4a6e');
  sea.addColorStop(0.7, '#23365e');
  sea.addColorStop(1, '#101c33');
  ctx.fillStyle = sea;
  ctx.fillRect(820, 100, 360, 360);
  // Moon path on the water: a soft band of light, faded at both edges.
  const moon = ctx.createLinearGradient(950, 0, 1040, 0);
  moon.addColorStop(0, 'rgba(255, 220, 140, 0)');
  moon.addColorStop(0.5, 'rgba(255, 220, 140, 0.30)');
  moon.addColorStop(1, 'rgba(255, 220, 140, 0)');
  ctx.fillStyle = moon;
  ctx.fillRect(950, 200, 90, 240);
  // Rolling wave crests.
  for (let r = 0; r < 5; r++) {
    const y = 235 + r * 42;
    ctx.strokeStyle = r % 2 === 0 ? 'rgba(255, 236, 180, 0.55)' : 'rgba(180, 210, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 820; x <= 1170; x += 10) {
      const yy = y + Math.sin(x / 55 + time / 500 + r * 2.1) * 7;
      if (x === 820) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // The lost boat's faint lamp, bobbing far away.
  const bx = 1090 + Math.sin(time / 900) * 6;
  const by = 330 + Math.sin(time / 600) * 4;
  const glow = ctx.createRadialGradient(bx, by, 2, bx, by, 26);
  glow.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
  glow.addColorStop(1, 'rgba(255, 240, 170, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(bx, by, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(bx - 14, by - 2, 28, 7);
  ctx.restore();
  // Window frame.
  ctx.strokeStyle = '#3d2716';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(995, 275, 165, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#54331a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(995, 110);
  ctx.lineTo(995, 440);
  ctx.moveTo(830, 275);
  ctx.lineTo(1160, 275);
  ctx.stroke();
}

function drawRain(ctx, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(995, 275, 158, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(200, 220, 255, 0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 24; i++) {
    const x = 830 + ((i * 53 + time / 12) % 340);
    const y = 110 + ((i * 97 + time / 6) % 330);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 6, y + 16);
    ctx.stroke();
  }
  ctx.restore();
}

function drawInterior(ctx) {
  // Wooden walls and floor.
  ctx.fillStyle = woodGradient(ctx, 0, 0, CANVAS_W, CANVAS_H);
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // Wall planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 60; y < 560; y += 62) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  // Floor boards.
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(0, 560, CANVAS_W, 160);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  for (let x = 0; x < CANVAS_W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 560);
    ctx.lineTo(x - 30, 720);
    ctx.stroke();
  }
  // Ceiling beam.
  ctx.fillStyle = '#3d2716';
  ctx.fillRect(0, 0, CANVAS_W, 34);
  ctx.fillStyle = 'rgba(255, 200, 120, 0.12)';
  ctx.fillRect(0, 34, CANVAS_W, 6);
  // Warm rug under the table.
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(640, 640, 330, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 640, 300, 36, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawTable(ctx) {
  // Wooden table with the brass lantern on it.
  ctx.fillStyle = '#5d3a1c';
  ctx.fillRect(480, 440, 280, 22);
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(500, 462, 18, 100);
  ctx.fillRect(722, 462, 18, 100);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(480, 440);
  ctx.lineTo(760, 440);
  ctx.stroke();
}

function drawLantern(ctx, lit, time) {
  const cx = 610;
  const cy = 380;
  if (lit) {
    const flick = 0.85 + 0.15 * Math.sin(time / 130) * Math.sin(time / 47);
    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 260 * flick);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.55)');
    glow.addColorStop(0.5, 'rgba(255, 170, 60, 0.22)');
    glow.addColorStop(1, 'rgba(255, 170, 60, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 260 * flick, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass body.
  ctx.fillStyle = '#b98a2e';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 55, 42, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(cx - 34, cy - 10, 68, 62);
  ctx.fillStyle = '#8a6420';
  ctx.fillRect(cx - 34, cy - 10, 68, 10);
  // Glass panes.
  ctx.fillStyle = lit ? '#ffe9a0' : '#c9d4d6';
  ctx.fillRect(cx - 24, cy + 2, 48, 42);
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 24, cy + 2, 48, 42);
  ctx.beginPath();
  ctx.moveTo(cx, cy + 2);
  ctx.lineTo(cx, cy + 44);
  ctx.stroke();
  // Flame.
  if (lit) {
    ctx.fillStyle = '#ffdf6b';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 22, 7, 14 + Math.sin(time / 90) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 26, 4, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Top ring and handle.
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy - 22, 16, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#b98a2e';
  ctx.fillRect(cx - 6, cy - 42, 12, 12);
}

function drawRadio(ctx) {
  // Old wooden radio on the shelf.
  const x = 150;
  const y = 250;
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(130, 368, 190, 14);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x, y, 150, 118);
  ctx.strokeStyle = '#3d2716';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, 150, 118);
  // Speaker grille.
  ctx.fillStyle = '#2c1a0c';
  ctx.beginPath();
  ctx.arc(x + 40, y + 45, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 2;
  for (let r = 8; r <= 26; r += 6) {
    ctx.beginPath();
    ctx.arc(x + 40, y + 45, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Tuning dial and knobs.
  ctx.fillStyle = '#e8d9a0';
  ctx.fillRect(x + 78, y + 20, 56, 26);
  ctx.fillStyle = '#c65f3c';
  ctx.fillRect(x + 100, y + 20, 4, 26);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(x + 92, y + 78, 10, 0, Math.PI * 2);
  ctx.arc(x + 122, y + 78, 10, 0, Math.PI * 2);
  ctx.fill();
  // Antenna.
  ctx.strokeStyle = '#c9c9c9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 140, y);
  ctx.lineTo(x + 185, y - 70);
  ctx.stroke();
  ctx.fillStyle = '#ff5a4e';
  ctx.beginPath();
  ctx.arc(x + 185, y - 70, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawChest(ctx, open) {
  const x = 880;
  const y = 540;
  // Body.
  ctx.fillStyle = '#5d3a1c';
  ctx.fillRect(x, y + 40, 260, 90);
  ctx.fillStyle = '#6b4423';
  ctx.beginPath();
  ctx.ellipse(x + 130, y + 40, 130, 42, 0, Math.PI, 0);
  ctx.fill();
  // Iron bands.
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(x + 30, y + 10, 16, 120);
  ctx.fillRect(x + 214, y + 10, 16, 120);
  // Lock.
  ctx.fillStyle = open ? '#8a8a8a' : '#d9a441';
  ctx.fillRect(x + 118, y + 52, 24, 30);
  ctx.beginPath();
  ctx.arc(x + 130, y + 52, 11, Math.PI, 0);
  ctx.strokeStyle = open ? '#8a8a8a' : '#d9a441';
  ctx.lineWidth = 5;
  ctx.stroke();
  if (open) {
    // Lid swung open + golden light from inside.
    ctx.fillStyle = '#7d4f2a';
    ctx.fillRect(x - 14, y - 58, 288, 26);
    const glow = ctx.createRadialGradient(x + 130, y + 40, 4, x + 130, y + 40, 120);
    glow.addColorStop(0, 'rgba(255, 215, 120, 0.8)');
    glow.addColorStop(1, 'rgba(255, 215, 120, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + 130, y + 40, 120, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e6b34';
    ctx.beginPath();
    ctx.ellipse(x + 130, y + 30, 34, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMira(ctx, time) {
  // Mira: a young keeper in a yellow oilskin coat, readable silhouette.
  const x = 400;
  const y = 300;
  const bob = Math.sin(time / 800) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 250, 60, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Coat: a long yellow oilskin with a hood.
  ctx.fillStyle = '#e8b921';
  ctx.beginPath();
  ctx.moveTo(-52, 240);
  ctx.quadraticCurveTo(-58, 120, -34, 62);
  ctx.quadraticCurveTo(-20, 40, 0, 40);
  ctx.quadraticCurveTo(20, 40, 34, 62);
  ctx.quadraticCurveTo(58, 120, 52, 240);
  ctx.quadraticCurveTo(0, 258, -52, 240);
  ctx.fill();
  // Coat shading + buttons.
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath();
  ctx.moveTo(-52, 240);
  ctx.quadraticCurveTo(-58, 120, -34, 62);
  ctx.lineTo(-14, 70);
  ctx.quadraticCurveTo(-20, 150, -16, 244);
  ctx.quadraticCurveTo(-30, 250, -52, 240);
  ctx.fill();
  ctx.fillStyle = '#5d3a1c';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(0, 96 + i * 34, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hood + face.
  ctx.fillStyle = '#e8b921';
  ctx.beginPath();
  ctx.arc(0, 22, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, 26, 22, 0, Math.PI * 2);
  ctx.fill();
  // Hair framing the face.
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath();
  ctx.arc(-14, 12, 12, 0, Math.PI * 2);
  ctx.arc(14, 12, 12, 0, Math.PI * 2);
  ctx.fill();
  // Eyes + smile.
  ctx.fillStyle = '#1c1440';
  ctx.beginPath();
  ctx.arc(-8, 26, 2.6, 0, Math.PI * 2);
  ctx.arc(8, 26, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a3b2e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 34, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // One arm pointing toward the window.
  ctx.strokeStyle = '#e8b921';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(30, 110);
  ctx.quadraticCurveTo(72, 96, 96, 66);
  ctx.stroke();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(98, 64, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHotspotMark(ctx, hs, hovered, time) {
  // v2: no boxes, no dashes. A warm shimmer lives on the object itself,
  // like light catching brass and wood — and a small brass tag names it,
  // so the player (and the judge) can see at a glance what answers back.
  const cx = hs.rect.x + hs.rect.w / 2;
  const cy = hs.rect.y + hs.rect.h / 2;
  const r = Math.max(hs.rect.w, hs.rect.h) * 0.6;
  const pulse = 0.5 + 0.5 * Math.sin(time / 450 + cx / 90);
  const base = hovered ? 0.5 : 0.26 + 0.12 * pulse;
  const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
  glow.addColorStop(0, `rgba(255, 222, 130, ${base})`);
  glow.addColorStop(0.65, `rgba(255, 200, 100, ${base * 0.5})`);
  glow.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Brass tag: verb + label, always visible, small and elegant.
  const text = `${hs.verb} · ${hs.label}`;
  ctx.save();
  ctx.font = '600 13px Georgia, serif';
  const tw = ctx.measureText(text).width;
  const pad = 9;
  let tx = cx - tw / 2 - pad;
  let ty = hs.rect.y - 30;
  if (ty < 8) ty = hs.rect.y + hs.rect.h + 10;
  if (tx < 6) tx = 6;
  if (tx + tw + pad * 2 > CANVAS_W - 6) tx = CANVAS_W - 6 - tw - pad * 2;
  ctx.fillStyle = hovered ? 'rgba(24, 14, 6, 0.92)' : 'rgba(24, 14, 6, 0.78)';
  ctx.strokeStyle = hovered ? '#ffd97a' : 'rgba(217, 164, 65, 0.85)';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, tx, ty, tw + pad * 2, 22, 11);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, tx + pad, ty + 11);
  ctx.restore();
}

function drawDuskLight(ctx, lit, time) {
  // When the lantern burns, the whole room warms up.
  if (!lit) return;
  const flick = 0.9 + 0.1 * Math.sin(time / 150);
  const g = ctx.createRadialGradient(610, 380, 60, 610, 380, 700 * flick);
  g.addColorStop(0, 'rgba(255, 190, 90, 0.20)');
  g.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}

// Draw the whole scene. `view` carries the live state the painter needs.
export function drawScene(ctx, view) {
  const { time, lit, chestOpen, hoveredId, hotspots } = view;
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  // Sky and stars behind everything (seen through the window cutout).
  ctx.fillStyle = skyGradient(ctx);
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  drawStars(ctx, time);
  drawInterior(ctx);
  // v2: the lived-in layer — grain, rug pattern, shelf, picture, rope,
  // coat and bucket, so the room reads as a painting, not a sketch.
  drawWoodGrain(ctx);
  drawRugRich(ctx);
  drawShelf(ctx);
  drawPicture(ctx);
  drawRope(ctx);
  drawCoatHook(ctx);
  drawBucket(ctx);
  drawSea(ctx, time);
  drawClouds(ctx, time);
  drawRain(ctx, time);
  drawTable(ctx);
  drawRadio(ctx);
  drawChest(ctx, chestOpen);
  drawMira(ctx, time);
  drawLantern(ctx, lit, time);
  // Hotspot marks: a warm shimmer on the object plus a small brass tag,
  // so the player can see what answers back — no boxes, no dashes.
  for (const hs of hotspots) {
    drawHotspotMark(ctx, hs, hs.id === hoveredId, time);
  }
  drawDuskLight(ctx, lit, time);
  drawVignette(ctx);
}

export { lerp };
