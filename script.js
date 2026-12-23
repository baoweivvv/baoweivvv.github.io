const isChinese = document.documentElement.lang === 'zh-CN';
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

    publicationCount.textContent = isChinese
      ? `显示 ${visibleCount} 篇论文。`
      : `Showing ${visibleCount} publication${visibleCount === 1 ? '' : 's'}.`;
  });
});

document.querySelector('.current-year').textContent = new Date().getFullYear();
