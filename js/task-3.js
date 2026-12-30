const inputEl = document.querySelector('#name-input');
const outputEl = document.querySelector('#name-output');
const outputWrapper = document.querySelector('h1');
inputEl.addEventListener('input', e => {
  let value = e.target.value.trim();
  outputEl.textContent = value.length === 0 ? 'Anonymous' : value;
});
inputEl.classList.add('name-input');
outputWrapper.classList.add('name-output');
