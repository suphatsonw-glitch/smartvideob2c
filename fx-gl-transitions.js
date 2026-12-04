/*!
 * ฟิลเตอร์สีชุดเสริม สำหรับแอพตัดต่อคลิป (smartvideob2c) และแอพแต่งรูป — v1.0
 * รูปแบบเดียวกับ FILTERS / FCSS ในแอพ: ค่าเป็น CSS filter ใช้กับ ctx.filter ได้ทันที
 * ไม่ซ้ำกับ 6 แบบเดิม (สดใส, อบอุ่น, โทนเย็น, สว่างขึ้น, วินเทจ, ขาวดำ)
 * จัดทำโดย Suphason.w
 */
(function (g) {
  // [key, ชื่อไทย, กลุ่ม, CSS filter]
  var L = [
    // ภาพยนตร์ / ฟิล์ม
    ['cinema',   'โทนหนัง',            'ภาพยนตร์', 'contrast(1.15) saturate(1.1) sepia(.15) hue-rotate(-8deg)'],
    ['tealorg',  'ส้ม-ฟ้าแบบหนัง',      'ภาพยนตร์', 'saturate(1.25) contrast(1.12) sepia(.25) hue-rotate(-18deg)'],
    ['kodak',    'ฟิล์มอุ่น',           'ภาพยนตร์', 'sepia(.18) saturate(1.35) contrast(1.05) hue-rotate(-6deg)'],
    ['fuji',     'ฟิล์มเย็น',           'ภาพยนตร์', 'saturate(1.15) hue-rotate(8deg) contrast(1.05) brightness(1.02)'],
    ['polaroid', 'โพลารอยด์',           'ภาพยนตร์', 'sepia(.2) contrast(.9) brightness(1.1) saturate(1.1) hue-rotate(-5deg)'],
    ['retro80',  'เรโทร 80s',           'ภาพยนตร์', 'sepia(.3) hue-rotate(-25deg) saturate(1.6) contrast(1.1)'],
    ['sepia',    'ซีเปีย',              'ภาพยนตร์', 'sepia(.85) contrast(1.05)'],
    ['noir',     'ฟิล์มนัวร์',           'ภาพยนตร์', 'grayscale(1) contrast(1.45) brightness(.9)'],
    ['softbw',   'ขาวดำนุ่ม',           'ภาพยนตร์', 'grayscale(1) contrast(.9) brightness(1.08)'],
    ['dramatic', 'ดราม่า',              'ภาพยนตร์', 'contrast(1.35) saturate(1.1) brightness(.92)'],
    // ร้าน / อาหาร / สินค้า
    ['food',     'อาหารน่ากิน',         'ร้านค้า',   'saturate(1.4) contrast(1.06) sepia(.12) brightness(1.04)'],
    ['fresh',    'ผักผลไม้สด',          'ร้านค้า',   'saturate(1.5) hue-rotate(-6deg) brightness(1.04)'],
    ['cafe',     'คาเฟ่',               'ร้านค้า',   'sepia(.25) saturate(.9) contrast(.95) brightness(1.06)'],
    ['pure',     'สินค้าขาวสะอาด',      'ร้านค้า',   'brightness(1.12) contrast(1.08) saturate(.95)'],
    ['hdr',      'คมชัด HDR',           'ร้านค้า',   'contrast(1.25) saturate(1.3) brightness(1.02)'],
    ['golden',   'แสงทอง',              'ร้านค้า',   'sepia(.4) saturate(1.3) brightness(1.06)'],
    // ละมุน / สไตล์
    ['japan',    'โทนญี่ปุ่น',           'ละมุน',     'brightness(1.12) saturate(.85) contrast(.92) hue-rotate(6deg)'],
    ['korea',    'โทนเกาหลี',           'ละมุน',     'brightness(1.1) contrast(.95) saturate(1.05) sepia(.08)'],
    ['pastel',   'พาสเทล',              'ละมุน',     'brightness(1.15) saturate(.7) contrast(.88)'],
    ['matte',    'ซีดหม่น (แมตต์)',      'ละมุน',     'contrast(.85) brightness(1.08) saturate(.85)'],
    ['highkey',  'สว่างนวล',            'ละมุน',     'brightness(1.22) contrast(.88) saturate(.95)'],
    ['rose',     'ชมพูหวาน',            'ละมุน',     'sepia(.2) hue-rotate(-30deg) saturate(1.3) brightness(1.05)'],
    ['mint',     'มิ้นต์',               'ละมุน',     'hue-rotate(-25deg) saturate(.9) brightness(1.08)'],
    ['natural',  'สีหม่นธรรมชาติ',      'ละมุน',     'saturate(.6) contrast(1.05)'],
    // บรรยากาศ / ฤดู
    ['sunset',   'พระอาทิตย์ตก',        'บรรยากาศ', 'sepia(.35) saturate(1.6) hue-rotate(-15deg) contrast(1.05)'],
    ['autumn',   'ใบไม้ร่วง',           'บรรยากาศ', 'sepia(.3) hue-rotate(-12deg) saturate(1.4)'],
    ['winter',   'หนาวเย็น',            'บรรยากาศ', 'hue-rotate(-30deg) saturate(.7) brightness(1.1)'],
    ['ocean',    'ทะเล',                'บรรยากาศ', 'hue-rotate(-22deg) saturate(1.35) brightness(1.04)'],
    ['forest',   'ป่าเขียวเข้ม',         'บรรยากาศ', 'hue-rotate(-14deg) saturate(1.2) brightness(.92) contrast(1.1)'],
    ['night',    'กลางคืน',             'บรรยากาศ', 'brightness(.8) contrast(1.15) saturate(.9) hue-rotate(-20deg)'],
    ['moody',    'มืดหม่น',             'บรรยากาศ', 'brightness(.85) contrast(1.2) saturate(.75)'],
    ['lowkey',   'เงาเข้ม',             'บรรยากาศ', 'brightness(.78) contrast(1.3)'],
    // จัดจ้าน / แต่งสีเดียว
    ['neon',     'นีออน',               'จัดจ้าน',   'saturate(1.8) contrast(1.15) hue-rotate(15deg)'],
    ['cyber',    'ไซเบอร์',             'จัดจ้าน',   'hue-rotate(-40deg) saturate(1.5) contrast(1.15)'],
    ['dream',    'ม่วงฝัน',             'จัดจ้าน',   'hue-rotate(25deg) saturate(1.2) brightness(1.05)'],
    ['monogreen','โมโนเขียว (แบรนด์)',  'จัดจ้าน',   'grayscale(1) sepia(1) hue-rotate(60deg) saturate(1.6) brightness(.95)'],
    ['monoblue', 'โมโนฟ้า',             'จัดจ้าน',   'grayscale(1) sepia(1) hue-rotate(160deg) saturate(1.4)']
  ];
  var FCSS = {};
  L.forEach(function (x) { FCSS[x[0]] = x[3]; });
  g.FX_FILTERS = L.map(function (x) { return [x[0], x[1]]; }); // รวมเข้า FILTERS ของแอพ
  g.FX_FILTER_GROUPS = L.map(function (x) { return [x[0], x[2]]; });
  g.FX_FCSS = FCSS;                                             // รวมเข้า FCSS ของแอพ
})(typeof window !== 'undefined' ? window : this);
