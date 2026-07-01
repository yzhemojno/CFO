import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const text =
  "Я не веду бухгалтерию. Я строю систему, в которой владелец бизнеса видит правду о деньгах в любой момент — без иллюзий, без красивых, но пустых отчётов, без страха перед цифрами.";

export default function Manifesto() {
  const words = text.split(" ");
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.4"],
  });

  return (
    <section
      id="manifesto"
      className="relative flex min-h-screen w-full flex-col justify-center gap-16 bg-[#07070a] px-6 py-32 md:px-12"
    >
      <ChapterTag number="01" title="Манифест" />

      <div ref={containerRef} className="max-w-6xl">
        <p className="font-display flex flex-wrap text-[7vw] leading-[1.05] tracking-tight md:text-[3.6vw]">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>

      <div className="grid max-w-6xl grid-cols-1 gap-10 border-t border-[#efece4]/10 pt-10 md:grid-cols-3">
        {[
          {
            n: "12+",
            l: "лет в финансовом управлении бизнесом разного масштаба",
          },
          { n: "40+", l: "проектов постановки управленческого учёта и CFO-функции" },
          { n: "0", l: "шаблонных отчётов — только то, что решает задачу" },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="flex flex-col gap-2"
          >
            <span className="font-display text-4xl text-[#c9a24b]">{s.n}</span>
            <span className="text-sm leading-relaxed text-[#efece4]/50">{s.l}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.3em] text-[#efece4]">
      {children}
    </motion.span>
  );
}

export function ChapterTag({ number, title }: { number: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-4"
    >
      <span className="font-display text-sm text-[#c9a24b]">{number}</span>
      <span className="h-px w-12 bg-[#efece4]/30" />
      <span className="text-xs uppercase tracking-[0.4em] text-[#efece4]/50">
        {title}
      </span>
    </motion.div>
  );
}
