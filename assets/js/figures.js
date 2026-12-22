// The figure links still open their original PNGs without JavaScript.
const viewer = document.querySelector('#figures');
if (viewer && viewer.showModal) {
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const choices = viewer.querySelectorAll('[data-index]');
  let current;

  function showFigure(index) {
    const overview = current.querySelector('img');
    image.src = index === 0 ? overview.src : current.dataset.method;
    caption.textContent = index === 0 ? overview.alt : current.dataset.caption;
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  document.querySelectorAll('.figure').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      current = link;
      showFigure(0);
      viewer.showModal();
    });
  });
  choices.forEach(button => button.addEventListener('click', () => showFigure(Number(button.dataset.index))));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
