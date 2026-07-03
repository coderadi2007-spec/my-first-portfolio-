import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  value: string;
  label: string;
};

export default function StatCounter({ value, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const numericMatch = value.match(/[\d.]+/);
  const numeric = numericMatch ? parseFloat(numericMatch[0]) : null;
  const prefix = numeric !== null ? value.split(numericMatch![0])[0] : "";
  const suffix = numeric !== null ? value.split(numericMatch![0])[1] : "";

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 24, stiffness: 90 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (isInView && numeric !== null) {
      motionValue.set(numeric);
    }
  }, [isInView, numeric, motionValue]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      const isDecimal = numeric !== null && numeric % 1 !== 0;
      setDisplay(isDecimal ? v.toFixed(1) : Math.round(v).toString());
    });
    return unsub;
  }, [spring, numeric]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-1"
    >
      <span className="font-display text-4xl md:text-5xl font-medium text-bone">
        {numeric !== null ? `${prefix}${display}${suffix}` : value}
      </span>
      <span className="font-mono text-xs uppercase tracking-wide text-bone-dim">{label}</span>
    </motion.div>
  );
}
