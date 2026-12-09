export default function About() {
  return (
    <section id="om-mig" className="pb-20 sm:pb-[140px]" aria-label="Om Ottoniq">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12">
        <div className="reveal max-w-[720px] mx-auto flex items-center gap-6 sm:gap-7">
          <picture className="shrink-0">
            <source srcSet="/otto.webp" type="image/webp" />
            <img
              src="/otto.jpeg"
              alt="Otto"
              width={96}
              height={96}
              loading="lazy"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover object-[30%_30%]"
            />
          </picture>
          <p className="text-[18px] sm:text-[19px] leading-[1.45] text-fg">
            Ottoniq drivs av Otto i Stenungsund.{' '}
            <span className="text-fg-2">Jag bygger varje sida själv och är den du ringer när något ska ändras.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
