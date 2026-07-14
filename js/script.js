document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

/* ---------- Menu category tabs ---------- */
const tabs = document.querySelectorAll('.menu-tab');
const items = document.querySelectorAll('.menu-item');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.cat;
    items.forEach(item => {
      item.style.display = item.dataset.cat === cat ? 'flex' : 'none';
    });
  });
});

/* ---------- Contact form ----------
   Static demo: no backend bundled with this site (this task's
   brief centers on a business landing site rather than an app).
   Wire this up to a real inbox in one of two ways:
     1. Formspree (2 min setup, free): set FORMSPREE_ENDPOINT below
     2. Point it at the Mini CRM backend from Task 2 — POST to
        {crmUrl}/api/leads with fields {name, email, phone, message}
        so every website inquiry lands in that lead dashboard.
------------------------------------------------------------ */
const FORMSPREE_ENDPOINT = ''; // e.g. 'https://formspree.io/f/xxxxxxx'

const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !message) {
    statusEl.textContent = 'Please fill in your name and message.';
    statusEl.style.color = '#C1592C';
    return;
  }

  if (FORMSPREE_ENDPOINT) {
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error();
      statusEl.textContent = "Thanks! We've received your message and will get back to you shortly.";
      statusEl.style.color = '';
      form.reset();
    } catch {
      statusEl.textContent = 'Something went wrong — please call or WhatsApp us instead.';
      statusEl.style.color = '#C1592C';
    }
  } else {
    const mailto = `mailto:hello@commongroundscafe.in?subject=${encodeURIComponent('Website inquiry from ' + name)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n\n${message}`)}`;
    window.location.href = mailto;
    statusEl.textContent = 'Opening your email app to send this message...';
    statusEl.style.color = '';
  }
});
