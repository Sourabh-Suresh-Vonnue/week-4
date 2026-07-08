function double(num) {
  return num * 2;
}

function addOne(num) {
  return num + 1;
}

// pipeline
console.log('pipeline');
function pipeline(...functions) {
  return (initialValue) => functions.reduce((currentValue, fn) => fn(currentValue), initialValue);
}

let doubleAddOnePipeline = pipeline(double, addOne);
console.log(doubleAddOnePipeline(5)); // 11
console.log(doubleAddOnePipeline(5) === 11); // true

console.log(doubleAddOnePipeline(10)); // 21
console.log(doubleAddOnePipeline(0)); // 1

// compose
console.log('\ncompose');
function compose(...functions) {
  return (initialValue) =>
    functions.reduceRight((currentValue, fn) => fn(currentValue), initialValue);
}

let doubleAddOneCompose = compose(double, addOne);
console.log(doubleAddOneCompose(5)); // 12
console.log(doubleAddOneCompose(10)); // 22
console.log(doubleAddOneCompose(0)); // 2

// curry
console.log('\ncurry');
function curry(fn) {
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

let currySum = curry((a, b, c) => a + b + c);
console.log(currySum(1)(2)(3)); // 6
console.log(currySum(1)(2)(3) === 6); // true
console.log(currySum(5)(7)(2)); // 14

let currySum10 = currySum(10);
console.log(currySum10(3)(4)); // 17

// partial
console.log('\npartial');
function partial(fn, ...presetArgs) {
  return function (...args) {
    return fn.apply(this, [...presetArgs, ...args]);
  };
}

let partialSum10 = partial((a, b, c) => a + b + c, 10);
console.log(partialSum10(1, 2)); // 13
console.log(partialSum10(5, 20)); // 35
let partialSum1020 = partial((a, b, c) => a + b + c, 10, 20);
console.log(partialSum1020(100)); // 130
