/*!
 * สไตล์ซับชุดเสริม สำหรับแอพตัดต่อคลิป (smartvideob2c) — v1.0
 * วาดทีละบรรทัดในลูป lines.forEach ของ drawCaption() — ใช้ระบบตำแหน่ง ขนาด ฟอนต์ เดิมของแอพทั้งหมด
 * ไม่ซ้ำกับ 7 แบบเดิม (ขาวขอบดำ, เด้งทีละคำ, กล่องเขียว, การ์ดขาว, กล่องดำโปร่ง, กล่องเหลือง, หัวเรื่องใหญ่)
 * รองรับภาษาไทย: แบบที่วาดทีละตัวจะตัดเป็น "กลุ่มตัวอักษร" (สระ/วรรณยุกต์ติดกับพยัญชนะ) ไม่แยกขาด
 * จัดทำโดย Suphason.w
 */
(function (g) {
  'use strict';
  var GS = null, WS = null;
  try { GS = new Intl.Segmenter('th', { granularity: 'grapheme' }); WS = new Intl.Segmenter('th', { granularity: 'word' }); } catch (e) { /* เบราว์เซอร์เก่า */ }
  function graphemes(s) { return GS ? Array.from(GS.segment(s), function (x) { return x.segment; }) : Array.from(s); }
  function words(s) { return WS ? Array.from(WS.segment(s), function (x) { return x.segment; }) : s.split(/(\s+)/).filter(Boolean); }
  function c01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function eOut(x) { return 1 - Math.pow(1 - c01(x), 3); }
  function bnc(x) { var n = 7.5625, d = 2.75; x = c01(x); if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; }
  function hash(n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }

  // กล่องหลังบรรทัด ขนาดเดียวกับ box() ของแอพ
  function box(c, o, y, fill, r, extraPad) {
    var p = o.pad + (extraPad || 0);
    c.fillStyle = fill; c.beginPath(); c.roundRect(-o.w / 2 - p, y - o.lh / 2 + 3, o.w + p * 2, o.lh - 6, r); c.fill();
  }
  function sf(c, l, y, lw, stroke, fill, x) {
    x = x || 0;
    if (lw > 0) { c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(l, x, y); }
    if (fill) { c.fillStyle = fill; c.fillText(l, x, y); }
  }
  // วาดทีละกลุ่มตัวอักษรจากซ้าย (ให้ข้อความไม่ขยับตำแหน่งระหว่างแอนิเมชัน)
  function perGlyph(c, l, y, o, fn) {
    var gs = graphemes(l), x = -o.w / 2;
    c.textAlign = 'left';
    for (var k = 0; k < gs.length; k++) { var gw = c.measureText(gs[k]).width; fn(gs[k], x, k, gs.length, gw); x += gw; }
    c.textAlign = 'center';
  }
  function prefixUnits(l, units) { // ตัดตามหน่วยตัวอักษร แต่ไม่ตัดกลางกลุ่มตัวอักษร
    var gs = graphemes(l), out = '', n = 0;
    for (var k = 0; k < gs.length; k++) { if (n + gs[k].length > units) break; out += gs[k]; n += gs[k].length; }
    return out;
  }

  var S = {
    /* ---------- แบบนิ่ง ---------- */
    neon: ['นีออนเรืองแสง', function (c, l, y, o) {
      c.shadowColor = o.hl; c.shadowBlur = o.fs * 0.7;
      sf(c, l, y, o.fs * 0.07, o.hl, '#ffffff'); c.shadowBlur = o.fs * 0.3; sf(c, l, y, 0, null, '#ffffff');
    }],
    gold: ['ตัวทอง', function (c, l, y, o) {
      var gr = c.createLinearGradient(0, y - o.fs / 2, 0, y + o.fs / 2);
      gr.addColorStop(0, '#fff6c2'); gr.addColorStop(0.5, '#f5b400'); gr.addColorStop(1, '#a86b00');
      c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = o.fs * 0.25; c.shadowOffsetY = o.fs * 0.06;
      sf(c, l, y, o.fs * 0.18, '#3a2600', null); c.shadowColor = 'transparent'; sf(c, l, y, 0, null, gr);
    }],
    rainbow: ['ไล่สีรุ้ง', function (c, l, y, o) {
      var gr = c.createLinearGradient(-o.w / 2, 0, o.w / 2, 0);
      ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#00c7be', '#007aff', '#af52de'].forEach(function (col, k, a) { gr.addColorStop(k / (a.length - 1), col); });
      sf(c, l, y, o.fs * 0.2, '#ffffff', gr);
    }],
    outline2: ['ขอบสองชั้น', function (c, l, y, o) {
      sf(c, l, y, o.fs * 0.36, '#000000', null); sf(c, l, y, o.fs * 0.18, '#ffffff', o.hl);
    }],
    outlinehl: ['ขอบสีหลัก', function (c, l, y, o) { sf(c, l, y, o.fs * 0.22, o.hl, '#ffffff'); }],
    shadow3d: ['เงาสามมิติ', function (c, l, y, o) {
      for (var k = 6; k >= 1; k--) sf(c, l, y + k * o.fs * 0.018, 0, null, 'rgba(0,0,0,.55)', k * o.fs * 0.018);
      sf(c, l, y, o.fs * 0.06, '#000000', o.color);
    }],
    hollow: ['ตัวกลวง', function (c, l, y, o) {
      c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = o.fs * 0.2; sf(c, l, y, o.fs * 0.08, '#ffffff', null);
    }],
    retro: ['เรโทร', function (c, l, y, o) {
      var d = o.fs * 0.07; sf(c, l, y + d, o.fs * 0.16, '#3b1f0e', '#ff6b00', d); sf(c, l, y, o.fs * 0.16, '#3b1f0e', '#fff2d6');
    }],
    comic: ['การ์ตูนคอมิก', function (c, l, y, o) {
      c.rotate(-0.04); sf(c, l, y + o.fs * 0.08, o.fs * 0.3, '#000000', '#000000', o.fs * 0.08); sf(c, l, y, o.fs * 0.3, '#000000', '#ffe000');
    }],
    marker: ['ปากกาไฮไลต์', function (c, l, y, o) {
      c.save(); c.transform(1, 0, -0.12, 1, 0, 0); c.fillStyle = 'rgba(255,225,77,.92)';
      c.fillRect(-o.w / 2 - o.pad * 0.6, y - o.fs * 0.05, o.w + o.pad * 1.2, o.fs * 0.6); c.restore();
      sf(c, l, y, 0, null, '#111111');
    }],
    underline: ['ขีดเส้นใต้สี', function (c, l, y, o) {
      c.fillStyle = o.hl; c.beginPath(); c.roundRect(-o.w / 2, y + o.fs * 0.5, o.w, o.fs * 0.14, o.fs * 0.07); c.fill();
      sf(c, l, y, o.fs * 0.18, 'rgba(0,0,0,.85)', '#ffffff');
    }],
    red: ['กล่องแดง (ลดราคา)', function (c, l, y, o) { box(c, o, y, '#e53935', o.fs * 0.2); sf(c, l, y, 0, null, '#ffffff'); }],
    pink: ['แคปซูลชมพู', function (c, l, y, o) { box(c, o, y, '#ff4f8b', o.lh / 2); sf(c, l, y, 0, null, '#ffffff'); }],
    blue: ['กล่องน้ำเงิน', function (c, l, y, o) { box(c, o, y, '#1565c0', o.fs * 0.2); sf(c, l, y, 0, null, '#ffffff'); }],
    glass: ['กระจกฝ้า', function (c, l, y, o) {
      box(c, o, y, 'rgba(255,255,255,.2)', o.fs * 0.3); c.lineWidth = Math.max(1, o.fs * 0.04); c.strokeStyle = 'rgba(255,255,255,.65)'; c.stroke();
      c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = o.fs * 0.2; sf(c, l, y, 0, null, '#ffffff');
    }],
    lower3rd: ['แถบข่าว (มุมล่าง)', function (c, l, y, o) {
      box(c, o, y, 'rgba(18,18,18,.9)', o.fs * 0.12, o.fs * 0.1);
      c.fillStyle = o.hl; c.fillRect(-o.w / 2 - o.pad - o.fs * 0.1, y - o.lh / 2 + 3, o.fs * 0.16, o.lh - 6);
      sf(c, l, y, 0, null, '#ffffff', o.fs * 0.05);
    }],
    speech: ['บอลลูนคำพูด', function (c, l, y, o) {
      c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = o.fs * 0.3; box(c, o, y, '#ffffff', o.lh / 2);
      if (o.i === o.n - 1) { var bx = -o.w / 2 + o.fs * 0.4, by = y + o.lh / 2 - 4; c.beginPath(); c.moveTo(bx, by - 2); c.lineTo(bx + o.fs * 0.55, by - 2); c.lineTo(bx - o.fs * 0.15, by + o.fs * 0.5); c.closePath(); c.fill(); }
      c.shadowColor = 'transparent'; sf(c, l, y, 0, null, '#111111');
    }],
    tag: ['ป้ายแท็ก', function (c, l, y, o) {
      var p = o.pad, x0 = -o.w / 2 - p - o.fs * 0.35, x1 = o.w / 2 + p, t = y - o.lh / 2 + 3, b = y + o.lh / 2 - 3;
      c.fillStyle = o.hl; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + o.fs * 0.45, t); c.lineTo(x1, t); c.lineTo(x1, b); c.lineTo(x0 + o.fs * 0.45, b); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x0 + o.fs * 0.42, y, o.fs * 0.1, 0, Math.PI * 2); c.fill();
      sf(c, l, y, 0, null, '#ffffff', o.fs * 0.15);
    }],

    /* ---------- แบบเคลื่อนไหว ---------- */
    typewriter: ['พิมพ์ทีละตัว', function (c, l, y, o) {
      var cps = Math.max(18, o.cn / Math.max(0.3, o.dur * 0.6)), shown = o.t * cps - o.c0;
      if (shown <= 0) return;
      var txt = shown >= l.length ? l : prefixUnits(l, Math.floor(shown));
      c.textAlign = 'left'; sf(c, txt, y, o.fs * 0.2, 'rgba(0,0,0,.85)', o.color, -o.w / 2);
      if (shown < l.length && Math.floor(o.t * 3) % 2 === 0) { var cw = c.measureText(txt).width; c.fillStyle = o.hl; c.fillRect(-o.w / 2 + cw + o.fs * 0.06, y - o.fs * 0.45, o.fs * 0.08, o.fs * 0.9); }
      c.textAlign = 'center';
    }],
    karaoke: ['คาราโอเกะ', function (c, l, y, o) {
      var pos = c01(o.t / Math.max(0.2, o.dur * 0.92)) * o.cn, k = c01((pos - o.c0) / Math.max(1, l.length));
      sf(c, l, y, o.fs * 0.2, 'rgba(0,0,0,.85)', '#ffffff');
      if (k > 0) { c.save(); c.beginPath(); c.rect(-o.w / 2 - 2, y - o.lh, o.w * k + 2, o.lh * 2); c.clip(); sf(c, l, y, o.fs * 0.2, 'rgba(0,0,0,.85)', o.hl); c.restore(); }
    }],
    wordbyword: ['ขึ้นทีละคำ', function (c, l, y, o) {
      var ws = words(l), before = o.c0, per = Math.max(0.12, o.dur * 0.75 / Math.max(1, o.cn)), x = -o.w / 2;
      c.textAlign = 'left';
      for (var k = 0; k < ws.length; k++) {
        var tw = c.measureText(ws[k]).width, t0 = before * per, age = o.t - t0;
        before += ws[k].length;
        if (age < 0) break;
        var sc = age < 0.15 ? 0.7 + 0.3 * eOut(age / 0.15) : 1;
        c.save(); c.translate(x + tw / 2, y); c.scale(sc, sc); c.textAlign = 'center';
        sf(c, ws[k], 0, o.fs * 0.2, 'rgba(0,0,0,.85)', age < 0.35 ? o.hl : o.color); c.restore();
        x += tw;
      }
      c.textAlign = 'center';
    }],
    wave: ['ตัวอักษรเป็นคลื่น', function (c, l, y, o) {
      perGlyph(c, l, y, o, function (gl, x, k) { sf(c, gl, y + Math.sin(o.t * 7 - k * 0.55) * o.fs * 0.12, o.fs * 0.2, 'rgba(0,0,0,.85)', o.color, x); });
    }],
    fadeup: ['ค่อยๆ ลอยขึ้น', function (c, l, y, o) {
      var q = c01((o.t - o.i * 0.08) / 0.35); if (q <= 0) return;
      c.globalAlpha *= q; sf(c, l, y + (1 - eOut(q)) * o.fs * 0.6, o.fs * 0.2, 'rgba(0,0,0,.85)', o.color);
    }],
    slidein: ['เลื่อนเข้าจากซ้าย', function (c, l, y, o) {
      var q = c01((o.t - o.i * 0.06) / 0.35); if (q <= 0) return;
      c.globalAlpha *= q;
      sf(c, l, y, o.fs * 0.2, 'rgba(0,0,0,.85)', o.color, -(1 - eOut(q)) * o.W * 0.5);
    }],
    drop: ['ตกลงมาเด้ง', function (c, l, y, o) {
      var q = c01((o.t - o.i * 0.08) / 0.6); if (q <= 0) return;
      sf(c, l, y - (1 - bnc(q)) * o.fs * 1.6, o.fs * 0.22, '#000000', '#ffffff');
    }],
    stamp: ['ประทับตรา', function (c, l, y, o) {
      var q = c01(o.t / 0.18), s = 2.2 - 1.2 * eOut(q); if (q <= 0) return;
      c.globalAlpha *= 0.35 + 0.65 * q; c.rotate(-0.1); c.scale(s, s);
      c.lineWidth = o.fs * 0.1; c.strokeStyle = '#d32f2f'; c.beginPath(); c.roundRect(-o.w / 2 - o.pad, y - o.lh / 2 + 3, o.w + o.pad * 2, o.lh - 6, o.fs * 0.15); c.stroke();
      sf(c, l, y, 0, null, '#d32f2f');
    }],
    pulse: ['เต้นตุบๆ', function (c, l, y, o) {
      var s = 1 + Math.max(0, Math.sin(o.t * Math.PI * 4)) * 0.07; c.translate(0, y); c.scale(s, s);
      sf(c, l, 0, o.fs * 0.22, '#000000', o.hl);
    }],
    shake: ['สั่นตกใจ', function (c, l, y, o) {
      var f = Math.floor(o.t * 30), a = o.fs * 0.05;
      sf(c, l, y + (hash(f + 7) - 0.5) * 2 * a, o.fs * 0.22, '#000000', '#ffffff', (hash(f) - 0.5) * 2 * a);
    }],
    glitch: ['กลิตช์ตัวอักษร', function (c, l, y, o) {
      var f = Math.floor(o.t * 12), on = hash(f) > 0.6, d = on ? o.fs * 0.08 : o.fs * 0.03;
      c.globalAlpha *= 0.85; sf(c, l, y, 0, null, '#ff1f5a', -d); sf(c, l, y, 0, null, '#00e5ff', d); c.globalAlpha = 1;
      sf(c, l, y + (on ? (hash(f + 3) - 0.5) * o.fs * 0.1 : 0), o.fs * 0.08, '#000000', '#ffffff');
    }],
    flicker: ['นีออนกะพริบ', function (c, l, y, o) {
      var f = Math.floor(o.t * 15), dim = o.t < 0.6 ? hash(f) > 0.45 : hash(f) > 0.93;
      c.shadowColor = o.hl; c.shadowBlur = dim ? 0 : o.fs * 0.7; c.globalAlpha *= dim ? 0.35 : 1;
      sf(c, l, y, o.fs * 0.07, o.hl, '#ffffff');
    }]
  };

  g.FXSUB = {
    /** รายการสำหรับใส่ใน STYLES ของแอพ: [['neon','นีออนเรืองแสง'], ...] */
    list: function () { return Object.keys(S).map(function (k) { return [k, S[k][0]]; }); },
    has: function (k) { return Object.prototype.hasOwnProperty.call(S, k); },
    /** วาด 1 บรรทัด (ctx ถูกย้ายไปกลางบรรทัดแล้วโดยแอพ) */
    line: function (k, ctx, l, y, o) { ctx.save(); try { S[k][1](ctx, l, y, o); } finally { ctx.restore(); } },
    add: function (k, name, fn) { S[k] = [name, fn]; }
  };
})(typeof window !== 'undefined' ? window : this);
