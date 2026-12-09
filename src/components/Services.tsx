import { BagIcon, CalendarIcon, ScreenIcon } from './Icons';

const items = [
  { Icon: ScreenIcon, title: 'Hemsida', text: 'Byggd för ditt företag. Snabb, tydlig och lätt att hitta.' },
  { Icon: BagIcon, title: 'Beställning', text: 'Kunderna beställer direkt på sidan. Du ser allt på ett ställe.' },
  { Icon: CalendarIcon, title: 'Bokning', text: 'Kunderna bokar en tid själva. Färre samtal, inga missade tider.' },
];

export default function Services() {
  return (
    <section id="tjanster" className="py-20 sm:py-[140px] text-center scroll-mt-16" aria-labelledby="tjanster-rubrik">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12">
        <div className="reveal">
          <p className="eyebrow">Tjänster</p>
          <h2 id="tjanster-rubrik" className="t-h2 mt-2">Det här bygger jag.</h2>
        </div>
        <div className="mt-10 sm:mt-16 grid gap-3 sm:gap-5 md:grid-cols-3">
          {items.map(({ Icon, title, text }) => (
            <div key={title} className="reveal bg-mist rounded-lg px-8 pt-9 pb-10 flex flex-col items-center">
              <Icon />
              <h3 className="t-h3 mt-7">{title}</h3>
              <p className="mt-2.5 text-fg-2 max-w-[280px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
