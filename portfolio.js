// Each project and internship is a <details class="row">, so it opens without JavaScript too.
// This keeps the address in step: opening a row adds its #id, a shared link opens the row, and Back closes it.
const rows = [...document.querySelectorAll('details.row')];
const rowFor = hash => document.getElementById(hash.slice(1))?.closest('details.row') || null;
let current = null; // the row the address points at
let followedLink = false;

function setAddress(method, hash) {
  try { history[method](null, '', hash || location.pathname + location.search); } catch { /* some embedded previews block this */ }
}
function readAddress() {
  const row = rowFor(location.hash);
  if (current && current !== row && !followedLink) current.open = false;
  followedLink = false;
  current = row;
  if (row) row.open = true;
}
addEventListener('popstate', readAddress);
addEventListener('hashchange', readAddress);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const row = rowFor(link.hash);
  if (row) row.open = true;
  followedLink = link.hash !== location.hash;
});
readAddress();

for (const row of rows) {
  const summary = row.querySelector('summary');
  row.addEventListener('toggle', () => {
    if (row.open && current !== row) {
      current = row;
      if (rowFor(location.hash) !== row) setAddress('pushState', '#' + row.id);
    } else if (!row.open && current === row) {
      current = null;
      setAddress('replaceState');
    }
  });
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'close';
  close.textContent = 'Close';
  close.setAttribute('aria-label', 'Close ' + summary.querySelector('h3').textContent);
  close.addEventListener('click', () => {
    row.open = false;
    summary.focus({ preventScroll: true });
    row.scrollIntoView({ block: 'start' });
  });
  row.querySelector('.more').append(close);
}

// Print everything, then put the rows back
let closedForPrint = [];
addEventListener('beforeprint', () => {
  closedForPrint = rows.filter(row => !row.open);
  current = null;
  for (const row of rows) row.open = true;
});
addEventListener('afterprint', () => { for (const row of closedForPrint) row.open = false; });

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
