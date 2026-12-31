import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import TbilisiMap from "./components/TbilisiMap";

export default function App() {
  return (
    <div className="bg-brand text-white">
      <Hero />
      <main>
        <Services />
        <TbilisiMap />
      </main>
      <Footer />
    </div>
  );
}
