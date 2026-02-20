
const apiKey ="464487e2b7473d973cd64954e4da2ba6"





async function getWeather() {

  const button = document.querySelector(".uppButton");
  const input = document.querySelector(".inp");

  button.addEventListener("click", async function () {

    const city = input.value;
    console.log(city);

    try {

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      document.querySelector(".cityname").textContent =
        "City name: " + data.name;

      document.querySelector(".temp").textContent =
        "Temp: " + data.main.temp + "°C";

      document.querySelector(".humidity").textContent =
        "Weather: " + data.weather[0].description;

    } catch (error) {
      console.error("Error:", error.message);
    }

  });

}

getWeather();
