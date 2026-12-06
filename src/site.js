const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileNav = document.querySelector('#mobile-nav');

if (menuToggle && mobileNav) {
  const openIcon = menuToggle.querySelector('[data-menu-icon="open"]');
  const closeIcon = menuToggle.querySelector('[data-menu-icon="close"]');

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !isOpen;
    mobileNav.classList.toggle('hidden', !isOpen);
    openIcon?.classList.toggle('hidden', isOpen);
    closeIcon?.classList.toggle('hidden', !isOpen);
  });
}

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const dueDateInput = contactForm.querySelector('[data-due-date]');
  const supportInterestInput = contactForm.querySelector('[data-support-interest]');
  const status = contactForm.querySelector('[data-form-status]');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitLabel = contactForm.querySelector('[data-submit-label]');
  const nextYear = new Date().getFullYear() + 1;
  const oilPrefillMessage =
    'Hi Marrina, I’m interested in ordering a custom herbal-infused pregnancy/postpartum oil! Here is the kind of topical herbal support I’m looking for:\n\n';

  dueDateInput.placeholder = `Spring ${nextYear}`;

  if (new URLSearchParams(window.location.search).get('interest') === 'oil') {
    supportInterestInput.value = 'Custom Herbal Infused Oil';
    contactForm.elements.message.value = oilPrefillMessage;
  }

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';
    submitButton.disabled = true;
    submitLabel.textContent = 'Sending…';

    const payload = Object.fromEntries(new FormData(contactForm).entries());
    payload.subject = `Doula Inquiry: ${payload.support_interest}${payload.name ? ` — ${payload.name}` : ''}`;
    payload.from_name = 'Marrina Lunas Website';
    payload.name = payload.name || 'Not specified';
    payload.due_date = payload.due_date || 'Not specified';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'We couldn’t send your note. Please try again.');
      }

      contactForm.reset();
      dueDateInput.placeholder = `Spring ${nextYear}`;
      status.textContent = 'Thank you—your inquiry has been sent. Marrina will be in touch soon.';
      status.className = 'font-body text-body-md text-light-primary';
    } catch (error) {
      console.error('Web3Forms submission failed:', error);
      status.textContent = 'We couldn’t send your inquiry. Please try again or email marrinadoula@gmail.com.';
      status.className = 'font-body text-body-md text-light-on-surface-variant';
    } finally {
      submitButton.disabled = false;
      submitLabel.textContent = 'Send Inquiry';
    }
  });
}
