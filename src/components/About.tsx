import ScaleIn from './ScaleIn';

export default function About() {
  return (
    <section id="om-mig" className="relative pb-24 sm:pb-36" aria-labelledby="om-rubrik">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
        <ScaleIn>
          <div className="vignette relative overflow-hidden rounded-[6px] aspect-[4/5] sm:aspect-[16/9]">
            <picture>
              <source srcSet="/otto.webp" type="image/webp" />
              <img
                src="/otto.jpeg"
                alt="Otto i båt i Bohusläns skärgård"
                width={1024}
                height={768}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[30%_center]"
              />
            </picture>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-14">
              <p className="label !text-paper/80 mb-4">Om mig</p>
              <h2 id="om-rubrik" className="display text-paper text-[clamp(2.25rem,6vw,5rem)] max-w-3xl">
                Härifrån. <em className="italic">Nåbar.</em>
              </h2>
            </div>
          </div>
        </ScaleIn>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 mt-14 grid gap-10 md:grid-cols-12">
        <p className="reveal md:col-span-7 text-[19px] sm:text-[21px] leading-[1.55] text-paper">
          Jag heter Otto, är 15 år och bor i Stora Höga. Jag började bygga hemsidor för att många
          företag här omkring antingen saknar en, eller har en som inte uppdaterats på flera år.
        </p>
        <div className="reveal md:col-span-4 md:col-start-9 space-y-6 text-[15px]">
          <div className="border-t border-line pt-4">
            <p className="label mb-1">Plats</p>
            <p className="text-paper">Stora Höga / Stenungsund</p>
          </div>
          <div className="border-t border-line pt-4">
            <p className="label mb-1">Jobbar med</p>
            <p className="text-paper">Företag i Bohuslän — vi kan ses om det behövs</p>
          </div>
        </div>
      </div>
    </section>
  );
}
