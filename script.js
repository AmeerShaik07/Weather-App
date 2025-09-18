
function getWeather() {
    let city = document.getElementById("city")
    showWeather(city.value)


}

async function showWeather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'b364ec520bmsh9c5111b9b522d05p179484jsn0a120e8a5e34',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if(!response){
            throw new Error("wether not supported")
        }
        const result = await response.json();
        getdata(result)
    } catch (error) {
        console.error(error);
    }

}
function getdata(result){
    let item=document.getElementById("main")
    item.innerHTML=
    `<p>city: ${result.name}</p>
    <p>temparature: ${result.main.temp}</p>
    `
}