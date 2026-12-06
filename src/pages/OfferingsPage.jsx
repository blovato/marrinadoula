import { Link } from 'react-router-dom';
import EditorialImage from '../components/EditorialImage';
import { IMAGES, OFFERING_STAGES, SITE_INFO } from '../data/siteContent';

export default function OfferingsPage() {
  return (
    <>
      {/* Page Intro */}
      <section className="max-w-5xl mx-auto px-lg lg:px-xl pt-xl md:pt-2xl pb-xl">
        <div className="max-w-2xl flex flex-col gap-md">
          <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
            Offerings &amp; Support
          </span>
          <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
            Care tailored to your <span className="italic">pregnancy &amp; postpartum</span>
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
            From prenatal planning and labor comfort to in-home postpartum support and custom herbal
            infusions, every offering is shaped around what your family needs most.
          </p>
        </div>
      </section>

      {/* Doula Care Stages */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-xl md:py-2xl">
        <div className="max-w-5xl mx-auto px-lg lg:px-xl grid grid-cols-1 md:grid-cols-3 gap-lg md:gap-xl">
          {OFFERING_STAGES.map((stage, index) => (
            <article
              key={stage.eyebrow}
              className={`flex flex-col gap-xs md:gap-md ${
                index > 0 ? 'pt-md md:pt-0 border-t md:border-t-0 border-light-outline-variant' : ''
              }`}
            >
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                {stage.eyebrow}
              </span>
              <h2 className="font-headline italic text-headline-md text-light-on-surface">
                {stage.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Custom Herbal Infused Oil Feature */}
      <section className="max-w-5xl mx-auto px-lg lg:px-xl py-xl lg:py-3xl">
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
              Small-Batch Botanicals
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Custom Herbal Infused Pregnancy &amp; Postpartum Oil
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
              I have been crafting botanical herbal oil infusions for years and am excited to share
              this as an offering. A custom oil takes your self-care during pregnancy and postpartum
              to the next level.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              You get to choose from various high-quality oils and medicinal herbs. Send me an
              inquiry and we can chat about what topical herbal support you’re looking for—I will
              then create a batch just for you and send it your way.
            </p>

            <div className="w-full sm:w-auto flex flex-wrap items-center gap-md pt-sm">
              <a
                href={`mailto:${SITE_INFO.email}?subject=Custom%20Herbal%20Infused%20Oil%20Inquiry`}
                className="w-full sm:w-auto whitespace-nowrap shrink-0 inline-flex items-center justify-center bg-light-primary text-light-on-primary rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Send an Inquiry</span>
              </a>

              <Link
                to="/resources#connect"
                className="w-full sm:w-auto whitespace-nowrap shrink-0 inline-flex items-center justify-center bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Book Doula Consult</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
