import "./style.css";

function appController() {
    let weatherData;
    let processedData = {
        location : "",
        currentTemp : "",
        feelsLikeTemp : "",
        currentCondition : ""
    };
    async function getWeather(location, unitGroup) {
        try {
            const weather = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&key=6N7Q73NDKGT3DER8JV65GPMRB&contentType=json`);
            weatherData = await weather.json();
        } catch(err) {
            console.log(err);
            alert("Please input a valid location in English!");
        }
    }

    function processData(unitGroup) {
        if(weatherData === undefined) {return};
        let address = weatherData.address;
        address = address.charAt(0).toUpperCase() + address.slice(1).toLowerCase();
        processedData.location = address;
        if(unitGroup === "us") {
            processedData.currentTemp = weatherData.currentConditions.temp + "°F";
            processedData.feelsLikeTemp = "Feels like " + weatherData.currentConditions.feelslike + "°F";
        }
        else {
            processedData.currentTemp = weatherData.currentConditions.temp + "°C";
            processedData.feelsLikeTemp = "Feels like " + weatherData.currentConditions.feelslike + "°C";
        }
        processedData.currentCondition = weatherData.currentConditions.conditions;
        weatherData = undefined;
    }

    const getProcessedData = () => processedData;

    return {getWeather, processData, getProcessedData};
}

function screenController() {
    const app = appController();
    const dialogButton = document.querySelector("#dialog_button");
    const dialog = document.querySelector("dialog");
    const form = document.querySelector("form");

    dialogButton.addEventListener("click", () => {dialog.showModal()});

    const locationInput = document.querySelector("#location");
    const unitsInput = document.querySelector("#units");
    let processedData;

    async function getAndProcessWeather() {
        let location = locationInput.value;
        let units = unitsInput.value;
        await app.getWeather(location, units);
        app.processData(units);
        processedData = app.getProcessedData();
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        await getAndProcessWeather();
        render();
        dialog.close();
    })

    const locationDiv = document.querySelector("#location_info");
    const tempDiv = document.querySelector("#temp_info");
    const conditionDiv = document.querySelector("#condition_info");
    const feelsLikeDiv = document.querySelector("#feels_like_info");

    function render() {
        locationDiv.textContent = "📍" + processedData.location;
        tempDiv.textContent = processedData.currentTemp;
        conditionDiv.textContent = processedData.currentCondition;
        feelsLikeDiv.textContent = processedData.feelsLikeTemp;
    }
}
screenController();