const {
  fetchJSON,
  HttpError,
  debounce,
  memoize,
} = require("./async-tests-and-timer-mock");

describe("async fetchJSON", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("resolves with data", async () => {
    const spyOnFetch = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: "mock JSON data" }),
    });

    const url = "https://example.com";
    const data = await fetchJSON(url);

    expect(spyOnFetch).toHaveBeenCalledTimes(1);
    expect(spyOnFetch).toHaveBeenCalledWith(url);
    expect(data).toEqual({ data: "mock JSON data" });
  });

  test("rejects with HttpError", async () => {
    const spyOnFetch = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      status: 404,
    });

    const url = "https://example.com";

    await expect(fetchJSON(url)).rejects.toThrow(HttpError);
    await expect(fetchJSON(url)).rejects.toThrow("http error.");
  });
});

describe("jest.useFakeTimers()", () => {
  test("debounce", () => {
    jest.useFakeTimers();
    const mockFn = jest.fn();
    const debounceMockFn = debounce(mockFn, 5000);

    debounceMockFn();
    expect(mockFn).not.toHaveBeenCalled();
    for (let i = 0; i < 10; i++) {
      debounceMockFn();
    }
    expect(mockFn).not.toHaveBeenCalled();

    jest.runAllTimers();
    expect(mockFn).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
  });
});

describe("memoize", () => {
  const mockFn = jest.fn((x) => x ** 10);
  const memMockFn = memoize(mockFn);
  test("wrapped fn called only once for repeated input", () => {
    memMockFn(10);
    memMockFn(10);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  test("wrapped fn called twice for two diff inputs", () => {
    memMockFn(20);
    memMockFn(30);
    expect(mockFn).toHaveBeenCalledTimes(2);
  });
});

describe("jest.advanceTimersByTime()", () => {
  test("AbortController", () => {
    jest.useFakeTimers();
    const spyOnAbortController = jest.spyOn(AbortController.prototype, "abort");
    const controller = new AbortController();

    setTimeout(() => controller.abort(), 2000);
    expect(spyOnAbortController).toHaveBeenCalledTimes(0);

    jest.advanceTimersByTime(2000);
    expect(spyOnAbortController).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });
});
