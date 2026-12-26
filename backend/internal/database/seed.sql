-- Fictional sample data only. Never put real client or personal data here (PDPA).
-- The real communities are not chosen yet: these eight only show that the platform holds many.
-- Running it again puts these rows back to the values below and leaves other rows alone.
INSERT INTO communities (slug, name, district, known_for, description, theme, cover_url)
VALUES
    ('ban-doi-tua-yang', 'บ้านดอยตัวอย่าง', 'แม่แจ่ม', 'ผ้าทอตีนจก',
     'คนที่นี่ทอผ้าเองทุกผืน ลองนั่งกี่แล้วจกลายทีละแถว จนขึ้นเป็นรูปนกรูปโคม',
     'brick', '/art/cover-weave.svg'),
    ('ban-nam-sai-jam-long', 'บ้านน้ำใสจำลอง', 'สันกำแพง', 'ร่มกระดาษสา',
     'หมู่บ้านริมน้ำที่ทำร่มกันแทบทุกบ้าน นั่งวาดลายข้างช่าง แล้วเอาร่มที่วาดเองกลับบ้าน',
     'forest', '/art/cover-umbrella.svg'),
    ('ban-suan-som-mut', 'บ้านสวนสมมุติ', 'ดอยสะเก็ด', 'กาแฟ',
     'ไร่กาแฟใต้ร่มไม้ใหญ่ เดินเก็บเมล็ดสุกกับคนปลูก คั่วเองหนึ่งกระทะ แล้วชิมตอนยังอุ่น',
     'teak', '/art/cover-coffee.svg'),
    ('ban-khrua-thot-long', 'บ้านครัวทดลอง', 'สันทราย', 'อาหารเหนือ',
     'เข้าครัวกับแม่อุ๊ย ตำน้ำพริกหนุ่ม ทำไส้อั่ว แล้วล้อมวงกินขันโตกด้วยกัน',
     'lacquer', '/art/cover-khantoke.svg'),
    ('ban-na-sa-thit', 'บ้านนาสาธิต', 'จอมทอง', 'นาขั้นบันได',
     'นอนโฮมสเตย์กลางนา ตื่นเช้าเดินลงไปดำนาหรือเกี่ยวข้าวกับเจ้าของบ้านตามฤดู',
     'gold', '/art/cover-terrace.svg'),
    ('ban-huai-long-du', 'บ้านห้วยลองดู', 'แม่ริม', 'ผ้าย้อมคราม',
     'มัดลาย จุ่มคราม แล้วรอดูลายที่ออกมาตอนแกะเชือก ไม่มีผืนไหนเหมือนกัน',
     'indigo', '/art/cover-indigo.svg'),
    ('ban-din-thot-sop', 'บ้านดินทดสอบ', 'หางดง', 'เครื่องปั้นดินเผา',
     'ปั้นน้ำต้นใส่น้ำกินแบบคนเหนือ ขึ้นรูปบนแป้นหมุน แล้วกลับมารับหลังเผาเสร็จ',
     'celadon', '/art/cover-pottery.svg'),
    ('ban-khom-ton-baep', 'บ้านโคมต้นแบบ', 'เมืองเชียงใหม่', 'โคมล้านนา',
     'เหลาไม้ไผ่ ขึ้นโครง ปิดกระดาษสา ตัดลายทอง แล้วแขวนโคมของตัวเองไว้หน้าบ้าน',
     'plum', '/art/cover-lantern.svg')
ON CONFLICT (slug) DO UPDATE
SET name = excluded.name, district = excluded.district, known_for = excluded.known_for,
    description = excluded.description, theme = excluded.theme, cover_url = excluded.cover_url;
