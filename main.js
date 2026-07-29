const ICONS = {
  weld: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21l6-6M14 3l7 7-9 9-7-7 9-9z"/><path d="M14 3l2 2M7 14l2 2"/></svg>',
  design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l4-1 10-10-3-3L5 16l-1 4z"/><path d="M14 6l4 4"/></svg>',
  glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16M9 3v18"/></svg>',
  accessory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'
};

async function loadContent() {
  try {
    const res = await fetch('/content/site.json', { cache: 'no-store' });
    return await res.json();
  } catch (e) {
    console.error('تعذر تحميل محتوى الموقع', e);
    return null;
  }
}

function renderServices(services) {
  const grid = document.getElementById('servicesGrid');
  if (!grid || !services) return;
  grid.innerHTML = services.map(s => `
    <div class="plate">
      <div class="plate-icon">${ICONS[s.icon] || ICONS.weld}</div>
      <h3>${s.title}</h3>
      <p>${s.description}</p>
    </div>
  `).join('');
}

function renderGallery(gallery) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  if (!gallery || gallery.length === 0) {
    grid.innerHTML = `
      <div class="gallery-empty">
        <strong>معرض الأعمال قريبًا</strong>
        <span>يمكن إضافة صور أعمالكم من لوحة الإدارة في أي وقت.</span>
      </div>`;
    return;
  }
  grid.innerHTML = gallery.map(src => `
    <div class="gallery-item"><img src="${src}" alt="عمل من أعمال الشركة" loading="lazy"></div>
  `).join('');
}

function renderContact(data) {
  const list = document.getElementById('contactList');
  if (list) {
    list.innerHTML = `
      <li><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z"/></svg> ${data.phone_1} / ${data.phone_2}</li>
      <li><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z"/></svg> ${data.facebook}</li>
      <li><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.7 0 3 0 4.1.1 1.1 0 1.8.2 2.2.4.5.2 1 .5 1.4 1 .4.4.7.8 1 1.4.2.4.4 1.1.4 2.2.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1.1-.2 1.8-.4 2.2-.2.5-.5 1-1 1.4-.4.4-.8.7-1.4 1-.4.2-1.1.4-2.2.4-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1.1 0-1.8-.2-2.2-.4-.5-.2-1-.5-1.4-1-.4-.4-.7-.8-1-1.4-.2-.4-.4-1.1-.4-2.2C2 15 2 14.7 2 12s0-3 .1-4.1c0-1.1.2-1.8.4-2.2.2-.5.5-1 1-1.4.4-.4.8-.7 1.4-1 .4-.2 1.1-.4 2.2-.4C8.1 2.1 8.4 2 11.1 2H12zm0 1.8c-2.6 0-2.9 0-4 .1-.9 0-1.4.2-1.7.3-.4.2-.7.4-1 .7-.3.3-.5.6-.7 1-.1.3-.3.8-.3 1.7-.1 1.1-.1 1.4-.1 4s0 2.9.1 4c0 .9.2 1.4.3 1.7.2.4.4.7.7 1 .3.3.6.5 1 .7.3.1.8.3 1.7.3 1.1.1 1.4.1 4 .1s2.9 0 4-.1c.9 0 1.4-.2 1.7-.3.4-.2.7-.4 1-.7.3-.3.5-.6.7-1 .1-.3.3-.8.3-1.7.1-1.1.1-1.4.1-4s0-2.9-.1-4c0-.9-.2-1.4-.3-1.7-.2-.4-.4-.7-.7-1-.3-.3-.6-.5-1-.7-.3-.1-.8-.3-1.7-.3-1.1-.1-1.4-.1-4-.1z"/><circle cx="12" cy="12" r="3.2"/></svg> ${data.instagram}</li>
      <li><svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7.6 2 4 5.6 4 10c0 5.4 7 12 8 12s8-6.6 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z"/></svg> ${data.delivery_note}</li>
    `;
  }
  const mapLink = document.getElementById('mapLink');
  if (mapLink) mapLink.href = data.maps_link;

  const waBtn = document.getElementById('waHeaderBtn');
  if (waBtn) waBtn.href = `https://wa.me/213${data.phone_1.replace(/^0/, '')}`;
}

function renderHero(data) {
  const sub = document.getElementById('heroSub');
  if (sub) sub.textContent = data.hero_subtitle;
}

function setupNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

function setupForm() {
  const form = document.getElementById('orderForm');
  const status = document.getElementById('formStatus');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString()
      });
      status.hidden = false;
      status.textContent = 'تم إرسال طلبك بنجاح، سنتواصل معك قريبًا.';
      status.style.color = '#4CAF50';
      form.reset();
    } catch (err) {
      status.hidden = false;
      status.textContent = 'تعذر الإرسال، حاول مرة أخرى أو تواصل معنا عبر واتساب.';
      status.style.color = '#C31F2E';
    }
  });
}

(async function init() {
  document.getElementById('year').textContent = new Date().getFullYear();
  setupNav();
  setupForm();
  const data = await loadContent();
  if (data) {
    renderHero(data);
    renderServices(data.services);
    renderGallery(data.gallery);
    renderContact(data);
  }
})();
