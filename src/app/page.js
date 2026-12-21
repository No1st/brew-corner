import Button from "@/components/Button";
import MenuBrowser from "@/components/MenuBrowser";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-50 text-stone-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 border-b border-brand-100/80 bg-brand-50/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-brand-50 shadow-sm">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <path d="M6 2v3" />
                <path d="M10 2v3" />
                <path d="M14 2v3" />
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight text-brand-900">
              Brew Corner
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm font-medium text-stone-600">
            <a href="#menu" className="transition-colors hover:text-brand-700">
              เมนูแนะนำ
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-brand-700"
            >
              ติดต่อร้าน
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-b from-brand-100/70 via-brand-50 to-brand-50">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-600/20 bg-white/80 px-4 py-1 text-xs font-medium tracking-wider text-brand-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            ARTISAN COFFEE &amp; TEA • เปิดทุกวัน 08:00 – 18:00 น.
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-brand-900 sm:text-6xl">
            Brew Corner
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            กาแฟหอมกรุ่นคั่วสดใหม่ทุกเช้า คัดสรรเมล็ดและวัตถุดิบคุณภาพ
            เพื่อช่วงเวลาดี ๆ ในทุกแก้วของคุณ
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button>ดูเมนู</Button>
            <a
              href="#contact"
              className="rounded-lg border border-brand-600/40 bg-white/60 px-5 py-2 font-medium text-brand-700 transition-colors hover:bg-brand-100"
            >
              เวลาเปิดร้าน
            </a>
          </div>

          {/* จุดเด่นร้าน */}
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-brand-600/15 border-t border-brand-600/15 pt-6 text-center">
            <div className="px-2">
              <p className="text-sm font-bold text-brand-900 sm:text-base">
                คั่วสดใหม่
              </p>
              <p className="mt-0.5 text-xs text-stone-500">Freshly Roasted</p>
            </div>
            <div className="px-2">
              <p className="text-sm font-bold text-brand-900 sm:text-base">
                วัตถุดิบคัดสรร
              </p>
              <p className="mt-0.5 text-xs text-stone-500">Quality Beans</p>
            </div>
            <div className="px-2">
              <p className="text-sm font-bold text-brand-900 sm:text-base">
                ชงแก้วต่อแก้ว
              </p>
              <p className="mt-0.5 text-xs text-stone-500">Made to Order</p>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Section */}
      <main
        id="menu"
        className="mx-auto w-full max-w-5xl flex-1 scroll-mt-20 px-4 py-14 sm:py-16"
      >
        <MenuBrowser products={products} />
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-brand-700/40 bg-brand-900 py-8 text-brand-100"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-center text-sm sm:flex-row sm:text-left">
          <div>
            <p className="font-semibold text-white">Brew Corner</p>
            <p className="mt-0.5 text-xs text-brand-100/75">
              เปิดบริการทุกวัน เวลา 08:00 – 18:00 น.
            </p>
          </div>
          <p className="text-xs text-brand-100/80">
            © 2026 Brew Corner — ธนธรณ์ บานชื่น
          </p>
        </div>
      </footer>
    </div>
  );
}
