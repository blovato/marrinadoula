import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SITE_INFO, SUPPORT_INTEREST_OPTIONS } from '../data/siteContent';

const OIL_INTEREST = 'Custom Herbal Infused Oil';
const OIL_PREFILL_MESSAGE =
  'Hi Marrina, I’m interested in ordering a custom herbal-infused pregnancy/postpartum oil! Here is the kind of topical herbal support I’m looking for:\n\n';
const NEXT_YEAR = new Date().getFullYear() + 1;
const WEB3FORMS_ACCESS_KEY = '9c72b22e-0f05-4221-ac84-6fa3ba230134';

function getInitialForm(interestParam) {
  if (interestParam === 'oil' || interestParam === OIL_INTEREST) {
    return {
      name: '',
      email: '',
      dueDate: '',
      interest: OIL_INTEREST,
      message: OIL_PREFILL_MESSAGE,
    };
  }
  return {
    name: '',
    email: '',
    dueDate: '',
    interest: SUPPORT_INTEREST_OPTIONS[0],
    message: '',
  };
}

export default function ConnectPage() {
  const [searchParams] = useSearchParams();
  const interestParam = searchParams.get('interest');
  const [formData, setFormData] = useState(() => getInitialForm(interestParam));
  const [submissionState, setSubmissionState] = useState('idle');

  useEffect(() => {
    if (interestParam === 'oil' || interestParam === OIL_INTEREST) {
      setFormData((prev) => ({
        ...prev,
        interest: OIL_INTEREST,
        message: prev.message ? prev.message : OIL_PREFILL_MESSAGE,
      }));
      setSubmissionState('idle');
    }
  }, [interestParam]);

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    setSubmissionState('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const botcheck = new FormData(event.currentTarget).get('botcheck') || '';
    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmissionState('unconfigured');
      return;
    }

    setSubmissionState('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Doula Inquiry: ${formData.interest}${formData.name ? ` — ${formData.name}` : ''}`,
          from_name: 'Marrina Lunas Website',
          name: formData.name || 'Not specified',
          email: formData.email,
          due_date: formData.dueDate || 'Not specified',
          support_interest: formData.interest,
          message: formData.message,
          botcheck,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'We couldn’t send your note. Please try again.');
      }

      setSubmissionState('success');
      setFormData(getInitialForm(interestParam));
    } catch (error) {
      setSubmissionState('error');
      console.error('Web3Forms submission failed:', error);
    }
  };

  return (
    <section
      id="connect"
      className="h-full bg-light-surface-container-low border-b border-light-outline-variant py-xl md:py-2xl"
    >
      <div className="max-w-2xl mx-auto px-lg flex flex-col gap-lg md:gap-xl">
        <div className="flex flex-col gap-xs md:gap-sm">
          <span className="font-label text-label-sm uppercase text-light-primary tracking-widest">
            Let’s Connect
          </span>
          <h1 className="font-display text-display-xl-mobile lg:text-display-lg text-light-on-surface text-balance">
            Send a note to <span className="italic">Marrina</span>
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Share your email and a message—whether you’d like to book a free consult, check
            insurance coverage, or ask about custom herbal oils.
          </p>
        </div>

        <form className="flex flex-col gap-md md:gap-lg" onSubmit={handleSubmit}>
          <input type="text" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md md:gap-lg">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Your Name
              </span>
              <input
                type="text"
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
                placeholder={`Spring ${NEXT_YEAR}`}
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
              required
              value={formData.message}
              onChange={handleChange('message')}
              placeholder="Tell me a little about your pregnancy or what support would feel helpful..."
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-md py-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <div className="flex flex-wrap items-center gap-md md:gap-lg">
            <button
              type="submit"
              disabled={submissionState === 'sending'}
              className="w-full sm:w-auto whitespace-nowrap shrink-0 inline-flex items-center justify-center bg-light-primary text-light-on-primary rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span>{submissionState === 'sending' ? 'Sending…' : 'Send Inquiry'}</span>
            </button>

            {submissionState === 'success' && (
              <p role="status" className="font-body text-body-md text-light-primary">
                Thank you—your inquiry has been sent. Marrina will be in touch soon.
              </p>
            )}
            {submissionState === 'unconfigured' && (
              <p role="alert" className="font-body text-body-md text-light-on-surface-variant">
                The online form isn’t connected yet. You can email{' '}
                <a href={`mailto:${SITE_INFO.email.toLowerCase()}`} className="underline font-semibold">
                  {SITE_INFO.email.toLowerCase()}
                </a>{' '}
                directly.
              </p>
            )}
            {submissionState === 'error' && (
              <p role="alert" className="font-body text-body-md text-light-on-surface-variant">
                We couldn’t send your inquiry. Please try again or email{' '}
                <a href={`mailto:${SITE_INFO.email.toLowerCase()}`} className="underline font-semibold">
                  {SITE_INFO.email.toLowerCase()}
                </a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
