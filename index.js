const calculator = new Calculator();
const display = document.querySelector('.display');
const controls = document.querySelector('.buttons');

function render() {
  display.textContent = calculator.displayValue;
}

function activate(action, digit) {
  if (digit !== undefined) {
    calculator.inputDigit(digit);
  } else {
    const operations = {
      clear: () => calculator.clear(),
      sign: () => calculator.toggleSign(),
      percent: () => calculator.percentage(),
      decimal: () => calculator.inputDecimal(),
      add: () => calculator.chooseOperator('+'),
      subtract: () => calculator.chooseOperator('-'),
      multiply: () => calculator.chooseOperator('*'),
      divide: () => calculator.chooseOperator('/'),
      equals: () => calculator.calculate(),
    };
    operations[action]?.();
  }
  render();
}

controls.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  activate(button.dataset.action, button.dataset.digit);
});

document.addEventListener('keydown', (event) => {
  const keyActions = {
    Enter: 'equals',
    '=': 'equals',
    Escape: 'clear',
    Backspace: 'clear',
    '%': 'percent',
    '.': 'decimal',
    ',': 'decimal',
    '+': 'add',
    '-': 'subtract',
    '*': 'multiply',
    '/': 'divide',
  };

  if (/^\d$/.test(event.key)) {
    event.preventDefault();
    activate(undefined, event.key);
  } else if (keyActions[event.key]) {
    event.preventDefault();
    activate(keyActions[event.key]);
  }
});

render();
