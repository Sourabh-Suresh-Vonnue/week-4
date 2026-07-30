/**
 * @jest-environment jsdom
 */

const { init } = require("./darkMode");
const { updateWeather } = require("./live-weather");
const { getCityDetails, getWeather } = require("./weatherAPI");

beforeEach(() => {
  document.body.innerHTML = "<div id='app'></div>";
});
afterEach(() => {
  jest.resetAllMocks();
  // Restores all mocks and replaced property (created by spyOn) with their original value.
});

describe("mock local storage", () => {
  test("dark mode reads preference", () => {
    document.getElementById("app").innerHTML =
      `<button id="dark-mode-btn" type="button">Dark Mode</button>`;
    const spyOnLocalStorage = jest.spyOn(Storage.prototype, "getItem");

    localStorage.setItem("theme", "light");
    init();
    expect(spyOnLocalStorage).toHaveBeenCalledWith("theme");
    let returnValue = spyOnLocalStorage.mock.results[0].value;
    expect(returnValue).toBe("light");

    localStorage.setItem("theme", "dark");
    init();
    expect(spyOnLocalStorage).toHaveBeenCalledWith("theme");
    let returnValue2 = spyOnLocalStorage.mock.results[1].value;
    expect(returnValue2).toBe("dark");
  });
});

jest.mock("./weatherAPI.js", () => ({
  getCityDetails: jest.fn(),
  getWeather: jest.fn(),
}));

describe("jest.mock()", () => {
  test("weatherAPI", async () => {
    const city = "Berlin";
    const latitude = "52.52";
    const longitude = "13";
    const urlCity = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const urlWeather = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
    await updateWeather({
      name: city,
      latitude: latitude,
      longitude: longitude,
    });
    await expect(getCityDetails).toHaveBeenCalledWith(urlCity);
    await expect(getWeather).toHaveBeenCalledWith(urlWeather);
  });
});
