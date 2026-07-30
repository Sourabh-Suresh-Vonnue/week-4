async function getCityDetails(url) {
  try {
    let response = await fetch(url);
    if (response.status != 200) {
      throw new Error("Server issue");
    }

    let jsonData = await response.json();
    if (!jsonData.results) {
      throw new Error("City details does not exists for given city name");
    }

    let result = jsonData.results[0];
    console.log(result);
    return result;
  } catch (err) {
    console.log(err.message);
    throw err;
  }
}

async function getWeather(url) {
  try {
    let response = await fetch(url);
    if (response.status != 200) {
      throw new Error("Server issue");
    }

    let jsonData = await response.json();
    if (!jsonData.current) {
      throw new Error("Invalid latitude and/or longitude");
    }

    let currentWeather = jsonData.current;
    console.log(currentWeather);
    return currentWeather;
  } catch (err) {
    console.log(err.message);
    throw err;
  }
}

module.exports = { getCityDetails, getWeather };
