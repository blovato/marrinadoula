import { Link } from 'react-router-dom';
import EditorialImage from '../components/EditorialImage';
import { HOME_PILLARS, IMAGES, SITE_INFO } from '../data/siteContent';

export default function HomePage() {
  const scrollToCare = (e) => {
    e.preventDefault();
    const el = document.getElementById('care');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Airy Hero Section */}
      <section className="max-w-5xl mx-auto px-lg lg:px-xl py-xl lg:py-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-2xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-md lg:gap-lg">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              {SITE_INFO.region}
            </span>

            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
              Birth &amp; Postpartum <span className="italic">Doula Care</span>
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Hi, I’m Marrina Lunas—a birth and postpartum doula with a B.S. in Nutrition and
              certification in lactation support. I’m here to help you feel steady, nourished, and
              cared for through every stage of motherhood.
            </p>

            <div className="w-full sm:w-auto flex flex-wrap items-center gap-md lg:gap-lg pt-sm">
              <Link
                to="/resources#connect"
                className="w-full sm:w-auto whitespace-nowrap shrink-0 inline-flex items-center justify-center bg-light-primary text-light-on-primary rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Book a Free Consult</span>
              </Link>

              <a
                href="#care"
                onClick={scrollToCare}
                className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-press"
              >
                How I Support You →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.heroPortrait.src}
              alt={IMAGES.heroPortrait.alt}
              className="w-full h-auto object-cover object-top rounded-md"
            />
          </div>
        </div>
      </section>

      {/* Quiet Philosophy & 3 Care Pillars */}
      <section
        id="care"
        className="bg-light-surface-container-low border-y border-light-outline-variant py-xl lg:py-3xl"
      >
        <div className="max-w-5xl mx-auto px-lg lg:px-xl flex flex-col gap-xl lg:gap-2xl">
          <blockquote className="font-headline italic text-headline-lg-mobile lg:text-headline-lg text-light-on-surface max-w-3xl text-balance">
            “I believe every mama deserves to feel empowered, nurtured, and cared for during this
            vulnerable and sacred time.”
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg md:gap-xl pt-md md:pt-lg border-t border-light-outline-variant">
            {HOME_PILLARS.map((pillar) => (
              <div key={pillar.eyebrow} className="flex flex-col gap-xs md:gap-sm">
                <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                  {pillar.eyebrow}
                </span>
                <h2 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Herbal Infused Oil */}
      <section id="offerings" className="max-w-5xl mx-auto px-lg lg:px-xl py-xl lg:py-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-2xl items-center">
          <div className="lg:col-span-5">
            <EditorialImage
              src={IMAGES.herbalOil.src}
              alt={IMAGES.herbalOil.alt}
              className="w-full h-auto object-cover rounded-md"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-sm md:gap-md">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              Botanical Offering
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Custom Herbal Infused Oil
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              I’ve been crafting botanical herbal oil infusions for years for pregnancy and
              postpartum self-care. Choose from high-quality oils and medicinal herbs, and I will
              create a custom batch just for you.
            </p>

            <a
              href={`mailto:${SITE_INFO.email}?subject=Custom%20Herbal%20Infused%20Oil%20Inquiry`}
              className="mt-xs md:mt-sm w-full sm:w-auto inline-flex items-center justify-center bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span>Inquire About Custom Oil</span>
            </a>
          </div>
        </div>
      </section>

      {/* Single Featured Client Note */}
      <section
        id="testimonials"
        className="bg-light-secondary-container border-y border-light-outline-variant py-xl lg:py-3xl"
      >
        <div className="max-w-3xl mx-auto px-lg md:text-center flex flex-col md:items-center gap-md md:gap-lg">
          <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
            Kind Words
          </span>
          <blockquote className="font-headline italic text-headline-md text-light-on-surface text-pretty">
            “Marrina gently reminded me that I didn’t have to lose myself in motherhood. Her
            presence brought calm to the storm, and her support made space for me to breathe,
            reflect, and recover.”
          </blockquote>
          <p className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
            — SM, Postpartum Doula Client
          </p>
        </div>
      </section>
    </>
  );
}
