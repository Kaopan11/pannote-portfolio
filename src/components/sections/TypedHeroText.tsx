"use client";

import { useEffect, useState } from "react";

const name = "Peerawat Kaewchay";
const intro =
  "สนุกกับการลงมือทำตั้งแต่โค้ด งานข้อมูล ไปจนถึงโปรดักต์จริง\nแล้วเก็บมาเล่าต่อไว้ที่ PanNote";

// Type the name first, then the intro line.
export function TypedHeroText() {
  const [count, setCount] = useState(0);
  const total = name.length + intro.length;

  // Add one letter after a short wait.
  useEffect(() => {
    if (count >= total) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCount(count + 1);
    }, 45);

    return () => window.clearTimeout(timer);
  }, [count, total]);

  const nameText = name.slice(0, count);
  const introText = intro.slice(0, Math.max(0, count - name.length));

  return (
    <>
      <h1 className="min-h-10 text-4xl font-semibold text-text">{nameText}</h1>
      <p className="min-h-12 whitespace-pre-line text-muted">{introText}</p>
    </>
  );
}
