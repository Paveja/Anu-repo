import { calculate } from './calculator.mjs';

const display = document.querySelector('#display');
const expression = document.querySelector('#expression');
let current = '0';
let stored = null;
let operator = null;
let awaitingOperand = false;
let justCalculated = false;
let hasError = false;

function render() {
  display.value = current;
  display.textContent = current;
  display.style.fontSize = current.length > 10 ? `clamp(24px, ${Math.max(36, 350 / current.length)}px, 43px)` : '';
  expression.textContent = stored !== null && operator ? `${stored} ${operator}` : '\u00a0';
}

function enterDigit(digit) {
  if (hasError || justCalculated) {
    current = digit;
    hasError = false;
    justCalculated = false;
  } else if (awaitingOperand) {
    current = digit;
    awaitingOperand = false;
  } else if (current === '0') {
    current = digit;
  } else if (current.replace('-', '').replace('.', '').length < 14) {
    current += digit;
  }
  render();
}

function chooseOperator(nextOperator) {
  if (hasError) return;
  if (operator && !awaitingOperand) {
    current = String(calculate(stored, operator, current));
    if (current === 'Error') {
      setError();
      return;
    }
  }
  stored = current;
  operator = nextOperator;
  awaitingOperand = true;
  justCalculated = false;
  render();
}

function setError() {
  current = 'Error';
  stored = null;
  operator = null;
  hasError = true;
  awaitingOperand = false;
  justCalculated = false;
  render();
}

function equals() {
  if (!operator || stored === null || hasError) return;
  const left = stored;
  const right = current;
  const usedOperator = operator;
  current = String(calculate(left, usedOperator, right));
  if (current === 'Error') {
    setError();
    return;
  }
  stored = null;
  operator = null;
  awaitingOperand = false;
  justCalculated = true;
  render();
  expression.textContent = `${left} ${usedOperator} ${right} =`;
}

function clear() {
  current = '0';
  stored = null;
  operator = null;
  awaitingOperand = false;
  justCalculated = false;
  hasError = false;
  render();
}

function handleAction(action) {
  if (action === 'clear') clear();
  if (action === 'sign' && !hasError && current !== '0') { current = String(-Number(current)); render(); }
  if (action === 'percent' && !hasError) { current = String(Number(current) / 100); render(); }
  if (action === 'decimal' && !hasError) {
    if (justCalculated || awaitingOperand) { current = '0.'; justCalculated = false; awaitingOperand = false; }
    else if (!current.includes('.')) current += '.';
    render();
  }
  if (action === 'equals') equals();
}

document.querySelector('.keypad').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.digit !== undefined) enterDigit(button.dataset.digit);
  else if (button.dataset.operator) chooseOperator(button.dataset.operator);
  else if (button.dataset.action) handleAction(button.dataset.action);
});

document.addEventListener('keydown', (event) => {
  if (/^[0-9]$/.test(event.key)) enterDigit(event.key);
  else if (event.key === '.') handleAction('decimal');
  else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); equals(); }
  else if (event.key === 'Escape' || event.key === 'Delete') clear();
  else if (event.key === 'Backspace' && !hasError) {
    if (!awaitingOperand && !justCalculated) current = current.length > 1 ? current.slice(0, -1) : '0';
    render();
  } else if (event.key === '+') chooseOperator('+');
  else if (event.key === '-') chooseOperator('−');
  else if (event.key === '*') chooseOperator('×');
  else if (event.key === '/') { event.preventDefault(); chooseOperator('÷'); }
  else if (event.key === '%') handleAction('percent');
});

render();
