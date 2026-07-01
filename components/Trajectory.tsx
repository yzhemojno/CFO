import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChapterTag } from "./Manifesto";

const points = [
  { year: "2013", label: "Первый финансовый отдел с нуля", value: 20 },
  { year: "2016", label: "CFO в производственном холдинге", value: 45 },
  { year: "2019", label: "Финансовая архитектура для сети из 30 точек", value: 68 },
  { year: "2022", label: "Подготовка компании к сделке M&A", value: 85 },
  { year: "2025", label: "Независимая практика для 40+ собственников", value: 100 },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function Trajectory() {
  const pathRef = useRef<SVGPathElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="trajectory"
      className="relative flex min-h-screen w-full flex-col justify-center gap-16 bg-[#0a0a0d] px-6 py-32 md:px-12"
    >
      <ChapterTag number="02" title="Траектория" />

      <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <div className="flex flex-col justify-center gap-6">
          <h2 className="font-display text-[9vw] leading-[0.95] md:text-[4.2vw]">
            Рост,
            <br />
            выраженный
            <br />
            в цифрах
          </h2>
          <div className="mt-6 flex gap-12">
            <div>
              <div className="font-display text-5xl text-[#c9a24b]">
                <Counter to={2.4} suffix=" млрд ₽" />
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#efece4]/40">
                под управлением отчётности
              </p>
            </div>
            <div>
              <div className="font-display text-5xl text-[#c9a24b]">
                <Counter to={40} suffix="+" />
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#efece4]/40">
                собственников бизнеса
              </p>
            </div>
          </div>
        </div>

        <div ref={wrapRef} className="relative flex items-center">
          <svg
            viewBox="0 0 600 320"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            <motion.path
              ref={pathRef}
              d="M0,280 C80,260 100,120 180,140 C260,160 280,60 360,80 C440,100 460,40 540,20"
              stroke="#c9a24b"
              strokeWidth="2"
              style={{ pathLength }}
            />
            {points.map((p, i) => (
              <g key={i}>
                <circle
                  cx={(i / (points.length - 1)) * 560 + 10}
                  cy={280 - (p.value / 100) * 260}
                  r="4"
                  fill="#efece4"
                />
              </g>
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                x2="600"
                y1={i * 60}
                y2={i * 60}
                stroke="#efece4"
                strokeOpacity="0.06"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-8 flex flex-col divide-y divide-[#efece4]/10 border-t border-[#efece4]/10">
        {points.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group grid grid-cols-[80px_1fr] items-center gap-4 py-5 md:grid-cols-[120px_1fr_100px]"
          >
            <span className="font-display text-2xl text-[#efece4]/40 transition-colors group-hover:text-[#c9a24b]">
              {p.year}
            </span>
            <span className="text-sm text-[#efece4]/70 md:text-base">{p.label}</span>
            <span className="hidden text-right text-xs uppercase tracking-[0.2em] text-[#efece4]/30 md:block">
              этап {i + 1}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
