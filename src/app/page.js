import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

const menu = [
  { name: "Espresso", price: 60 },
  { name: "Latte", price: 75 },
  { name: "Mocha", price: 80 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <Navbar shopName="Brew Corner" />
      <Hero title="Brew Corner" owner="ธนธรณ์ บานชื่น" />
      <MenuSection title="เมนูแนะนำ" items={menu} />
      <p className="text-center py-4 text-stone-600">
        เปิดบริการทุกวัน เวลา 08:00 - 18:00 น.
      </p>
      <Footer owner="ธนธรณ์ บานชื่น" />
    </div>
  );
}
