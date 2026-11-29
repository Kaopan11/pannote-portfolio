import type { Product } from "@/types";

// All three products are not for sale yet.
export const products: Product[] = [
  {
    name: "PanNote Coding Notes",
    platform: "Notion",
    description: "สรุปโน้ตเขียนโค้ดของ PanNote ที่อ่านต่อได้",
    // TODO: add the price.
    price: "",
    status: "coming-soon",
    // TODO: add the buy link.
    buyUrl: "",
  },
  {
    name: "Sheets Templates",
    platform: "Google Sheets",
    description: "เทมเพลต Google Sheets สำหรับจัดงานและตัวเลข",
    // TODO: add the price.
    price: "",
    status: "coming-soon",
    // TODO: add the buy link.
    buyUrl: "",
  },
  {
    name: "Learning Planner",
    platform: "Notion",
    description: "แพลนเนอร์สำหรับวางแผนการเรียนรู้",
    // TODO: add the price.
    price: "",
    status: "coming-soon",
    // TODO: add the buy link.
    buyUrl: "",
  },
];
