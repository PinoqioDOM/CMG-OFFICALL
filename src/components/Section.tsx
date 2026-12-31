import { motion } from "motion/react";
import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
}

export default function Section({ title, children }: SectionProps) {
  return (
    <motion.section
      aria-label={title}
      className="p-2 md:p-3"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
    >
      <div className="overflow-hidden rounded-2xl">{children}</div>
    </motion.section>
  );
}