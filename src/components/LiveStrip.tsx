const sites = ['odsmalsburgaren.se', 'bestall.odsmalsburgaren.se', 'maltesstig.com'];

export default function LiveStrip() {
  const row = [...sites, ...sites, ...sites];
  return (
    <div className="relative border-y border-line overflow-hidden py-5" aria-label="Sajter som är live">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
            {row.map((s, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-4 px-8 text-[15px] text-mute whitespace-nowrap">
                <span className="live-dot" aria-hidden="true" />
                <span className="label !text-dim">Live</span>
                <span className="text-paper">{s}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
