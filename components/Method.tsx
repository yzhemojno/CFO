import { motion } from "framer-motion";
import { useState } from "react";
import { ChapterTag } from "./Manifesto";

const principles = [
  {
    n: "01",
    title: "Цифры важнее мнений",
    text: "Решения принимаются на основе управленческой отчётности, а не ощущений собственника или менеджеров.",
  },
  {
    n: "02",
    title: "Прозрачность без прикрас",
    text: "Отчёт показывает реальную картину: точки роста и точки провала — без сглаживания острых углов.",
  },
  {
    n: "03",
    title: "Скорость решения",
    text: "Финансовая модель строится так, чтобы ответ на вопрос «а что если» занимал минуты, а не недели.",
  },
  {
    n: "04",
    title: "Независимость суждений",
    text: "Работаю вне штата — это позволяет говорить неудобную правду без страха за карьеру внутри компании.",
  },
];

export default function Method() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="method"
      className="relative flex min-h-screen w-full flex-col justify-center gap-16 bg-[#07070a] px-6 py-32 md:px-12"
    >
      <ChapterTag number="03" title="Метод" />

      <div className="flex flex-col">
        {principles.map((p, i) => (
          <motion.div
            key={p.n}
            onMouseEnter={() => setActive(i)}
            data-cursor-hover
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative cursor-default border-t border-[#efece4]/10 py-8 last:border-b md:py-10"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
              <span className="font-display text-sm text-[#c9a24b] md:w-16">
                {p.n}
              </span>
              <h3 className="font-display flex-1 text-[8vw] leading-[1] text-[#efece4]/30 transition-colors duration-500 group-hover:text-[#efece4] md:text-[3.4vw]">
                {p.title}
              </h3>
              <motion.p
                initial={false}
                animate={{
                  opacity: active === i ? 1 : 0,
                  width: active === i ? "auto" : 0,
                }}
                className="hidden max-w-xs overflow-hidden text-sm leading-relaxed text-[#efece4]/50 md:block"
              >
                {p.text}
              </motion.p>
              <span className="font-display hidden text-2xl text-[#efece4]/20 transition-transform duration-500 group-hover:translate-x-2 group-hover:text-[#c9a24b] md:block">
                →
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#efece4]/50 md:hidden">
              {p.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
