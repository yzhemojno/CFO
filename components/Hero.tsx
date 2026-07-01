import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] w-full items-end justify-center overflow-hidden bg-[#07070a]"
    >
      {/* abstract financial backdrop */}
      <div
        className="absolute inset-0 opacity-40 mix-blend-screen"
        style={{
          backgroundImage: "url('/images/abstract-finance.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07070a] via-transparent to-[#07070a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,162,75,0.12),transparent_55%)]" />

      {/* grid lines */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="border-r border-[#efece4]/[0.05]" />
          ))}
        </div>
      </div>

      {/* headline */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 flex w-full flex-1 flex-col justify-between px-6 pt-32 pb-6 md:px-12"
      >
        <div className="flex flex-col gap-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xs uppercase tracking-[0.4em] text-[#c9a24b]"
          >
            Независимый финансовый директор
          </motion.p>

          <h1 className="font-display select-none text-[15vw] leading-[0.82] text-[#efece4] md:text-[8.4vw]">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block overflow-hidden"
            >
              <span className="block">Деньги</span>
            </motion.span>
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block overflow-hidden"
            >
              <span className="block text-outline">говорят</span>
            </motion.span>
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.45, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block overflow-hidden"
            >
              <span className="block">языком&nbsp;цифр</span>
            </motion.span>
          </h1>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#efece4]/15 pt-6 md:flex-row md:items-end">
          <p className="max-w-md text-sm leading-relaxed text-[#efece4]/60 md:text-base">
            Екатерина Смирнова — выстраиваю финансовую архитектуру бизнеса
            так, чтобы решения принимались на основе цифр, а не интуиции.
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#efece4]/50"
          >
            Листайте вниз
            <span className="h-8 w-px bg-[#efece4]/40" />
          </motion.div>
        </div>
      </motion.div>

      {/* grounding glow beneath portrait */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-[4] h-40 w-[60%] rounded-full bg-[#c9a24b]/10 blur-[80px] md:right-10 md:w-[30%]" />

      {/* portrait, full height, no frame */}
      <motion.img
        style={{ y: portraitY }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        src="/images/cfo-portrait.png"
        alt="Екатерина Смирнова, независимый финансовый директор"
        className="pointer-events-none absolute bottom-0 right-[-4%] z-[5] h-[58svh] w-auto max-w-none object-contain object-bottom opacity-90 drop-shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:right-0 sm:h-[70svh] sm:opacity-100 md:right-8 md:h-[92svh] lg:right-20"
      />
    </section>
  );
}
