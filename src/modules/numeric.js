export function areFloatsEqual(a, b, epsilon = Number.EPSILON) {
  return Math.abs(a - b) <= epsilon;
}

export function roundTo(value, digits) {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function toMinorUnits(amount) {
  return Math.round(amount * 100);
}

export function fromMinorUnits(minor) {
  const hryvnias = Math.floor(minor / 100);
  const kopiykas = Math.abs(minor % 100);

  return `${hryvnias},${String(kopiykas).padStart(2, '0')} грн`;
}

export function isSafeInteger(value) {
  return Number.isSafeInteger(value);
}

export function safeSum(values) {
  const total = values.reduce((sum, value) => sum + toMinorUnits(value), 0);
  return total / 100;
}
