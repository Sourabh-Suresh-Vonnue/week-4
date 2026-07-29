const { EventEmitter, fetchJSON, HttpError } = require("./mock-functions");

describe("EventEmitter", () => {
  const eventEmitter = new EventEmitter();
  describe("mock listener", () => {
    test("on event", () => {
      const mockListenerFn = jest.fn();
      eventEmitter.on("mock fn", mockListenerFn);
      eventEmitter.emit("mock fn", { id: 101, name: "John" });
      expect(mockListenerFn).toHaveBeenCalledWith({ id: 101, name: "John" });

      eventEmitter.emit("mock fn", { id: 102, name: "George" });
      expect(mockListenerFn).toHaveBeenCalledWith({ id: 102, name: "George" });

      expect(mockListenerFn).toHaveBeenCalledTimes(2);
    });

    test("wildcard", () => {
      const mockListenerFn = jest.fn();
      eventEmitter.on("mock fn", mockListenerFn);
      const mockListenerFnWildcard = jest.fn();
      eventEmitter.on("*", mockListenerFnWildcard);
      eventEmitter.emit("mock fn", { id: 103 });
      expect(mockListenerFnWildcard).toHaveBeenCalledWith({ id: 103 });
    });

    test("once", () => {
      const mockListenerFnOnce = jest.fn();
      eventEmitter.once("mock fn once", mockListenerFnOnce);
      eventEmitter.emit("mock fn once", { id: 102 });
      eventEmitter.emit("mock fn once", { id: 103 });
      expect(mockListenerFnOnce).toHaveBeenCalledTimes(1);
    });

    test("off event", () => {
      const mockListenerFn = jest.fn();
      eventEmitter.on("mock fn", mockListenerFn);
      eventEmitter.off("mock fn", mockListenerFn);
      eventEmitter.emit("mock fn", { id: 103, name: "Rahul" });
      expect(mockListenerFn).toHaveBeenCalledTimes(0);
    });
  });
});

describe("fetchJSON", () => {
  describe("spyOn", () => {
    test("success path", async () => {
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

    test("HTTP error", async () => {
      jest.spyOn(global, "fetch").mockResolvedValue({
        ok: false,
      });

      const url = "https://example.com";

      expect(fetchJSON(url)).rejects.toThrow(HttpError);
      expect(fetchJSON(url)).rejects.toThrow("http error.");
    });

    test("network failure", async () => {
      const spyOnFetch = jest
        .spyOn(global, "fetch")
        .mockResolvedValue(
          Promise.reject(new Error("fetch failed, network error.")),
        );
      const url = "https://example.com";
      expect(fetchJSON(url)).rejects.toThrow("fetch failed, network error.");
    });
  });
});

describe("retry logic", () => {
  const retryFn = jest
    .fn(() => Promise.resolve("success"))
    .mockImplementationOnce(() => Promise.reject("failed"));

  test("first", () => {
    expect(retryFn).rejects.toEqual("failed");
  });

  test("second", () => {
    expect(retryFn).resolves.toEqual("success");
  });
});
