(() => {
  const nav = document.getElementById('nav-pill');
  const toggle = document.getElementById('nav-toggle');
  const themeBtn = document.getElementById('theme-btn');
  const links = nav ? [...nav.querySelectorAll('a')] : [];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  toggle?.addEventListener('click', () => {
    nav?.classList.toggle('open');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => nav?.classList.remove('open'));
  });

  const setActive = () => {
    const y = window.scrollY + 120;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.offsetTop <= y) current = section;
    });
    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current.id}`);
    });
  };

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') document.documentElement.classList.add('light');

  themeBtn?.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const light = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', light ? 'light' : 'dark');
    themeBtn.innerHTML = light ? '<i class="bi bi-moon-stars-fill"></i>' : '<i class="bi bi-sun-fill"></i>';
  });

  if (document.documentElement.classList.contains('light') && themeBtn) {
    themeBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
  }

  const track = document.getElementById('cert-track');
  const prev = document.getElementById('cert-prev');
  const next = document.getElementById('cert-next');
  let index = 0;

  const updateSlider = () => {
    if (!track) return;
    const card = track.querySelector('.cert-card');
    if (!card) return;
    const step = card.getBoundingClientRect().width + 16;
    const maxIndex = Math.max(0, track.children.length - 1);
    index = Math.max(0, Math.min(index, maxIndex));
    track.style.transform = `translateX(${-index * step}px)`;
  };

  prev?.addEventListener('click', () => {
    index -= 1;
    updateSlider();
  });

  next?.addEventListener('click', () => {
    index += 1;
    updateSlider();
  });

  window.addEventListener('resize', updateSlider);

  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  const nextField = document.getElementById('contact-next');

  if (nextField && location.protocol !== 'file:') {
    nextField.value = `${location.origin}${location.pathname}#contact`;
  }

  form?.addEventListener('submit', (event) => {
    if (location.protocol === 'file:') {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const body = `Ism: ${name}\nEmail: ${email}\n\n${message}`;
      window.location.href = `mailto:rboxodir348@gmail.com?subject=${encodeURIComponent('Portfolio xabar')}&body=${encodeURIComponent(body)}`;
      if (note) note.textContent = 'Email dasturi ochildi.';
      return;
    }
    if (note) note.textContent = 'Yuborilmoqda...';
  });
})();
