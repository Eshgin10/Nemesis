import { motion } from "motion/react";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  bg?: "white" | "gray" | "black";
}

export const Section = ({ id, className = "", children, bg = "black" }: SectionProps) => {
  const bgClasses = {
    white: "bg-white text-black",
    gray: "bg-brand-surface text-brand-text",
    black: "bg-brand-bg text-brand-text",
  };

  return (
    <section
      id={id}
      className={`flex min-h-[60vh] items-center justify-center border-b border-brand-border px-0 py-16 md:min-h-screen md:py-24 ${bgClasses[bg]} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-6xl"
      >
        {children}
      </motion.div>
    </section>
  );
};
