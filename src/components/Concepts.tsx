const concepts = [
  { tag: 'Bygg', name: 'Byggfirma', text: 'Mörk och stilren. Projekten först.', img: '/koncept/demo1.webp', url: 'https://ottoniq-demo1.bolt.host' },
  { tag: 'Båtservice', name: 'Varv & förvaring', text: 'Tjänster, vinterförvaring och offert.', img: '/koncept/demo2.webp', url: 'https://ottoniq-demo2.bolt.host' },
  { tag: 'Snickeri', name: 'Möbelsnickeri', text: 'Hantverket i fokus, med bokning av möte.', img: '/koncept/demo3.webp', url: 'https://ottoniq-demo3.bolt.host' },
];

export default function Concepts() {
  return (
    <section id="koncept" className="bg-mist py-20 sm:py-[140px] scroll-mt-16" aria-labelledby="koncept-rubrik">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12">
        <div className="reveal">
          <p className="eyebrow">Koncept</p>
          <h2 id="koncept-rubrik" className="t-h2 mt-2">Idéer för din bransch.</h2>
          <p className="lead mt-5 max-w-[620px]">
            Exempel på hur din sida kan se ut. Inga riktiga företag — bara en start att utgå från.
          </p>
        </div>
        <div className="mt-9 sm:mt-14 grid gap-3 sm:gap-5 md:grid-cols-3">
          {concepts.map((c) => (
            <a
              key={c.url}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group bg-canvas rounded-lg overflow-hidden flex flex-col"
            >
              <img
                src={c.img}
                alt={`Konceptsida för ${c.name.toLowerCase()}`}
                width={1400}
                height={716}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover object-left-top"
              />
              <div className="p-6 pb-7">
                <p className="text-[14px] font-medium text-fg-3">
                  <span className="text-fg">Koncept</span> · {c.tag}
                </p>
                <h3 className="mt-2 text-[21px] font-semibold tracking-[-0.02em]">{c.name}</h3>
                <p className="mt-1.5 text-[16px] text-fg-2">{c.text}</p>
                <span className="inline-block mt-4 text-[15px] font-medium text-sea group-hover:opacity-70 transition-opacity">
                  Se konceptet →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
