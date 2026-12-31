import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LiquidDrag from "./components/LiquidDrag";
import TbilisiMap from "./components/TbilisiMap";

export default function App() {
  return (
    <div className="bg-brand text-white">
      <Hero />
      <main>
        <LiquidDrag />
        <TbilisiMap />
      </main>
      <Footer />
    </div>
  );
}
