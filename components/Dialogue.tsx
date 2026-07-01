import { motion } from "framer-motion";
import { ChapterTag } from "./Manifesto";

const contacts = [
  { label: "Telegram", value: "@smirnova_cfo", href: "https://t.me/" },
  { label: "Почта", value: "hello@smirnova-cfo.ru", href: "mailto:hello@smirnova-cfo.ru" },
  { label: "Телефон", value: "+7 999 000 00 00", href: "tel:+79990000000" },
];

export default function Dialogue() {
  return (
    <section
      id="dialogue"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0a0a0d] px-6 pt-32 pb-10 md:px-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(201,162,75,0.15),transparent_50%)]" />

      <ChapterTag number="04" title="Диалог" />

      <div className="relative z-10 flex flex-1 flex-col items-start justify-center gap-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[16vw] leading-[0.85] md:text-[9vw]"
        >
          Обсудим
          <br />
          <span className="text-outline">цифры?</span>
        </motion.h2>

        <motion.a
          href="mailto:hello@smirnova-cfo.ru"
          data-cursor-hover
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="group inline-flex items-center gap-4 rounded-full border border-[#efece4]/25 px-8 py-4 text-sm uppercase tracking-[0.3em] transition-colors hover:border-[#c9a24b] hover:text-[#c9a24b]"
        >
          Написать напрямую
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </motion.a>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-8 border-t border-[#efece4]/10 pt-8 md:grid-cols-3">
        {contacts.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            data-cursor-hover
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group flex flex-col gap-1"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#efece4]/40">
              {c.label}
            </span>
            <span className="text-lg text-[#efece4]/80 transition-colors group-hover:text-[#c9a24b]">
              {c.value}
            </span>
          </motion.a>
        ))}
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-start justify-between gap-4 text-xs uppercase tracking-[0.2em] text-[#efece4]/30 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} Екатерина Смирнова — независимый CFO</span>
        <span>Москва · Работаю удалённо по всему миру</span>
      </div>
    </section>
  );
}
