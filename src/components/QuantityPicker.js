"use client";

import { useState } from "react";

export default function QuantityPicker() {
  // C2-1: สร้าง state ชื่อ qty ค่าเริ่มต้น 0
  const [qty, setQty] = useState(0);

  return (
    <div className="mt-3 flex items-center gap-3">
      {/* C2-2: ปุ่มลดจำนวน (ไม่ให้ต่ำกว่า 0) */}
      <button
        onClick={() => setQty(Math.max(0, qty - 1))}
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-50"
      >
        -
      </button>

      {/* C2-3: แสดงค่า qty */}
      <span className="w-6 text-center font-medium">{qty}</span>

      {/* C2-4: ปุ่มเพิ่มจำนวน */}
      <button
        onClick={() => setQty(qty + 1)}
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-50"
      >
        +
      </button>
    </div>
  );
}
