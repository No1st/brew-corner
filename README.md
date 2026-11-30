# ☕ Brew Corner

เว็บไซต์ร้านกาแฟสมมติสำหรับฝึกพัฒนาเว็บแอปพลิเคชันด้วย Next.js และ Tailwind CSS โดยเน้นการออกแบบแบบ Component-based, Responsive Mobile-First และการใช้ Design Tokens

🔗 **Live Demo:** [https://brew-corner-weld.vercel.app/](https://brew-corner-weld.vercel.app/)

---

## ✨ ฟีเจอร์หลัก (Features)

- **Responsive Design (Mobile-First):** ปรับการแสดงผลอัตโนมัติตามขนาดหน้าจอ (1 คอลัมน์บนมือถือ, 2 คอลัมน์บนแท็บเล็ต และ 3 คอลัมน์บนหน้าจอคอมพิวเตอร์)
- **Design System & Theme Tokens:** กำหนดชุดสีประจำร้าน (`brand-50` ถึง `brand-900`) ผ่าน `@theme` ของ Tailwind CSS เพื่อให้คุมโทนสีและแก้ไขได้จากจุดเดียว
- **Reusable Components:** แยกส่วนประกอบที่ใช้งานซ้ำ เช่น ปุ่มกด (`Button.js`) เพื่อลดความซ้ำซ้อนของโค้ด
- **ส่วนประกอบครบถ้วน:** ประกอบด้วยแถบเมนูนำทาง (Navbar), ส่วนแนะนำร้าน (Hero), รายการเมนูเครื่องดื่ม 6 รายการ (Menu Section) และส่วนท้ายเว็บไซต์ (Footer)

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Code Quality:** ESLint
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
brew-corner/
├── src/
│   ├── app/
│   │   ├── globals.css      # ตั้งค่า CSS หลักและตัวแปรสี @theme
│   │   ├── layout.js        # โครงสร้างหลักและ Metadata ของเว็บไซต์
│   │   └── page.js          # หน้าแรกของเว็บไซต์ (Navbar, Hero, Menu, Footer)
│   └── components/
│       └── Button.js        # คอมโพเนนต์ปุ่มกดมาตรฐาน
├── package.json
└── README.md
