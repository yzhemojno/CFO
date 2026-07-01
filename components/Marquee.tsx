const items = [
  "P&L",
  "CASH FLOW",
  "УПРАВЛЕНЧЕСКИЙ УЧЁТ",
  "IPO-READY",
  "UNIT-ЭКОНОМИКА",
  "БЮДЖЕТИРОВАНИЕ",
  "M&A",
  "ФИНМОДЕЛЬ",
  "ИНВЕСТОРЫ",
  "РИСК-МЕНЕДЖМЕНТ",
];

export default function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-[#efece4]/10 bg-[#0b0b0f] py-5">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <span
            key={i}
            className="font-display flex items-center gap-10 text-lg text-[#efece4]/40 md:text-2xl"
          >
            {item}
            <span className="text-[#c9a24b]">◆</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
