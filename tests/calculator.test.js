const assert = require('node:assert/strict');
const test = require('node:test');
const Calculator = require('../calculator.js');

test('calculates decimal addition and chained operations left to right', () => {
  const calculator = new Calculator();
  calculator.inputDigit('2');
  calculator.inputDecimal();
  calculator.inputDigit('5');
  calculator.chooseOperator('+');
  calculator.inputDigit('0');
  calculator.inputDecimal();
  calculator.inputDigit('5');
  calculator.calculate();
  assert.equal(calculator.displayValue, '3');

  calculator.chooseOperator('+');
  calculator.inputDigit('2');
  calculator.chooseOperator('*');
  calculator.inputDigit('4');
  calculator.calculate();
  assert.equal(calculator.displayValue, '20');
});

test('supports sign and percent operations', () => {
  const calculator = new Calculator();
  calculator.inputDigit('5');
  calculator.inputDigit('0');
  calculator.percentage();
  calculator.toggleSign();
  assert.equal(calculator.displayValue, '-0.5');
});

test('handles division by zero and recovers on the next digit', () => {
  const calculator = new Calculator();
  calculator.inputDigit('8');
  calculator.chooseOperator('/');
  calculator.inputDigit('0');
  calculator.calculate();
  assert.equal(calculator.displayValue, 'Error');
  calculator.inputDigit('7');
  assert.equal(calculator.displayValue, '7');
});
