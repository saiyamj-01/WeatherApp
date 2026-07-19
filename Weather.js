let key = "";

let button = document.querySelector("#button");

button.addEventListener("click",() => {
    let input = document.querySelector("input");
    let city = input.value;
    if(city){
        getweather(city);
    }
})

async function getweather(city){
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;
    try{
        let weather = await axios.get(url);
        if(weather.data.cod === 200){
            displayweather(weather.data);
        }
        else{
            alert("City Not Found!!");
        }
    }
    catch(err){
        if(err.response && err.response.status === 404){
            alert(`Invalid City Name ${city}`)
        }
        else{
            alert("Unable To Fetch Data!!");
        }
    }
}
// getweather("delhi");

function displayweather(data){
    document.querySelector(".city").innerText = data.name;
    document.querySelector(".maxtemp").innerText = `${data.main.temp_max} °C`;
    document.querySelector(".mintemp").innerText = `${data.main.temp_min} °C`;
    document.querySelector(".humidity").innerText = `${data.main.humidity} %`;
    document.querySelector(".wind").innerText = `${data.wind.speed} Km/h`;

    let wicon = document.querySelector(".weathericon")
    let conditon = data.weather[0].main;
    if(conditon == "Clouds"){
        wicon.src = "assets/clouds.png";
    }
    else if(conditon == "Clear"){
        wicon.src = "assets/clear.png";
    }
    else if(conditon == "Drizzle"){
        wicon.src = "assets/drizzle.png";
    }
    else if(conditon == "Mist"){
        wicon.src = "assets/mist.png";
    }
    else if(conditon == "Rain"){
        wicon.src = "assets/rain.png";
    }
    else if(conditon == "Snow"){
        wicon.src = "assets/snow.png";
    }

    document.querySelector(".weather").style.display = "block";
}
