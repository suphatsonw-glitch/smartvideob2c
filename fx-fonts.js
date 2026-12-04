/*!
 * ฟอนต์ซับชุดเสริม สำหรับแอพตัดต่อคลิป (smartvideob2c) — v1.0
 * เพิ่มฟอนต์ซับจาก 19 เป็น 50 ตัว โดยไม่ซ้ำของเดิม
 *  - ฟอนต์ Google Fonts 26 ตัว (ไทย 17 + อังกฤษ 9) โหลดผ่านลิงก์เดียวกับที่แอพใช้อยู่
 *  - Montserrat, Roboto ใช้ไฟล์ที่มีอยู่แล้วในโฟลเดอร์ fonts/ ของแอพ (ตอนนี้มีไฟล์แต่ยังไม่ได้ใช้)
 *  - เอกมัย มาตรฐาน, หมาจ๋า, สนุกจัง ไฟล์ .woff อยู่ใน fonts/ (มากับชุดเสริมนี้)
 * จัดทำโดย Suphason.w
 */
(function (g) {
  if (typeof document === 'undefined') return;
  // [ชื่อฟอนต์, ค่าน้ำหนักที่โหลด ('' = มีน้ำหนักเดียว)]
  var THAI = [
    ['Krub', '400;700'], ['KoHo', '400;700'], ['Kodchasan', '400;700'], ['Niramit', '400;700'],
    ['Fahkwang', '400;700'], ['Thasadith', '400;700'], ['Playpen Sans Thai', '400;700'],
    ['Charm', '400;700'], ['Charmonman', '400;700'], ['Srisakdi', '400;700'],
    ['Noto Sans Thai Looped', '400;700;900'], ['IBM Plex Sans Thai Looped', '400;700'],
    ['Noto Serif Thai', '400;700'], ['Pridi', '400;700'], ['Taviraj', '400;700'], ['Trirong', '400;700'], ['Maitree', '400;700']
  ];
  var ENG = [
    ['Bebas Neue', ''], ['Oswald', '400;700'], ['Pacifico', ''], ['Lobster', ''], ['Righteous', ''],
    ['Playfair Display', '400;700'], ['Dancing Script', '400;700'], ['Fredoka', '400;700'], ['Bungee', '']
  ];
  // [ชื่อ, ไฟล์, น้ำหนัก, สไตล์] — ไฟล์อยู่ในโฟลเดอร์ fonts/ ของแอพ
  var LOCAL = [
    ['Montserrat', 'fonts/Montserrat-Variable.ttf', '100 900'], ['Roboto', 'fonts/Roboto-Variable.ttf', '100 900'],
    // ฟอนต์ไทยจาก f0nt.com ที่อนุญาตใช้เชิงพาณิชย์ (เครดิตอยู่ใน fonts/licenses/)
    ['Ekkamai Standard', 'fonts/EkkamaiStandard.woff', '400'],
    ['Maaja', 'fonts/Maaja.woff', '400'],
    ['Sanukchang', 'fonts/Sanukchang-Regular.woff', '400'],
    ['Sanukchang', 'fonts/Sanukchang-Italic.woff', '400', 'italic']
  ];

  var fam = THAI.concat(ENG).map(function (f) { return 'family=' + f[0].replace(/ /g, '+') + (f[1] ? ':wght@' + f[1] : ''); }).join('&');
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?' + fam + '&display=swap';
  document.head.appendChild(link);

  var css = LOCAL.map(function (f) { return "@font-face{font-family:'" + f[0] + "';src:url('" + f[1] + "')" + (/^fonts\//.test(f[1]) ? ",url('" + f[1].replace(/^fonts\//, '') + "')" : '') + ";font-weight:" + f[2] + ";font-style:" + (f[3] || 'normal') + ";font-display:swap;}"; }).join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // รายชื่อสำหรับต่อท้าย FONTS ของแอพ (ไทยก่อน แล้วอังกฤษ)
  var localNames = []; LOCAL.forEach(function (f) { if (localNames.indexOf(f[0]) < 0) localNames.push(f[0]); });
  g.FX_FONTS = THAI.map(function (f) { return f[0]; }).concat(ENG.map(function (f) { return f[0]; }), localNames);
})(typeof window !== 'undefined' ? window : this);
