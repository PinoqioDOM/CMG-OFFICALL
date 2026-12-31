import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const title = "საცხოვრებელი კომპლექსების სრული მენეჯმენტი";

const blocks = [
  "inset(0 66% 0 0)",
  "inset(0 34% 0 34%)",
  "inset(0 0 0 66%)",
];

const TEXT_START = 1.5; // წამი: ასოების შემდეგ იწყება აკრეფა
const SPEED = 0.05; // წამი თითო ასოზე
const ALL_LIGHT = TEXT_START + title.length * SPEED + 1; // ბოლოს მთელი სურათი

function Typed({ text, start }: { text: string; start: number }) {
  const words = text.split(" ");

  return (
    <span aria-hidden="true">
      {words.map((word, w) => {
        const before = words.slice(0, w).join("").length + w;
        return (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: start + (before + i) * SPEED, duration: 0 }}
                >
                  {char}
                </motion.span>
              ))}
            </span>{" "}
          </span>
        );
      })}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);

  return (
    <header ref={ref} className="relative min-h-svh overflow-hidden bg-black">
      <motion.div
        style={{ y }}
        className="absolute bottom-0 left-1/2 aspect-[1344/756] w-[max(100%,177.8svh)]"
      >
        {/* პოზიციონირება ცალკე div-ზე, რომ parallax-ს არ შეეშალოს */}
        <div className="absolute inset-0 -translate-x-1/2">
          <img src="/hero.jpg" alt="CMG ასოების ფორმის შენობები" className="absolute inset-0 size-full brightness-0" />
          {blocks.map((clipPath, i) => (
            <motion.img
              key={i}
              src="/hero.jpg"
              alt=""
              className="absolute inset-0 size-full"
              style={{ clipPath }}
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: reduce ? 1 : [0, 1, 0.2, 1] }}
              transition={{ delay: 0.3 + i * 0.5, duration: 0.5 }}
            />
          ))}
          <motion.img
            src="/hero.jpg"
            alt=""
            className="absolute inset-0 size-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : ALL_LIGHT, duration: 1 }}
          />
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-linear-to-t from-brand/90 to-transparent to-30%"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : ALL_LIGHT, duration: 1 }}
      />

      <div className="absolute inset-x-0 bottom-0 px-[6%] pb-5 text-center drop-shadow-lg">
        <h1
          aria-label={title}
          className="font-block text-2xl leading-snug md:text-4xl md:leading-snug [-webkit-text-stroke:4px_black] md:[-webkit-text-stroke:6px_black] [paint-order:stroke_fill]"
        >
          <Typed text={title} start={reduce ? 0 : TEXT_START} />
        </h1>
      </div>
    </header>
  );
}