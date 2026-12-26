// Each .stepper figure has buttons that pick a step. The step number drives the drawing in styles.css,
// and the button's data-text becomes the caption. Without JavaScript the first caption stays readable.
for (const figure of document.querySelectorAll('.stepper')) {
  const caption = figure.querySelector('figcaption');
  const buttons = figure.querySelectorAll('button[data-text]');
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    figure.dataset.step = index;
    caption.textContent = button.dataset.text;
    buttons.forEach(other => other.setAttribute('aria-pressed', other === button));
  }));
  figure.querySelector('.controls')?.removeAttribute('hidden');
}
