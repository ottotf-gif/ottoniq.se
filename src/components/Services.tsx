const items = [
  {
    n: 'I',
    title: 'Hemsida',
    body: 'Byggd från grunden för ditt företag. Snabb i mobilen, lätt att hitta på Google och tydlig med hur man når dig.',
  },
  {
    n: 'II',
    title: 'Beställning online',
    body: 'Låt kunderna beställa direkt på sidan — mat, tider eller tjänster. Samma system som Ödsmålsburgaren kör, anpassat för dig.',
  },
  {
    n: 'III',
    title: 'Jag sköter den',
    body: 'Domän, drift och ändringar. Behöver något bytas ringer du, så fixar jag det. Du behöver inte kunna något om hemsidor.',
  },
];

export default function Services() {
  return (
    <section id="tjanster" className="py-24 sm:py-36 bg-ink-2 border-y border-line" aria-labelledby="tjanster-rubrik">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <p className="label reveal mb-6">Vad jag bygger</p>
        <h2 id="tjanster-rubrik" className="reveal display text-paper text-[clamp(2.5rem,7vw,6rem)] max-w-3xl">
          Allt ditt företag behöver på nätet.
        </h2>

        <div className="mt-16 sm:mt-24 grid gap-px bg-line border border-line md:grid-cols-3">
          {items.map((it, i) => (
            <div key={it.n} className="reveal bg-ink-2 p-8 sm:p-10" style={{ transitionDelay: `${i * 0.12}s` }}>
              <span className="display text-[3.5rem] text-dim">{it.n}</span>
              <h3 className="mt-8 display text-paper text-[2rem]">{it.title}</h3>
              <p className="mt-4 text-mute">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
