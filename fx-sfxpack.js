/*!
 * เพลงประกอบชุดเสริม สำหรับแอพตัดต่อคลิป (smartvideob2c) — v1.0
 * รูปแบบเดียวกับ MUSICLIB ในแอพ: [key, ชื่อ, ใช้กับงานแบบไหน]  ไฟล์อยู่ที่ audio/<key>.mp3
 * - music_sw_*   : Swara Sound Background Music Pack Vol.1 (25 เพลง) — ใช้ในแอพ/วิดีโอ/โฆษณาได้ ไม่ต้องให้เครดิต
 * - music_lofi_* : Open Lo-Fi (เลือกมา 20 เพลง) — CC0 สาธารณสมบัติ
 * ทุกไฟล์แปลงเป็น MP3 128 kbps และปรับความดังให้เท่ากันแล้ว (-16 LUFS)
 * จัดทำโดย Suphason.w
 */
(function (g) {
  g.FX_MUSIC = [
    // Swara Sound — Lo-fi & Chill
    ['music_sw_late_night_study', 'โลไฟ อ่านหนังสือดึก', 'ชิลล์ ผ่อนคลาย'],
    ['music_sw_rainy_window', 'โลไฟ ฝนพรำ', 'บรรยากาศฝนตก ร้านกาแฟ'],
    ['music_sw_sunday_coffee', 'โลไฟ กาแฟวันอาทิตย์', 'คาเฟ่ เมนูเครื่องดื่ม'],
    ['music_sw_blue_hour', 'โลไฟ ฟ้าสีคราม', 'ช่วงเย็น ชิลล์'],
    // Vlog & Upbeat
    ['music_sw_good_days', 'วันดีๆ (สดใส)', 'วล็อก รีวิวสินค้า'],
    ['music_sw_little_adventures', 'ผจญภัยเล็กๆ', 'วล็อก เที่ยว เดินตลาด'],
    ['music_sw_summer_coast', 'ริมทะเลหน้าร้อน', 'ผลไม้ เครื่องดื่มเย็น'],
    ['music_sw_fresh_start', 'เริ่มต้นใหม่', 'เปิดตัวสินค้าใหม่'],
    // Cinematic
    ['music_sw_rise_of_kings', 'ยิ่งใหญ่ (แนวหนัง)', 'อินโทร เปิดตัวยิ่งใหญ่'],
    ['music_sw_letters_home', 'จดหมายถึงบ้าน', 'ซึ้ง เล่าเรื่องแบรนด์'],
    ['music_sw_new_horizons', 'ขอบฟ้าใหม่', 'แรงบันดาลใจ ฟาร์ม แหล่งผลิต'],
    ['music_sw_under_the_surface', 'ใต้ผิวน้ำ', 'ลึกลับ ชวนลุ้น'],
    // Corporate & Tech
    ['music_sw_bright_ideas', 'ไอเดียสดใส', 'สอนวิธีใช้ ฮาวทู'],
    ['music_sw_clean_lines', 'เรียบหรู (องค์กร)', 'พรีเซนต์งาน องค์กร'],
    ['music_sw_keep_going', 'ไปต่อ', 'สร้างพลัง ทีมงาน'],
    // Gaming & Energy
    ['music_sw_level_up', 'เลเวลอัป', 'โปรแรง แฟลชเซล'],
    ['music_sw_neon_drive', 'ขับรถแสงนีออน', 'ซินธ์ยุค 80 กลางคืน'],
    ['music_sw_fast_lane', 'เลนด่วน', 'เร้าใจ จังหวะเร็วมาก'],
    // Ambient & Calm
    ['music_sw_still_water', 'ผิวน้ำนิ่ง', 'สงบ สปา สุขภาพ'],
    ['music_sw_soft_morning', 'เช้านุ่มๆ', 'อาหารเช้า สุขภาพ'],
    ['music_sw_easy_talk', 'คุยสบายๆ', 'คลิปพูด สัมภาษณ์ (เปิดเบาๆ)'],
    // Hip-hop
    ['music_sw_city_lights', 'ไฟเมือง (ฮิปฮอป)', 'สตรีท ชิค'],
    ['music_sw_night_shift', 'กะดึก (ฮิปฮอป)', 'จังหวะหนัก เท่'],
    // World
    ['music_sw_golden_hour', 'แสงทอง', 'อบอุ่น ธรรมชาติ'],
    ['music_sw_monsoon_dreams', 'ฝันหน้ามรสุม', 'กลิ่นอายเอเชีย'],

    // Open Lo-Fi (CC0)
    ['music_lofi_first_coffee_thoughts', 'กาแฟแก้วแรก', 'คาเฟ่ ตอนเช้า'],
    ['music_lofi_pancakes_in_the_sun', 'แพนเค้กกลางแดด', 'ขนม อาหารเช้า'],
    ['music_lofi_kettle_before_work', 'ต้มน้ำก่อนเข้างาน', 'เช้าวันทำงาน ชิลล์'],
    ['music_lofi_porchlight_golden_hour', 'ไฟหน้าบ้านยามเย็น', 'อบอุ่น ชิลฮอป'],
    ['music_lofi_sunset_offbeat', 'พระอาทิตย์ตกจังหวะเพลิน', 'ชิลฮอป เย็นๆ'],
    ['music_lofi_breezy_afternoon_terrace', 'ระเบียงบ่ายลมเย็น', 'แจ๊ส คาเฟ่'],
    ['music_lofi_linen_and_limoncello', 'เลมอนยามบ่าย', 'แจ๊ส เครื่องดื่ม'],
    ['music_lofi_grandmas_kitchen_on_sunday', 'ครัวคุณยายวันอาทิตย์', 'ทำอาหาร โฮมเมด'],
    ['music_lofi_summer_curbside_glow', 'หน้าร้อนริมทาง', 'ฟังกี้ สนุก'],
    ['music_lofi_golden_afternoon_groove', 'บ่ายแสงทอง', 'โซล อบอุ่น'],
    ['music_lofi_barefoot_in_the_kitchen', 'เท้าเปล่าในครัว', 'ทำอาหาร สบายๆ'],
    ['music_lofi_cafe_da_tarde', 'กาแฟยามบ่าย (บอสซา)', 'คาเฟ่ บอสซาโนวา'],
    ['music_lofi_midnight_steam_and_mango_skin', 'ไอน้ำกับมะม่วง', 'ผลไม้ เขตร้อน'],
    ['music_lofi_teacup_morning_fog', 'ถ้วยชากับหมอกเช้า', 'ชา สไตล์เอเชีย'],
    ['music_lofi_temple_at_dawn', 'วัดยามรุ่ง', 'เอเชีย สงบ'],
    ['music_lofi_a_taste_of_spring', 'รสชาติฤดูใบไม้ผลิ', 'สดชื่น ผักผลไม้'],
    ['music_lofi_picnic_polaroids', 'ปิกนิก', 'สนุก ครอบครัว'],
    ['music_lofi_lemonade_film_grain', 'น้ำมะนาวโทนฟิล์ม', 'เครื่องดื่ม หน้าร้อน'],
    ['music_lofi_midnight_window_glow', 'แสงหน้าต่างเที่ยงคืน', 'กลางคืน เงียบ'],
    ['music_lofi_misty_mountain_sunrise', 'ภูเขาหมอกยามเช้า', 'ธรรมชาติ ฟาร์ม']
  ];
})(typeof window !== 'undefined' ? window : this);
