const trace = document.querySelector('.trace');
const captions = [
  trace.querySelector('figcaption').textContent,
  'Worker A crashes before acknowledging the job. Its lease expires, so the scheduler can assign a retry.',
  'Worker B retries with the same execution key. The database recognizes the earlier write and skips the duplicate.'
];
const steps = trace.querySelectorAll('[aria-pressed]');
function showStep(index) {
  trace.dataset.step = index;
  trace.querySelector('figcaption').textContent = captions[index];
  steps.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  trace.querySelector('.advance').setAttribute('aria-label', index === 2 ? 'Restart walkthrough' : 'Next step');
}
steps.forEach((button, i) => button.addEventListener('click', () => showStep(i)));
trace.querySelector('.advance').addEventListener('click', () => showStep((Number(trace.dataset.step) + 1) % steps.length));
trace.querySelector('.controls').hidden = false;

const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('.project');
function filterProjects(topic) {
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', button.dataset.topic === topic);
  }
  for (const project of projects) {
    project.hidden = topic !== 'all' && !project.dataset.topics.split(' ').includes(topic);
  }
}
filters.addEventListener('click', event => {
  if (event.target.dataset.topic) filterProjects(event.target.dataset.topic);
});
filters.hidden = false;
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('.project[hidden]')) {
    filterProjects('all');
    target.scrollIntoView();
  }
});
