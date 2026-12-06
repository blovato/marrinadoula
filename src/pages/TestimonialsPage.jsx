import { TESTIMONIALS } from '../data/siteContent';

export default function TestimonialsPage() {
  return (
    <>
      {/* Page Intro */}
      <section className="max-w-5xl mx-auto px-lg lg:px-xl pt-xl md:pt-2xl pb-xl border-b border-light-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-lg md:gap-2xl items-center">
          <div className="md:col-span-7 flex flex-col gap-sm md:gap-md">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              Client Testimonials
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
              Words from <span className="italic">families</span>
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
              Stories from mothers and families across Lake and Mendocino County during pregnancy,
              birth, and the fourth trimester.
            </p>
          </div>
          <div className="md:col-span-5">
            <img
              src="./images/flower.jpg"
              alt="Flower in soft natural light"
              className="w-full aspect-square object-cover rounded-md"
            />
          </div>
        </div>
      </section>

      {/* Airy Editorial Stories */}
      <section className="max-w-5xl mx-auto px-lg lg:px-xl py-xl md:py-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-xl md:gap-2xl">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="flex flex-col gap-sm md:gap-md pb-lg md:pb-xl border-b border-light-outline-variant"
            >
              <blockquote className="font-headline italic text-headline-md text-light-on-surface text-pretty">
                {item.quote}
              </blockquote>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.body}
              </p>
              <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
                {item.author}
              </span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
