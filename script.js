const apiKey = "e1071b9e18ef809385642a515aaa2190";

async function getWeather() {

    const cityName = cityInput.value.trim();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        city.innerHTML = data.name;
        temp.innerHTML = data.main.temp + " °C";
        humidity.innerHTML = data.main.humidity + " %";
        wind.innerHTML = data.wind.speed + " m/s";
        description.innerHTML = data.weather[0].description;
        icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    } catch (error) {

        alert(error.message);

    }
}