const steps = [
  ['Vi pratar', 'Du berättar om företaget. I telefon eller på plats.'],
  ['Du ser ett förslag', 'Du ser hur sidan blir innan du bestämmer dig.'],
  ['Jag sköter resten', 'Domän, drift och ändringar. Ring när något ska bytas.'],
];

export default function Process() {
  return (
    <section id="sa-funkar-det" className="py-20 sm:py-[140px]" aria-labelledby="process-rubrik">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12">
        <div className="reveal text-center">
          <p className="eyebrow">Enkelt för dig</p>
          <h2 id="process-rubrik" className="t-h2 mt-2">Tre steg. Sen är det klart.</h2>
        </div>
        <ol className="mt-10 sm:mt-16 grid gap-3 sm:gap-5 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="reveal bg-mist rounded-lg p-8">
              <span className="text-[15px] font-medium text-fg-3">{i + 1}</span>
              <h3 className="t-h3 mt-5 md:mt-10">{title}</h3>
              <p className="mt-2 text-fg-2">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
