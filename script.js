const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
  root.dataset.theme = savedTheme;
}

function updateThemeLabel() {
  const isDark = root.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  themeToggle.title = isDark ? 'Light theme' : 'Dark theme';
}

updateThemeLabel();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
  updateThemeLabel();
});

const filterButtons = document.querySelectorAll('.filter-button');
const publications = document.querySelectorAll('.publication');
const publicationCount = document.querySelector('.publication-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    publications.forEach((publication) => {
      const visible = filter === 'all' || publication.dataset.type === filter;
      publication.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    publicationCount.textContent = `${visibleCount} publication${visibleCount === 1 ? '' : 's'}`;
  });
});

document.querySelector('.current-year').textContent = new Date().getFullYear();
