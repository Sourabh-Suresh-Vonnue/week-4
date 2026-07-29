class EventEmitter {
  constructor() {
    this.events = {};
  }
  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }
  off(event, listener) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((l) => l != listener);
    }
  }
  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach((listener) => listener(...args));
    }
    if (this.events["*"]) {
      this.events["*"].forEach((listener) => listener(...args));
    }
  }
  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    this.on(event, wrapper);
  }
}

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

module.exports = { EventEmitter, fetchJSON, HttpError };
