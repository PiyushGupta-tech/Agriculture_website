export default function TrustTicker() {
  const items = ["100% KNOWLEDGE", "100% SUPPORT", "100% TRUST", "100% QUALITY"];
  const row = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden bg-brand-shine py-3 text-white shadow-inner">
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap text-sm font-semibold tracking-wide sm:text-base">
        {row.map((t, i) => (
          <span key={`${t}-${i}`} className="inline-flex items-center gap-10">
            {t}
            <span className="text-white/80">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
