import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { id: "manifesto", label: "01 · Манифест" },
  { id: "trajectory", label: "02 · Траектория" },
  { id: "method", label: "03 · Метод" },
  { id: "dialogue", label: "04 · Диалог" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-6 py-5 transition-colors duration-500 md:px-12 ${
          scrolled ? "backdrop-blur-md bg-[#07070a]/60" : ""
        }`}
      >
        <a
          href="#top"
          data-cursor-hover
          className="font-display text-sm uppercase tracking-[0.25em] text-[#efece4]"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Е.&nbsp;Смирнова <span className="text-[#c9a24b]">·</span> CFO
        </a>

        <button
          data-cursor-hover
          onClick={() => setOpen(true)}
          className="group flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#efece4]/80"
        >
          Меню
          <span className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border border-[#efece4]/30 transition-colors group-hover:border-[#c9a24b]">
            <span className="h-px w-4 bg-current" />
            <span className="h-px w-4 bg-current" />
          </span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0a0a0d] px-8 py-10 md:px-20 md:py-16"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm uppercase tracking-[0.25em]">
                Е. Смирнова · CFO
              </span>
              <button
                data-cursor-hover
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#efece4]/30"
              >
                <span className="relative block h-4 w-4">
                  <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                  <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  data-cursor-hover
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
                  onClick={() => scrollTo(l.id)}
                  className="text-left font-display text-[12vw] leading-[0.95] text-[#efece4]/90 transition-colors hover:text-[#c9a24b] md:text-[6vw]"
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col gap-1 text-sm uppercase tracking-[0.2em] text-[#efece4]/50 md:flex-row md:gap-10">
              <span>Москва · Удалённо</span>
              <span>hello@smirnova-cfo.ru</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
