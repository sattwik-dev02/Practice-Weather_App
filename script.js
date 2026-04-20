const inp=document.querySelector(".inp");
const btn=document.querySelector(".search");
const img=document.querySelector(".weather");
const temp=document.querySelector(".temp");
const feels=document.querySelector(".feels");
const wind=document.querySelector(".wind");
const loc=document.querySelector(".location");
const displayCard=document.querySelector(".display-card");
const e=document.querySelector(".error");
const humidity=document.querySelector(".humidity");

let place="";

async function info(p) {
    try {
        const url=`https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${p}&aqi=no`;
        const weatherApi = await fetch(url);
        const result = await weatherApi.json();
        console.log(url);
        console.log(result);
        displayCard.style.visibility="visible";
        e.style.visibility="hidden";
        // dispalying location name and country name
        loc.innerHTML=result.location.name+", "+result.location.country;
        // dispalying temperature
        temp.innerHTML=result.current.temp_c+" °C";
        // dispalying feels like
        feels.innerHTML=result.current.feelslike_c+" °C";
        // dispalying humidity
        humidity.innerHTML=result.current.humidity+"%";
        // dispalying wind speed
        wind.innerHTML=result.current.wind_kph+" km/h";
        console.log(result.current.condition.text);
        if(result.current.is_day) {
            if(result.current.condition.text=="Sunny" || result.current.condition.text=="Clear"){
                img.src="./images/day.svg";
            } else if (result.current.condition.text=="Cloudy") {
                img.src="./images/cloudy.svg";
            } else if (result.current.condition.text=="Rain" || result.current.condition.text=="Light rain" || result.current.condition.text=="Light rain shower") {
                img.src="./images/rainy-5.svg";
            } else if (result.current.condition.text=="Thunder") {
                img.src="./images/thunder.svg";
            }
            else {
                img.src="./images/cloudy-day-2.svg";
            }
        } else {
            if(result.current.condition.text=="Clear") {
                img.src="./images/night.svg";
            } else if (result.current.condition.text=="Cloudy") {
                img.src="./images/cloudy.svg";
            } else if (result.current.condition.text=="Rain" || result.current.condition.text=="Light rain" || result.current.condition.text=="Light rain shower") {
                img.src="./images/rainy-5.svg";
            } else if (result.current.condition.text=="Thunder") {
                img.src="./images/thunder.svg";
            }
            else {
                img.src="./images/cloudy-night-2.svg";
            }
        }
    } catch(error) {
        console.log(error);
        displayCard.style.visibility="hidden";
        e.style.visibility="visible";
    }
}

btn.addEventListener('click', ()=>{
    place=inp.value;
    info(place);
    inp.value="";
});

inp.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        place=inp.value;
        info(place);
        inp.value="";
    }
})