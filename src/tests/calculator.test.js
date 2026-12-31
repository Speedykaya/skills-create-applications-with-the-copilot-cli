const test = require("node:test");
const assert = require("node:assert/strict");

const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
} = require("../calculator");

test("addition", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 3), 1);
  assert.equal(add(0.1, 0.2), 0.30000000000000004);
});

test("subtraction", () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(-2, -3), 1);
});

test("multiplication", () => {
  assert.equal(multiply(4, 3), 12);
  assert.equal(multiply(-4, 3), -12);
  assert.equal(multiply(0, 99), 0);
});

test("division", () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(-9, 3), -3);
  assert.equal(divide(5, 2), 2.5);
  assert.throws(() => divide(10, 0), /Cannot divide by zero/);
});

test("modulo", () => {
  assert.equal(modulo(10, 3), 1);
  assert.equal(modulo(-10, 3), -1);
  assert.throws(() => modulo(10, 0), /Cannot calculate modulo by zero/);
});

test("power", () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(9, 0), 1);
  assert.equal(power(2, -2), 0.25);
});

test("square root", () => {
  assert.equal(squareRoot(9), 3);
  assert.equal(squareRoot(0), 0);
  assert.throws(
    () => squareRoot(-1),
    /Cannot calculate square root of a negative number/,
  );
});

test("invalid numbers are rejected", () => {
  assert.throws(() => add("2", 3), TypeError);
  assert.throws(() => multiply(NaN, 3), TypeError);
});
