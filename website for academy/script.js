const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
nav?.addEventListener('click', event => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.08});
  document.querySelectorAll('.section').forEach(section => {
    section.classList.add('reveal-ready');
    observer.observe(section);
  });
}
const courses = JSON.parse(document.querySelector('#course-data').textContent);
const dialog = document.querySelector('#course-dialog');
document.querySelectorAll('[data-course]').forEach(button => {
  button.addEventListener('click', () => {
    const course = courses[Number(button.dataset.course)];
    dialog.querySelector('h2').textContent = course.title;
    dialog.querySelector('p').textContent = course.description;
    dialog.querySelector('.meta').textContent = `${course.duration} · ${course.eligibility}`;
    dialog.querySelector('a').href = `contact.html?course=${encodeURIComponent(course.title)}#enquiry`;
    dialog.showModal();
  });
});
dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
const form = document.querySelector('#enquiry-form');
if (form) {
  const selected = new URLSearchParams(location.search).get('course');
  const select = form.elements.course;
  if (selected && [...select.options].some(option => option.value === selected)) select.value = selected;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = form.querySelector('.form-status');
    const number = form.dataset.whatsapp;
    if (!/^\d{8,15}$/.test(number || '')) {
      status.textContent = 'WhatsApp enquiries are being configured. Please contact the academy by email for now.';
      return;
    }
    const fields = Object.fromEntries(new FormData(form));
    const message = [
      'BEST ACADEMY admission enquiry',
      'Name: ' + fields.name,
      'Email: ' + fields.email,
      'Phone: ' + (fields.phone || 'Not provided'),
      'Course: ' + fields.course,
      'Message: ' + fields.message
    ].join('\n');
    status.textContent = 'Send the prepared message in WhatsApp to complete your enquiry.';
    window.location.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  });
}
