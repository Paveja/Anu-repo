export function calculate(left, operator, right) {
  const a = Number(left);
  const b = Number(right);
  let value;
  if (operator === '+') value = a + b;
  else if (operator === '−') value = a - b;
  else if (operator === '×') value = a * b;
  else if (operator === '÷') value = a / b;
  else return a;
  return Number.isFinite(value) ? Number(value.toPrecision(12)) : 'Error';
}
