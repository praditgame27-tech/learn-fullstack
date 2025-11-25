// app.js

// 1. ดึงโมดูล readline ของ Node.js มาใช้
//    readline เอาไว้รับค่าจากคีย์บอร์ดผ่าน terminal/command line
const readline = require('readline');

// 2. สร้าง interface สำหรับคุยกับผู้ใช้ผ่าน console
const rl = readline.createInterface({
  input: process.stdin,   // รับข้อมูลจากคีย์บอร์ด
  output: process.stdout  // แสดงข้อความออกหน้าจอ
});

// 3. ฟังก์ชันคำนวณอายุจากปีเกิด (ปี ค.ศ.)
function getAge(birthYear) {
  const currentYear = new Date().getFullYear(); // ปีปัจจุบันจากระบบ
  return currentYear - birthYear;               // อายุ = ปีปัจจุบัน - ปีเกิด
}

// 4. ถามผู้ใช้ให้กรอกปีเกิด
rl.question("กรุณากรอกปีเกิด (ปี ค.ศ.) เช่น 2000: ", (answer) => {
  // answer = ข้อความที่ผู้ใช้พิมพ์เข้ามา (string)

  // 5. แปลงจาก string -> number
  const birthYear = parseInt(answer, 10);

  // 6. ตรวจสอบว่าเป็นตัวเลขหรือไม่
  if (isNaN(birthYear)) {
    console.log("คุณกรอกปีเกิดไม่ถูกต้อง (ไม่ได้เป็นตัวเลข)");
  } else {
    const currentYear = new Date().getFullYear();

    if (birthYear > currentYear) {
      console.log("ปีเกิดมากกว่าปีปัจจุบัน กรุณากรอกใหม่");
    } else if (birthYear < 1900) {
      console.log("ปีเกิดน้อยผิดปกติ กรุณาตรวจสอบอีกครั้ง");
    } else {
      // 7. ถ้าข้อมูลโอเค ให้คำนวณอายุ
      const age = getAge(birthYear);
      console.log(`คุณอายุประมาณ ${age} ปี (ปีเกิด: ${birthYear})`);
    }
  }

  // 8. ปิด interface
  rl.close();
});

const colors = ["red", "green", "blue"];

// Loop แบบ modern
for (const color of colors) {
  console.log(color);
}

