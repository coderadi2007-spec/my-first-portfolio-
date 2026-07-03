import { motion } from "framer-motion";
import { MouseEvent as ReactMouseEvent, ReactNode, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "solid" | "outline";
  className?: string;
};

export default function MagneticButton({ children, onClick, href, variant = "solid", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: ReactMouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: relX * 0.25, y: relY * 0.4 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm tracking-wide transition-colors duration-300 ease-smooth";
  const styles =
    variant === "solid"
      ? "bg-bone text-ink hover:bg-signal"
      : "border border-ink-border text-bone hover:border-signal hover:text-signal";

  const Comp: any = href ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
    >
      <Comp
        href={href}
        onClick={onClick}
        className={`${base} ${styles} ${className}`}
        whileTap={{ scale: 0.96 }}
      >
        {children}
        <ArrowRight
          size={16}
          className="transition-transform duration-300 ease-smooth group-hover:translate-x-1"
        />
      </Comp>
    </motion.div>
  );
}
