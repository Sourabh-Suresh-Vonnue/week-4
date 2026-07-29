const {
  chunk,
  zip,
  groupBy,
  pipe,
  compose,
  curry,
  partial,
} = require("./utilities");

describe("chunck", () => {
  let arr1 = [10, 20, 30, 40, 50, 60, 70, 80];
  describe("happy path", () => {
    test("size 3", () => {
      expect(chunk(arr1, 3)).toEqual([
        [10, 20, 30],
        [40, 50, 60],
        [70, 80],
      ]);
    });
  });

  describe("edge case", () => {
    test("size 0", () => {
      expect(chunk(arr1, 0)).toEqual([]);
    });
    test("size same as array size", () => {
      expect(chunk(arr1, arr1.length)).toEqual([
        [10, 20, 30, 40, 50, 60, 70, 80],
      ]);
    });
    test("size 0", () => {
      expect(chunk([], 0)).toBeTruthy();
    });
  });

  describe("error case", () => {
    test("first argument not an array", () => {
      expect(() => chunk(10, 3)).toThrow("first argument should be an array");
    });

    test("second argument not an number", () => {
      expect(() => chunk(arr1, "hi")).toThrow(
        "second argument should be a number",
      );
    });
  });
});

describe("zip", () => {
  let arr2 = [1, 2, 3];
  let arr3 = ["a", "b", "c"];
  let arr4 = ["x", "y", "z"];
  describe("happy path", () => {
    test("3 arguments", () => {
      expect(zip(arr2, arr3, arr4)).toEqual([
        1,
        "a",
        "x",
        2,
        "b",
        "y",
        3,
        "c",
        "z",
      ]);
    });

    test("contains ", () => {
      expect(zip(arr2, arr3)).toContain(1);
    });
  });

  describe("edge case", () => {
    test("1 argument", () => {
      expect(zip(arr2)).toEqual([1, 2, 3]);
    });
    test("empty array", () => {
      expect(zip([])).toHaveLength(0);
    });
  });

  describe("error case", () => {
    test("", () => {
      expect(() => zip()).toThrow(
        "Argument(s) not found. Provide array(s) as argument(s)",
      );
    });
  });
});

describe("groupBy", () => {
  let arr5 = [1, 2, 3, 4, 5, 6, 7];
  describe("happy path", () => {
    test("simple case", () => {
      expect(groupBy(arr5, (num) => (num % 2 == 0 ? "even" : "odd"))).toEqual({
        odd: [1, 3, 5, 7],
        even: [2, 4, 6],
      });
    });
  });

  describe("edge case", () => {
    test("empthy array", () => {
      expect(groupBy([], () => true)).toEqual({});
    });
  });

  describe("error case", () => {
    test("not a function", () => {
      expect(() => groupBy(arr5, 10)).toThrow(
        "second argument should be a function",
      );
    });
  });
});

describe("pipe", () => {
  function double(num) {
    return num * 2;
  }
  function addOne(num) {
    return num + 1;
  }
  describe("happy path", () => {
    test("simple case", () => {
      expect(pipe(double, addOne)(5)).toBe(11);
    });
  });

  describe("edge case", () => {
    test("no arguments", () => {
      expect(pipe()(5)).toBe(5);
    });

    test("initial value mismatch, return NaN, falsy value", () => {
      expect(pipe(double, addOne)("hi")).toBeFalsy();
    });
  });

  describe("error case", () => {
    test("not a function", () => {
      expect(() => pipe(123, 22)(5)).toThrow("arguments should be a functions");
    });
  });
});

describe("compose", () => {
  function double(num) {
    return num * 2;
  }
  function addOne(num) {
    return num + 1;
  }
  describe("happy path", () => {
    test("simple case", () => {
      expect(compose(double, addOne)(5)).toBe(12);
    });
  });

  describe("edge case", () => {
    test("no arguments", () => {
      expect(compose()(5)).toBe(5);
    });
  });

  describe("error case", () => {
    test("not a function", () => {
      expect(() => compose(123, 22)(5)).toThrow(
        "arguments should be a functions",
      );
    });
  });
});

describe("curry", () => {
  let fnToCurry = (a, b, c) => a + b + c;
  describe("happy path", () => {
    test("simple case", () => {
      let currySum = curry(fnToCurry);
      expect(currySum(1)(2)(3)).toBe(6);
    });
    test("simple case 2", () => {
      let currySum = curry(fnToCurry);
      let currySum10 = currySum(10);
      expect(currySum10(3, 4)).toBe(17);
    });
  });

  describe("edge case", () => {
    test("more arguments", () => {
      let currySum = curry(fnToCurry);
      expect(currySum(1)(2)(3, 4, 5)).toBe(6);
    });
  });

  describe("error case", () => {
    test("no arguments", () => {
      expect(() => curry()).toThrow("argument should be a function");
    });
  });
});

describe("partial", () => {
  let fnToPartial = (a, b, c) => a + b + c;
  describe("happy path", () => {
    test("simple case", () => {
      let partialSum10 = partial(fnToPartial, 10);
      expect(partialSum10(1, 2)).toBe(13);
    });

    test("simple case 2", () => {
      let partialSum10 = partial(fnToPartial, 10);
      expect(partialSum10(0.1, 0.2)).toBeCloseTo(10.3);
    });
  });

  describe("edge case", () => {
    test("more arguments", () => {
      let partialSum10 = partial(fnToPartial);
      expect(partialSum10(1, 2)).toBe(NaN);
    });
  });

  describe("error case", () => {
    test("no arguments", () => {
      expect(() => partial()).toThrow("first argument should be a function");
    });
  });
});
