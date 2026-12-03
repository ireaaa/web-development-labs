function hasLocalStorage() {
  try {
    const key = '__probe__';
    localStorage.setItem(key, '1');
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function getEnvironmentInfo() {
  return {
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
  };
}

export function formatInfo(info) {
  return Object.entries(info).map(([key, value]) => `${key}: ${value}`);
}

export function getFeatureSupport() {
  return {
    localStorage: hasLocalStorage(),
    fetch: typeof fetch === 'function',
    intersectionObserver: 'IntersectionObserver' in window,
    structuredClone: typeof structuredClone === 'function',
    intl: typeof Intl === 'object',
  };
}
