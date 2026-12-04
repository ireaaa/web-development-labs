export function safeGet(object, path, fallback = undefined) {
  const result = path.split('.').reduce((accumulator, key) => accumulator?.[key], object);

  return result === undefined ? fallback : result;
}

export function safeGetWithoutOptional(object, path, fallback = undefined) {
  const result = path.split('.').reduce((accumulator, key) => {
    return accumulator === null || accumulator === undefined ? undefined : accumulator[key];
  }, object);

  return result === undefined ? fallback : result;
}
