const API_KEY = "d03b0041b91fe2d3c1098e99542199cc";

async function getweather() {

    const city = document.getElementById("cityinput").value;
    const error = document.getElementById("error");
    const result = document.getElementById("result");

    error.textContent = "";
    result.style.display = "none";

    if (city === "") {
        error.textContent = "Please enter a city name!";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            error.textContent = "City not found!";
            return;
        }

        displayDOM(data);

    } catch (err) {
        error.textContent = "Something went wrong!";
    }
}

function displayDOM(data) {
    document.getElementById("cityname").textContent = data.name;
    document.getElementById("temp").textContent = data.main.temp;
    document.getElementById("desc").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("wind").textContent = data.wind.speed;

    document.getElementById("result").style.display = "block";
}
