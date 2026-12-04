export function preciseTypeOf(value) {
  return Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
}

export function analyzeType(value) {
  let numberConversion;

  try {
    const numeric = Number(value);
    numberConversion = Number.isNaN(numeric) ? 'NaN' : numeric;
  } catch {
    numberConversion = 'TypeError';
  }

  return {
    typeofResult: typeof value,
    preciseType: preciseTypeOf(value),
    isPrimitive: value === null || (typeof value !== 'object' && typeof value !== 'function'),
    isFalsy: !value,
    stringConversion: String(value),
    numberConversion,
    booleanConversion: Boolean(value),
  };
}
