let apikey = "8d86be893d2f42a188d131751260905";
let city = "karachi" ;

fetch(`https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`)
.then(res => res.json())
.then(data =>{
  console.log(data.current.temp_c)
}) ;