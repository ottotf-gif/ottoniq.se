const steps = [
  ['Vi pratar', 'I telefon eller så ses vi. Du berättar om företaget.'],
  ['Du ser ett förslag', 'Jag bygger en skiss. Du ser hur sidan blir innan du bestämmer dig.'],
  ['Vi finslipar', 'Du säger vad som ska ändras, jag ändrar.'],
  ['Den går live', 'Och jag sköter den efter det.'],
];

export default function Process() {
  return (
    <section id="sa-funkar-det" className="py-24 sm:py-36" aria-labelledby="process-rubrik">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <p className="label reveal mb-6">Så går det till</p>
        <h2 id="process-rubrik" className="reveal display text-paper text-[clamp(2.5rem,7vw,6rem)]">
          Fyra steg. <em className="italic">Inga konstigheter.</em>
        </h2>

        <ol className="mt-16 sm:mt-24 border-t border-line">
          {steps.map(([title, body], i) => (
            <li
              key={title}
              className="reveal grid gap-3 sm:grid-cols-12 sm:items-baseline py-8 sm:py-10 border-b border-line"
            >
              <span className="sm:col-span-1 display text-[2rem] text-dim">0{i + 1}</span>
              <h3 className="sm:col-span-5 display text-paper text-[clamp(1.75rem,3.2vw,2.75rem)]">{title}</h3>
              <p className="sm:col-span-6 text-mute">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
