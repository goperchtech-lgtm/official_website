import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const PERCH = ["P", "E", "R", "C", "H"] as const;

function LetterSlot({
  from,
  to,
  progress,
  fromGold,
}: {
  from: string;
  to: string;
  progress: MotionValue<number>;
  fromGold?: boolean;
}) {
  const fromOp = useTransform(progress, [0, 0.45], [1, 0], { clamp: true });
  const toOp = useTransform(progress, [0.25, 1], [0, 1], { clamp: true });

  const fromClass =
    "morph-char morph-char--out" + (fromGold ? " morph-char--out-gold" : "");

  return (
    <span className="morph-slot">
      <motion.span
        className={fromClass}
        style={{ opacity: fromOp }}
        aria-hidden
      >
        {from}
      </motion.span>
      <motion.span className="morph-char morph-char--in" style={{ opacity: toOp }}>
        {to}
      </motion.span>
    </span>
  );
}

function SuffixIP({ progress }: { progress: MotionValue<number> }) {
  const op = useTransform(progress, [0, 1], [0, 1], { clamp: true });
  const w = useTransform(progress, [0, 1], ["0ch", "2ch"], { clamp: true });

  return (
    <motion.span className="morph-ip" style={{ opacity: op, width: w }}>
      <span className="morph-cell">I</span>
      <span className="morph-cell">P</span>
    </motion.span>
  );
}

export function MorphingTitle() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const goToSu = useTransform(scrollYProgress, [0, 0.22], [0, 1], { clamp: true });
  const ipReveal = useTransform(scrollYProgress, [0.12, 0.38], [0, 1], { clamp: true });

  return (
    <section ref={ref} className="hero-morph">
      <div className="hero-morph__sticky">
        <h1
          className="morph-title"
          aria-label="Goperch becomes Superchip as you scroll"
        >
          <span className="morph-title__word">
            <LetterSlot from="G" to="S" progress={goToSu} fromGold />
            <LetterSlot from="O" to="U" progress={goToSu} fromGold />
            {PERCH.map((ch, i) => (
              <span key={`perch-${i}`} className="morph-cell">
                {ch}
              </span>
            ))}
            <SuffixIP progress={ipReveal} />
          </span>
        </h1>
        <p className="morph-hint">Coming soon</p>
      </div>
    </section>
  );
}
