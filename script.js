const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
const parallaxItems = document.querySelectorAll('[data-parallax-depth]');
const revealItems = document.querySelectorAll('.section, .project-card, .service-card, .contact-card');
const langButtons = document.querySelectorAll('.lang-btn');
const i18nElements = document.querySelectorAll('[data-i18n]');

const getTranslations = () => {
  const holder = document.getElementById('translations');
  if (!holder) return {};
  try {
    return JSON.parse(holder.textContent);
  } catch (error) {
    console.error('Failed to parse translations', error);
    return {};
  }
};

const translations = getTranslations();

const setTheme = (theme) => {
  const nextTheme = theme || 'dark';
  root.dataset.theme = nextTheme;
  localStorage.setItem('theme', nextTheme);
};

const applyLanguage = (lang) => {
  const dictionary = translations[lang] || translations.ru || {};
  i18nElements.forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.innerHTML = dictionary[key];
    }
  });
  langButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.lang === lang));
  root.dataset.lang = lang;
  localStorage.setItem('lang', lang);
};

const savedTheme = localStorage.getItem('theme');
setTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));

const savedLang = localStorage.getItem('lang') || 'ru';
applyLanguage(savedLang);

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(nextTheme);
});

langButtons.forEach((button) =>
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang);
  }),
);

navToggle?.addEventListener('click', () => {
  nav?.classList.toggle('open');
  document.body.classList.toggle('lock-scroll');
});

nav?.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    document.body.classList.remove('lock-scroll');
  }),
);

const handleParallax = (event) => {
  const { clientX, clientY } = event;
  const x = (clientX / window.innerWidth - 0.5) * 2;
  const y = (clientY / window.innerHeight - 0.5) * 2;

  parallaxItems.forEach((item) => {
    const depth = Number(item.dataset.parallaxDepth) || 10;
    const moveX = x * depth;
    const moveY = y * depth;
    item.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
  });
};

window.addEventListener('mousemove', handleParallax);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 },
);

revealItems.forEach((item) => {
  item.classList.add('reveal');
  observer.observe(item);
});

