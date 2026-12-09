const points = [
  ['På Google', 'Rätt rubriker och texter, så att du hittas när någon söker.'],
  ['På kartan', 'Jag hjälper dig få ordning på din Google-profil.'],
  ['I mobilen', 'Byggd för mobilen först. Det är där de flesta letar.'],
  ['Direkt', 'Sidan laddar snabbt. Ingen hinner tröttna.'],
];

export default function Visibility() {
  return (
    <section id="syns" className="bg-mist py-20 sm:py-[140px] scroll-mt-16" aria-labelledby="syns-rubrik">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12">
        <div className="reveal text-center">
          <p className="eyebrow">Så syns du</p>
          <h2 id="syns-rubrik" className="t-h2 mt-2">Där dina kunder letar.</h2>
        </div>
        <div className="mt-10 sm:mt-[72px] grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 lg:gap-10">
          {points.map(([title, text]) => (
            <div key={title} className="reveal border-t border-hair pt-6">
              <h3 className="text-[21px] font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-[16px] text-fg-2">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
