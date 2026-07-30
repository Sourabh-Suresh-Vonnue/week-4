class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}

async function fetchJSON(url, options) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new HttpError("http error.");
  }
  return await response.json();
}

function debounce(fn, debounceDelay) {
  let debounceTimer;
  return function (...args) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      fn.apply(this, args);
    }, debounceDelay);
  };
}

function memoize(fn) {
  const cache = new Map();

  return function (args) {
    if (cache.has(args)) {
      return cache.get(args);
    }
    const ans = fn(args);
    cache.set(args, ans);
    return ans;
  };
}

module.exports = { fetchJSON, HttpError, debounce, memoize };
