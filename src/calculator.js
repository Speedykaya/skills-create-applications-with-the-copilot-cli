function assertNumber(value, name) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new TypeError(`${name} must be a valid number`);
  }
}

// Basic arithmetic operations
function add(a, b) {
  assertNumber(a, "a");
  assertNumber(b, "b");
  return a + b;
}

function subtract(a, b) {
  assertNumber(a, "a");
  assertNumber(b, "b");
  return a - b;
}

function multiply(a, b) {
  assertNumber(a, "a");
  assertNumber(b, "b");
  return a * b;
}

function divide(a, b) {
  assertNumber(a, "a");
  assertNumber(b, "b");
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}

// Extended operations
function modulo(a, b) {
  assertNumber(a, "a");
  assertNumber(b, "b");
  if (b === 0) {
    throw new RangeError("Cannot calculate modulo by zero");
  }
  return a % b;
}

function power(base, exponent) {
  assertNumber(base, "base");
  assertNumber(exponent, "exponent");
  return base ** exponent;
}

function squareRoot(n) {
  assertNumber(n, "n");
  if (n < 0) {
    throw new RangeError("Cannot calculate square root of a negative number");
  }
  return Math.sqrt(n);
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
};
