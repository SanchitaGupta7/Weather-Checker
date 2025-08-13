let url="https://api.weatherstack.com/current?access_key=YOUR_ACCESS_KEY&query=India";
async function fetchApi(){
    try {
        let response = await fetch(url);
        let data=await response.json();
        let icon=document.querySelector("#icon");
        let icon_url=""+data.current.weather_icons;
        icon.style.backgroundImage=`url(${icon_url})`;
        document.querySelector("h6").innerText=data.request.query;
        document.querySelector("#temp").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Temperature: "+data.current.temperature+"&deg;C";
        document.querySelector("#des").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Description: "+data.current.weather_descriptions;
        document.querySelector("#ws").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Wind Speed: "+data.current.wind_speed;
        document.querySelector("#wd").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Wind Direction:  "+data.current.wind_dir;
        document.querySelector("#sr").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sunrise:  "+data.current.astro.sunrise;
        document.querySelector("#ss").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sunset:  "+data.current.astro.sunset;
        document.querySelector("#mr").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Moonrise:  "+data.current.astro.moonrise;
        document.querySelector("#ms").innerHTML=" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Moonset:  "+data.current.astro.moonset;
    } catch (error) {
        console.error(error);
    }
}
fetchApi();
let btn=document.querySelector("button");
btn.addEventListener("click",()=>{
    url="https://api.weatherstack.com/current?access_key=YOUR_ACCESS_KEY&query="+document.querySelector("input").value;
    fetchApi();
});