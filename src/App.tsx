import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LiquidDrag from "./components/LiquidDrag";
import Section from "./components/Section";
import TbilisiMap from "./components/TbilisiMap";
import SocialProof from "./components/SocialProof";

export default function App() {
  return (
    <div className="bg-brand text-white">
      <Section title="მთავარი">
        <Hero />
      </Section>
      <main>
        <Section title="რას ვაკეთებთ">
          <LiquidDrag />
        </Section>
        <Section title="სოციალურობა">
          <SocialProof />
        </Section>
        <Section title="ჩვენი კომპლექსები">
          <TbilisiMap />
        </Section>
      </main>
      <Footer />
    </div>
  );
}