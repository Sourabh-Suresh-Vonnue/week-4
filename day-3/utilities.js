function chunk(arr, size) {
  if (!Array.isArray(arr)) {
    throw new Error("first argument should be an array");
  }
  if (typeof size !== "number") {
    throw new Error("second argument should be a number");
  }
  if (size === 0) return [];
  let res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
}

function zip(...arrays) {
  if (arrays.length === 0) {
    throw new Error("Argument(s) not found. Provide array(s) as argument(s)");
  }
  const minLength = Math.min(...arrays.map((array) => array.length));
  let res = Array.from({ length: minLength }, (_, index) => {
    return arrays.map((array) => array[index]);
  });
  return res.flat();
}

function groupBy(arr, keyFn) {
  if (typeof keyFn !== "function") {
    throw new Error("second argument should be a function");
  }
  return arr.reduce((acc, ele) => {
    const key = keyFn(ele);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(ele);
    return acc;
  }, {});
}

function pipe(...functions) {
  return (initialValue) =>
    functions.reduce((currentValue, fn) => {
      if (typeof fn !== "function") {
        throw new Error("arguments should be a functions");
      }
      return fn(currentValue);
    }, initialValue);
}

function compose(...functions) {
  return (initialValue) =>
    functions.reduceRight((currentValue, fn) => {
      if (typeof fn !== "function") {
        throw new Error("arguments should be a functions");
      }
      return fn(currentValue);
    }, initialValue);
}

function curry(fn) {
  if (!fn || typeof fn !== "function") {
    throw new Error("argument should be a function");
  }
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function (...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}

function partial(fn, ...presetArgs) {
  if (!fn || typeof fn !== "function") {
    throw new Error("first argument should be a function");
  }
  return function (...args) {
    return fn.apply(this, [...presetArgs, ...args]);
  };
}

module.exports = { chunk, zip, groupBy, pipe, compose, curry, partial };
