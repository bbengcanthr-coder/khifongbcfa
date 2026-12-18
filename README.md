# สมุดขี้ฟ้องของบรม ✎

สมุดออนไลน์ที่ใครก็มาเขียนฟ้อง บ่น ระบาย หรือบอกความในใจได้ แล้วก็เปิดอ่านหน้าของคนอื่นได้ทุกหน้า
พลิกได้เหมือนสมุดจริง (ลากมุมกระดาษหรือปัดนิ้ว) มีเสียงกระดาษ เสียงดินสอ เลือกกระดาษ ลายมือ สีหมึก และแปะสติกเกอร์ได้

- หน้าเว็บ: HTML/CSS/JS ล้วน ไม่ต้อง build เอาขึ้น **GitHub Pages** ได้เลย
- ที่เก็บข้อความ: **Google Sheets** ผ่าน Google Apps Script (ฟรี)
- ถ้ายังไม่ได้ต่อชีต เว็บจะเปิด **โหมดทดลอง** ให้ลองเล่นได้ทันที (ข้อความเก็บไว้แค่ในเครื่องที่เปิด)

---

## 1) ต่อกับ Google Sheets (ประมาณ 5 นาที)

1. เข้า [sheets.new](https://sheets.new) สร้างชีตใหม่ ตั้งชื่อตามใจ เช่น `สมุดขี้ฟ้องของบรม`
2. เมนู **ส่วนขยาย (Extensions) → Apps Script**
3. ลบโค้ดที่มีอยู่ แล้ววางโค้ดทั้งหมดจากไฟล์ `apps-script/Code.gs` → กด 💾 บันทึก
4. ด้านบนเลือกฟังก์ชัน **`setup`** แล้วกด **Run**
   - ครั้งแรกจะขอสิทธิ์ → เลือกบัญชีตัวเอง → *Advanced* → *Go to … (unsafe)* → *Allow*
     (ขึ้นคำว่า unsafe เพราะเป็นสคริปต์ที่เราเขียนเอง ไม่ได้ผ่านการรีวิวของ Google ไม่ต้องตกใจ)
   - กลับไปดูชีต จะมีแท็บ **หน้าสมุด** พร้อมหัวตารางเพิ่มขึ้นมา
5. กด **Deploy → New deployment** → ไอคอนฟันเฟือง เลือก **Web app**
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
   - กด **Deploy** แล้วคัดลอก **Web app URL** (ลงท้ายด้วย `/exec`)
6. เปิดไฟล์ `js/config.js` แล้ววางลิงก์ลงไป

```js
window.SMUD_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/xxxxxxxxxxxx/exec',
  OWNER: 'บรม',
  MAX_CHARS: 300,
  POLL_SECONDS: 60,
};
```

> **แก้โค้ดใน Code.gs ทีหลัง?** ไปที่ **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**
> ลิงก์ `/exec` จะเหมือนเดิม ไม่ต้องแก้ config.js

## 2) เอาขึ้น GitHub Pages

1. สร้าง repository ใหม่บน GitHub (Public)
2. กด **Add file → Upload files** แล้วลากไฟล์ **ทั้งหมดในโฟลเดอร์นี้** ไปวาง (ให้ `index.html` อยู่ชั้นบนสุดของ repo) → Commit
3. ไปที่ **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `/(root)` → Save
4. รอ 1–2 นาที เว็บจะอยู่ที่ `https://ชื่อผู้ใช้.github.io/ชื่อrepo/`

ลองเปิดในเครื่องก่อนก็ได้: เปิด Terminal ในโฟลเดอร์นี้แล้วพิมพ์ `python3 -m http.server` จากนั้นเข้า `http://localhost:8000`

**ภาพตอนแชร์ลิงก์ (LINE / Facebook):** ใน `index.html` เปลี่ยน `content="og-image.jpg"` เป็นลิงก์เต็ม เช่น
`https://ชื่อผู้ใช้.github.io/ชื่อrepo/og-image.jpg` จะขึ้นรูปปกสวยๆ ทุกแอป

## 3) ดูแลสมุด

| อยากทำ | วิธี |
|---|---|
| ซ่อนหน้าที่ไม่เหมาะสม | ติ๊กช่อง **ซ่อน** ในแถวนั้นของชีต คนที่เปิดเว็บอยู่จะเห็นหน้านั้นหายไปในรอบเช็กถัดไป (ไม่เกินราว 1 นาที) |
| ลบถาวร | ลบทั้งแถวในชีตได้เลย |
| เปลี่ยนชื่อเจ้าของสมุด | แก้ `OWNER` ใน `js/config.js` (ปก หัวเว็บ ปุ่ม เปลี่ยนตามหมด) |
| จำกัดความยาวต่อหน้า | แก้ `MAX_CHARS` ทั้งใน `js/config.js` และ `apps-script/Code.gs` ให้ตรงกัน |
| กันสแปม | ตั้งไว้แล้ว: เครื่องเดียวกันเขียนได้ทุก 20 วินาที, ทั้งเว็บรับได้ 40 หน้า/นาที (ปรับได้ใน Code.gs) |

## 4) เพิ่มสติกเกอร์ของตัวเอง

1. เตรียมรูป PNG/WebP พื้นหลังโปร่งใส (ไดคัทขอบขาวแล้วจะสวยที่สุด) วางในโฟลเดอร์ `stickers/`
2. ใน `js/app.js` เพิ่มบรรทัดในรายการ `STICKERS` เช่น
   `{ id: 'my-bear', name: 'หมีน้อย', src: 'stickers/my-bear.webp', w: 110, kind: 'sticker' },`
   (`w` = ความกว้างตั้งต้นบนหน้ากระดาษ 420 หน่วย)
3. ใน `apps-script/Code.gs` เพิ่ม `'my-bear'` ในรายการ `ITEMS` แล้ว Deploy เวอร์ชันใหม่

## โครงสร้างไฟล์

```
index.html            หน้าเว็บ
css/style.css         หน้าตาทั้งหมด (ปก กระดาษ 9 แบบ โต๊ะเขียน)
js/config.js          ตั้งค่า (ลิงก์ชีต ชื่อเจ้าของ)
js/app.js             สมุด การพลิกหน้า โต๊ะเขียน การส่งข้อมูล
js/sound.js           เสียงกระดาษ/ดินสอ/สติกเกอร์ สังเคราะห์สดด้วย Web Audio (ไม่มีไฟล์เสียง)
vendor/               ไลบรารีพลิกหน้า StPageFlip (MIT)
fonts/                ฟอนต์ลายมือ 5 แบบ
stickers/ stamps/     สติกเกอร์ไดคัทและตราปั๊ม
img/                  เท็กซ์เจอร์กระดาษและหนัง
apps-script/Code.gs   โค้ดหลังบ้านสำหรับ Google Sheets
```

## เครดิต

- ฟอนต์ **iannnnn-RABBIT** โดย Prachya Singhto (iannnnn) — เงื่อนไขการใช้ดูที่ [f0nt.com/about/license](https://www.f0nt.com/about/license/)
- ฟอนต์ **Torsilp Khitthueng Samoe** (คิดถึงเสมอ) โดย rajuntorsilp
- ฟอนต์ **FC Rooster [Non-commercial]** โดย Fontcraft (Suwisa Sae-ueng) — รุ่นนี้ใช้ได้เฉพาะงานที่ไม่ใช่เชิงพาณิชย์
- ฟอนต์ **MN Burger Bold** และ **MN Pak Kad Hom Bold** โดย MANEE MEEFONT CO., LTD.
- ถ้าจะใช้สมุดนี้หารายได้ ควรเช็กสิทธิ์การใช้ฟอนต์บนเว็บกับผู้ออกแบบแต่ละรายก่อน
- **StPageFlip** (page-flip) โดย Nodlik — MIT License
