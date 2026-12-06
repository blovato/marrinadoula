import { useState } from 'react';
import EditorialImage from '../components/EditorialImage';
import { IMAGES, SITE_INFO, SUPPORT_INTEREST_OPTIONS } from '../data/siteContent';

const INITIAL_FORM = {
  name: '',
  email: '',
  dueDate: '',
  interest: SUPPORT_INTEREST_OPTIONS[0],
  message: '',
};

export default function ResourcesPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Doula Inquiry: ${formData.interest}${formData.name ? ` — ${formData.name}` : ''}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Estimated Due Date: ${formData.dueDate || 'Not specified'}`,
      `Support Interest: ${formData.interest}`,
      '',
      formData.message || '(No additional message)',
    ].join('\n')
  );
  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <>
      {/* About & Credentials Split */}
      <section className="max-w-5xl mx-auto px-lg lg:px-xl py-xl md:py-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-2xl items-center">
          <div className="lg:col-span-5">
            <EditorialImage
              src={IMAGES.chamomileTable.src}
              alt={IMAGES.chamomileTable.alt}
              className="w-full h-72 lg:h-96 object-cover rounded-md"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-sm md:gap-md">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              About &amp; Resources
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-lg text-light-on-surface text-balance">
              Grounded support in <span className="italic">Lake &amp; Mendocino</span>
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
              With a Bachelor of Science in Nutrition and certification as a Lactation Specialist,
              I offer evidence-informed, deeply human support for pregnancy, birth, and postpartum
              recovery.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Many families qualify for full doula coverage through their health insurance. Reach
              out and we can check your benefits together.
            </p>
          </div>
        </div>
      </section>

      {/* Quiet Consult Inquiry Form */}
      <section
        id="connect"
        className="bg-light-surface-container-low border-y border-light-outline-variant py-xl md:py-2xl"
      >
        <div className="max-w-2xl mx-auto px-lg flex flex-col gap-lg md:gap-xl">
          <div className="flex flex-col gap-xs md:gap-sm">
            <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
              Free Consultation
            </span>
            <h2 className="font-headline italic text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Send a note to Marrina
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Share your due date, what kind of support you’re looking for, or ask about custom
              herbal oils.
            </p>
          </div>

          <form className="flex flex-col gap-md md:gap-lg" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md md:gap-lg">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange('name')}
                  placeholder="Maya Chen"
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-md py-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange('email')}
                  placeholder="maya@example.com"
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-md py-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md md:gap-lg">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Estimated Due Date
                </span>
                <input
                  type="text"
                  value={formData.dueDate}
                  onChange={handleChange('dueDate')}
                  placeholder="Spring 2027"
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-md py-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Support Interest
                </span>
                <select
                  value={formData.interest}
                  onChange={handleChange('interest')}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-md py-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {SUPPORT_INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Message
              </span>
              <textarea
                rows={4}
                value={formData.message}
                onChange={handleChange('message')}
                placeholder="Tell me a little about your pregnancy or what support would feel helpful..."
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-md py-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="flex flex-wrap items-center gap-md md:gap-lg">
              <button
                type="submit"
                className="w-full sm:w-auto whitespace-nowrap shrink-0 inline-flex items-center justify-center bg-light-primary text-light-on-primary rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Send Inquiry</span>
              </button>

              {submitted && (
                <div role="status" className="flex flex-wrap items-center gap-sm font-body text-body-md text-light-primary">
                  <span>
                    Thank you—your note is ready. You can{' '}
                    <a href={mailtoHref} className="underline font-semibold hover:text-terracotta">
                      open it in your email app
                    </a>{' '}
                    or write to {SITE_INFO.email} directly.
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
