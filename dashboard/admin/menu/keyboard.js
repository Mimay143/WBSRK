let activeInput = null;

const keys = [
  '1','2','3','4','5','6','7','8','9','0',
  'Q','W','E','R','T','Y','U','I','O','P',
  'A','S','D','F','G','H','J','K','L',
  'Z','X','C','V','B','N','M',
  'Space','Backspace'
];

function openKeyboard(inputId) {
  activeInput = document.getElementById(inputId);
  document.getElementById('keyboardModal').setAttribute('aria-hidden', 'false');
  renderKeyboard();
}

function closeKeyboard() {
  document.getElementById('keyboardModal').setAttribute('aria-hidden', 'true');
  activeInput = null;
}

function renderKeyboard() {
  const container = document.getElementById('keyboardKeys');
  container.innerHTML = '';
  keys.forEach(k => {
    const btn = document.createElement('div');
    btn.textContent = k;
    btn.className = 'keyboard-key';
    if(k === 'Space') btn.classList.add('wide');
    btn.addEventListener('click', () => {
      if(!activeInput) return;
      if(k === 'Backspace') activeInput.value = activeInput.value.slice(0,-1);
      else if(k === 'Space') activeInput.value += ' ';
      else activeInput.value += k;
    });
    container.appendChild(btn);
  });
}

document.getElementById('closeKeyboard').addEventListener('click', closeKeyboard);
document.getElementById('keyboardModal').addEventListener('click', e => {
  if(e.target === document.getElementById('keyboardModal')) closeKeyboard();
});

keys.forEach(k => {
  const btn = document.createElement('div');
  btn.textContent = k;
  btn.className = 'keyboard-key';
  if(k === 'Space') btn.classList.add('extra-wide');
  if(k === 'Backspace' || k === 'Enter') btn.classList.add('wide');

  btn.addEventListener('click', () => {
    if(!activeInput) return;
    if(k === 'Backspace') activeInput.value = activeInput.value.slice(0,-1);
    else if(k === 'Space') activeInput.value += ' ';
    else if(k === 'Enter') {
      closeKeyboard();
      render();
    } else activeInput.value += k;

    render();
  });

  container.appendChild(btn);
});
