const find = selector => document.querySelector(selector);
const form = find('form');
const preview = find('#preview');
const loader = find('.binary-loader');
const color = find('#color');
const size = find('#size');
const speed = find('#speed');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const swatches = document.querySelectorAll('[data-color]');
const fallback = find('textarea');
let timer;

function render() {
  const light = form.elements.theme.value === 'light';
  preview.classList.toggle('light', light);
  loader.style.setProperty('--binary-size', size.value + 'px');
  loader.style.setProperty('--binary-color', color.value);
  loader.style.setProperty('--binary-text', light ? '#16171a' : '#ffffff');
  loader.style.setProperty('--binary-duration', +(1.6 / speed.value).toFixed(3) + 's');
  find('output[for=color]').value = color.value.toUpperCase();
  find('output[for=size]').value = size.value + ' px';
  find('output[for=speed]').value = speed.value + '×';
  for (const button of swatches) {
    button.setAttribute('aria-pressed', button.dataset.color === color.value);
  }
  fallback.hidden = true;
  find('#copy span').textContent = 'Copy CSS';
}

for (const button of swatches) {
  button.style.backgroundColor = button.dataset.color;
  button.onclick = () => {
    color.value = button.dataset.color;
    render();
  };
}

function pause(paused) {
  preview.classList.toggle('paused', paused);
  loader.style.setProperty('--binary-state', paused ? 'paused' : 'running');
  find('.live span').textContent = paused ? 'Paused' : 'Live preview';
  find('#play span').textContent = paused ? 'Play' : 'Pause';
  find('#play path').setAttribute('d', paused ? 'M6 4v12l9-6z' : 'M7 5v10M13 5v10');
}

function expand(on) {
  preview.classList.toggle('expanded', on);
  find('#expand').setAttribute('aria-label', on ? 'Close preview' : 'Expand preview');
  find('#expand path').setAttribute('d', on ? 'M4 4l12 12M4 16 16 4' : 'M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5');
  for (const node of [form, find('header'), find('footer')]) node.inert = on;
}

find('#expand').onclick = () => expand(!preview.classList.contains('expanded'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') expand(false);
});
find('#play').onclick = () => pause(!preview.classList.contains('paused'));
motion.onchange = () => pause(motion.matches);
form.oninput = render;
form.onreset = () => setTimeout(() => {
  render();
  pause(motion.matches);
});

find('#copy').onclick = async () => {
  const sheet = find('link[href="loader.css"]').sheet;
  const rules = Array.from(sheet.cssRules, rule => rule.cssText).join('\n');
  const settings = Array.from(loader.style)
    .filter(name => name !== '--binary-state')
    .map(name => '  ' + name + ': ' + loader.style.getPropertyValue(name) + ';')
    .join('\n');
  const css = rules + '\n.binary-loader {\n' + settings + '\n}';
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(css);
    find('#copy span').textContent = 'Copied!';
    timer = setTimeout(() => find('#copy span').textContent = 'Copy CSS', 1800);
  } catch {
    fallback.value = css;
    fallback.hidden = false;
    fallback.select();
    find('#copy span').textContent = 'Select and copy below';
  }
};

render();
pause(motion.matches);
