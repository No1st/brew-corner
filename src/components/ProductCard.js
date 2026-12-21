import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

const categoryStyles = {
  coffee: "bg-brand-100 text-brand-700 border-brand-600/20",
  tea: "bg-emerald-50 text-emerald-800 border-emerald-700/20",
  cocoa: "bg-stone-200/80 text-stone-800 border-stone-400/40",
  bakery: "bg-rose-50 text-rose-700 border-rose-600/20",
};

export default function ProductCard({
  name,
  description,
  price,
  category,
  inStock,
  calories,
  emoji,
}) {
  const badgeStyle =
    categoryStyles[category] || "bg-rose-50 text-rose-700 border-rose-600/20";

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        inStock
          ? "border-brand-100 bg-white shadow-sm hover:-translate-y-1 hover:border-brand-600/30 hover:shadow-xl hover:shadow-brand-900/10"
          : "border-dashed border-stone-300 bg-stone-50/90 opacity-65 grayscale-[30%]"
      }`}
    >
      {/* แถบหัวการ์ด: หมวดหมู่ + สถานะสินค้า */}
      <div className="flex items-center justify-between border-b border-brand-100/70 bg-brand-50/60 px-5 py-2.5">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${badgeStyle}`}
        >
          {category}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
            inStock ? "text-emerald-700" : "text-stone-400"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              inStock ? "bg-emerald-500" : "bg-stone-300"
            }`}
          />
          {inStock ? "พร้อมเสิร์ฟ" : "สินค้าหมด"}
        </span>
      </div>

      {/* เนื้อหาหลัก + ราคา */}
      <div className="flex flex-1 flex-col p-5">
        {/* ส่วนหัวเมนู: กรอบอิโมจิ + ชื่อเมนู + แคลอรี */}
        <div className="flex items-center gap-3.5">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-2xl leading-none"
            aria-hidden="true"
          >
            {emoji}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-tight tracking-tight text-brand-900 transition-colors group-hover:text-brand-700">
              {name}
            </h3>
            <p className="mt-1 text-xs font-medium text-stone-400">
              {calories} kcal
            </p>
          </div>
        </div>

        {/* คำอธิบายเมนู */}
        <p className="mt-3.5 text-sm leading-relaxed text-stone-600">
          {description}
        </p>

        {/* แถบราคา + ปุ่มสั่ง (ชิดล่างเสมอกันทุกใบด้วย mt-auto) */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-dashed border-brand-100 pt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold tracking-tight text-brand-900">
                {price}
              </span>
              <span className="text-xs font-medium text-stone-500">บาท</span>
            </div>

            {inStock ? (
              <Button>สั่งเลย</Button>
            ) : (
              <span className="rounded-full bg-stone-200/80 px-3.5 py-1.5 text-xs font-medium text-stone-500">
                หมดชั่วคราว
              </span>
            )}
          </div>
        </div>
      </div>

      {/* แถบล่าง: ปุ่มถูกใจ (ซ้าย) + ตัวเลือกจำนวน (ขวา) */}
      <div
        className={`flex items-center justify-between gap-2 border-t px-5 pt-0.5 pb-3.5 ${
          inStock
            ? "border-brand-100/70 bg-brand-50/40"
            : "border-stone-200 bg-stone-100/70"
        }`}
      >
        <LikeButton />
        <QuantityPicker />
      </div>
    </article>
  );
}
