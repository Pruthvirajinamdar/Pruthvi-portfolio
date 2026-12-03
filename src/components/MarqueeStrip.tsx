const MARQUEE_ITEMS = [
  'REVA University, Bengaluru',
  'Computer Science & Engineering (AI & ML)',
  'Full-Stack Web Development',
  'Python · React · Java · MySQL',
  'SmartWeb PG · Donation System · Movie Booking · Gym Management',
];

export default function MarqueeStrip() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-white/[0.07] bg-[#0B0E14] py-3.5 select-none"
    >
      <div className="flex w-max animate-editorial-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-8 text-xs font-medium tracking-wide text-zinc-400 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-zinc-700">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
