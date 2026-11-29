import type { Project } from "@/types";

// The four projects shown on the home page.
export const projects: Project[] = [
  {
    name: "TaxSmart AI",
    url: "https://taxsmart-frontend.vercel.app",
    githubUrls: [
      "https://github.com/Kaopan11/taxsmart-frontend",
      "https://github.com/Kaopan11/taxsmart-backend",
    ],
    description:
      "แอปจัดการใบเสร็จด้วย Gemini OCR พร้อมคำนวณค่าลดหย่อนภาษี",
    tags: ["Next.js", "React", "Tailwind CSS", "Node.js", "NestJS", "Gemini OCR"],
    coverImage: "/images/projects/taxsmart-ai.png",
  },
  {
    name: "Pet Sitter App",
    url: "https://pet-sitter-app-client-khaki.vercel.app",
    githubUrls: [
      "https://github.com/Kaopan11/pet-sitter-app-client",
      "https://github.com/Kaopan11/pet-sitter-app-server",
    ],
    description:
      "แพลตฟอร์มจองพี่เลี้ยงสัตว์ 3 บทบาท ทำระบบจอง รายได้ และจ่ายเงิน Stripe",
    tags: ["Next.js", "Tailwind CSS", "Node.js", "Express", "Supabase", "Stripe"],
    coverImage: "/images/projects/pet-sitter-app.png",
  },
  {
    name: "Stone Shop Dashboard",
    url: "https://lookerstudio.google.com/reporting/cdcc116f-438e-41ba-b003-eb7be8185221",
    githubUrls: [],
    description:
      "แดชบอร์ด Looker Studio วิเคราะห์ยอดขายและกำไรร้าน พร้อมตัวกรอง 6 รายการ",
    tags: ["Looker Studio", "Google Sheets", "Charts", "Filters"],
    coverImage: "/images/projects/stone-shop-dashboard.png",
  },
  {
    name: "Rick & Morty API",
    url: "https://app.notion.com/p/Project-API-Rick-morty-a6e3b2e9058f826a985c010ec335ecd6",
    githubUrls: [],
    description:
      "ดึงข้อมูลตัวละครจาก API ด้วย Python Requests แปลงเป็น CSV และวิเคราะห์ด้วย Pandas",
    tags: ["Python", "Requests", "Pandas"],
    coverImage: "/images/projects/rick-and-morty-api.png",
  },
];
