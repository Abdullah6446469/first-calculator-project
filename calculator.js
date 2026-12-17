(function exposeCalculator(root, factory) {
  const Calculator = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = Calculator;
  } else {
    root.Calculator = Calculator;
  }
})(globalThis, function createCalculator() {
  class Calculator {
    constructor() {
      this.clear();
    }

    inputDigit(digit) {
      this.resetError();
      if (this.waitingForOperand) {
        this.displayValue = digit;
        this.waitingForOperand = false;
      } else if (this.displayValue === '0') {
        this.displayValue = digit;
      } else if (this.displayValue.replace(/\D/g, '').length < 15) {
        this.displayValue += digit;
      }
    }

    inputDecimal() {
      this.resetError();
      if (this.waitingForOperand) {
        this.displayValue = '0.';
        this.waitingForOperand = false;
      } else if (!this.displayValue.includes('.')) {
        this.displayValue += '.';
      }
    }

    chooseOperator(nextOperator) {
      this.resetError();
      if (this.operator && !this.waitingForOperand) {
        this.calculate();
      }
      this.storedValue = Number(this.displayValue);
      this.operator = nextOperator;
      this.waitingForOperand = true;
    }

    calculate() {
      if (this.operator === null || this.storedValue === null || this.waitingForOperand) return;
      const current = Number(this.displayValue);
      let result;
      switch (this.operator) {
        case '+': result = this.storedValue + current; break;
        case '-': result = this.storedValue - current; break;
        case '*': result = this.storedValue * current; break;
        case '/':
          if (current === 0) {
            this.displayValue = 'Error';
            this.storedValue = null;
            this.operator = null;
            this.waitingForOperand = true;
            return;
          }
          result = this.storedValue / current;
          break;
        default: return;
      }
      this.displayValue = this.formatResult(result);
      this.storedValue = null;
      this.operator = null;
      this.waitingForOperand = true;
    }

    toggleSign() {
      this.resetError();
      const value = Number(this.displayValue);
      if (value !== 0) this.displayValue = this.formatResult(-value);
    }

    percentage() {
      this.resetError();
      this.displayValue = this.formatResult(Number(this.displayValue) / 100);
    }

    clear() {
      this.displayValue = '0';
      this.storedValue = null;
      this.operator = null;
      this.waitingForOperand = false;
    }

    resetError() {
      if (this.displayValue === 'Error') this.clear();
    }

    formatResult(value) {
      return Number.isFinite(value) ? String(Number(value.toPrecision(12))) : 'Error';
    }
  }

  return Calculator;
});
