const toggle = document.getElementById('mobileToggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    nav.classList.toggle('nav-open');
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('nav-open');
    }
  });
}

const dropdown = document.querySelector('.dropdown');
if (dropdown) {
  const dropdownLink = dropdown.querySelector('a');
  dropdownLink.addEventListener('click', (e) => {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      dropdown.classList.toggle('open');
    }
  });
}

const contactForm = document.getElementById('contactForm');
const confirmation = document.getElementById('formConfirmation');

if (contactForm) {
  if (window.emailjs) {
    emailjs.init('1UTJkjoUojZi_XgnG');
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'SENDING...';
    confirmation.classList.remove('show');
    confirmation.classList.remove('error');

    const templateParams = {
      name: contactForm.name.value,
      email: contactForm.email.value,
      message: contactForm.message.value,
      time: new Date().toLocaleString('en-ZA', { dateStyle: 'medium', timeStyle: 'short' })
    };

    emailjs.send('service_3gqp0eh', 'template_hkp2r4t', templateParams)
      .then(() => {
        confirmation.textContent = "THANK YOU FOR REACHING OUT – WE'LL RESPOND SOON!";
        confirmation.classList.add('show');
        contactForm.reset();
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        confirmation.textContent = "SOMETHING WENT WRONG – PLEASE TRY AGAIN OR EMAIL US DIRECTLY.";
        confirmation.classList.add('show');
        confirmation.classList.add('error');
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      });
  });
}