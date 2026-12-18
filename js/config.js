/*
 * ตั้งค่าสมุด  ✎
 * ------------------------------------------------------------
 * API_URL  : ลิงก์ Web App ของ Google Apps Script (ลงท้ายด้วย /exec)
 *            ถ้าเว้นว่างไว้ สมุดจะเปิด "โหมดทดลอง" เก็บข้อความไว้แค่ในเครื่องที่เปิดอยู่
 * OWNER    : ชื่อเจ้าของสมุด (โผล่บนปก หัวเว็บ และปุ่มต่างๆ)
 * MAX_CHARS: จำนวนตัวอักษรสูงสุดต่อหน้า (ต้องตรงกับใน Code.gs)
 * POLL_SECONDS: เช็กหน้าใหม่ทุกกี่วินาที ระหว่างที่เปิดเว็บค้างไว้
 */
window.SMUD_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbwaV3CmaB4NQSjbxLvum5XxaSbvDJkL6PlHm0UKzJu-pwdUYGZzaFzEVkYaTTZc9wF3/exec',
  OWNER: 'บรม',
  MAX_CHARS: 300,
  POLL_SECONDS: 60,
};
