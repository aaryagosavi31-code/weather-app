//api keys

const apikey=config.weather_api;
const token=config.aqi_token;

//elements

const getWeatherButton=document.querySelector(".get-weather-button");
const tempValue=document.querySelector(".temp-value");
const tempDescription=document.querySelector(".temp-description");
const humidityValue=document.querySelector(".humidity");
const skyValue=document.querySelector(".sky");
const aqiValue=document.querySelector(".aqi");
const animationImg = document.querySelector("#weather-animation");
const cityNameDisplay = document.querySelector(".citynamer"); 
const currentdate=document.querySelector(".current-date");

//next 7 days weather 

const today=new Date();
currentdate.innerText = today.toLocaleDateString('en-US', { weekday: 'long' });
for( let i=1;i<=5;i++){
    const nextday = new Date();
    const day =document.querySelector(`.day${i}`);
    nextday.setDate(today.getDate() + i);
    day.innerText = nextday.toLocaleDateString('en-US', { weekday: 'long' });

}

//api weather , aqi and forecast


const getData = async () => {
    const cityName=document.querySelector(".city-input").value;
        cityNameDisplay.innerText = cityName;    
    const dynamicUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`;
    const waqiUrl = `https://api.waqi.info/feed/${cityName}/?token=${token}`;
    console.log("Fetching data for:", cityName);

    try {
        let response = await fetch(dynamicUrl);
        
        if (!response.ok) {
    
            tempValue.innerText = "City not found. Try again!";
            return;
        }

        let data = await response.json();
        tempValue.innerText = `${data.main.temp}°C`;
        tempDescription.innerText = data.weather[0].description;
        humidityValue.innerText = `Humidity: ${data.main.humidity}%`;
        skyValue.innerText = `Sky: ${data.weather[0].main}`;
        const iconCode = data.weather[0].icon;
        const iconMap = {
            "01d": "clear-day.svg",
            "01n": "clear-night.svg",
            "02d": "partly-cloudy-day.svg",
            "02n": "partly-cloudy-night.svg",
            "03d": "cloudy.svg",
            "03n": "cloudy.svg",
            "04d": "cloudy.svg",
            "04n": "cloudy.svg",
            "09d": "rain.svg",
            "10d": "rain.svg",
            "11d": "thunderstorms.svg",
            "13d": "snow.svg",
            "50d": "mist.svg"
        };

        animationImg.src = `icons/${iconMap[iconCode] || 'default.svg'}`;
animationImg.src = `https://basmilius.github.io/weather-icons/production/fill/all/${iconMap[iconCode] || 'clear-day.svg'}`;



    } catch (error) {
        console.error("Network error:", error);
    }
};




const getDataAqi = async () => {
    const cityName=document.querySelector(".city-input").value;
    const waqiUrl = `https://api.waqi.info/feed/${cityName}/?token=${token}`;
    try {
        let response = await fetch(waqiUrl);
        if (!response.ok) {
            aqiValue.innerText = "error";
            return;
        }
        let data = await response.json();
        aqiValue.innerText = `AQI: ${data.data.aqi}`;
    } catch (error) {
        console.error("Network error:", error);
    }
};

const getForecast = async (cityName) => {
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apikey}&units=metric`;
    
    try {
        const response = await fetch(forecastUrl);
        const data = await response.json();
        const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

        dailyData.forEach((day, index) => {
            const tempDisplay = document.querySelector(`.temp${index + 1}`);
            if (tempDisplay) {
                tempDisplay.innerText = `${Math.round(day.main.temp)}°C`;
            }
            const iconDisplay = document.querySelector(`.weatherimg${index + 1}`);
            if (iconDisplay) {
                iconDisplay.src = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;
            }
        });
    } catch (error) {
        console.error("Forecast Error:", error);
    }
};






// Event listener for the button

getWeatherButton.addEventListener("click", () => {
    const cityName = document.querySelector(".city-input").value; 
    if (cityName) {
        getData();
        getDataAqi();
        getForecast(cityName); 
    }
});
