const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function updateHeader(){ header.classList.toggle('scrolled', window.scrollY > 24); }
updateHeader();
window.addEventListener('scroll', updateHeader, {passive:true});

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

// Configure the recipient in this file before publishing if you want the form
// to open a pre-addressed email. No form data is sent to or stored by this site.
const CONTACT_EMAIL = 'teezroxcorporation@gmail.com';
const form = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Website enquiry from ${data.get('name')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Business: ${data.get('business') || 'Not provided'}`,
    `Email: ${data.get('email')}`,
    `Phone: ${data.get('phone') || 'Not provided'}`,
    `Service: ${data.get('service')}`,
    '',
    'Project details:',
    data.get('message')
  ].join('\n');
  if(!CONTACT_EMAIL){
    formNote.textContent = 'The enquiry is ready, but the recipient email has not been configured. Add your email address to CONTACT_EMAIL in script.js before publishing the contact form.';
    formNote.style.color = '#d2a7ff';
    return;
  }
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formNote.textContent = 'Your email app should open with the enquiry prepared. Review it and press Send there.';
  formNote.style.color = '#c5a4ed';
});

// A subtle pointer light on devices with a fine pointer.
const glow = document.querySelector('.cursor-glow');
if(window.matchMedia('(pointer:fine)').matches){
  window.addEventListener('pointermove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, {passive:true});
}
