const API_KEY = "17947a52c00dcfd8cd16300e274a1400"; // your OpenWeatherMap API key

document.getElementById("checkBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("city").value;
  const output = document.getElementById("output");
  const loading = document.getElementById("loading");
  const extraImage = document.getElementById("extra-image");
  const extraImg = document.getElementById("extra-img");

  // Reset previous results and extra image
  output.classList.add("hidden");
  loading.classList.remove("hidden");
  if (extraImage && extraImg) {
    extraImage.classList.add("hidden");
    extraImg.src = "";
  }

  if (!city) {
    loading.classList.add("hidden");
    output.innerHTML = "Please enter a city.";
    output.classList.remove("hidden");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();
    loading.classList.add("hidden");

    if (data.cod !== 200) {
      output.innerHTML = `<strong>Error:</strong> ${data.message}`;
      output.classList.remove("hidden");
      console.log("Full API response:", data);
      return;
    }

    const temp = data.main.temp;
    const feels = data.main.feels_like;
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;

    // Update dynamic background
    updateBackground(desc);

    const outfit = getOutfit(temp, desc, wind);

    // Populate weather results
    output.innerHTML = `
      <h2>${city}</h2>
      <img class="weather-icon" src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icon">
      <p><strong>${desc}</strong></p>
      <p>🌡️ Temperature: ${temp}°C (Feels like ${feels}°C)</p>
      <p>💧 Humidity: ${humidity}%</p>
      <p>💨 Wind: ${wind} m/s</p>
      <hr>
      <p><strong>Recommended Outfit:</strong></p>
      <p>${outfit.text}</p>
      <img class="outfit-photo" src="${outfit.photo}" alt="Outfit Photo">
    `;
    output.classList.remove("hidden");

    // Show extra image
    if (extraImage && extraImg) {
      extraImg.src = "images/yourextraimage.jpg"; // replace with your image path
      extraImage.classList.remove("hidden");
    }

  } catch (error) {
    loading.classList.add("hidden");
    output.innerHTML = `Error fetching weather: ${error}`;
    output.classList.remove("hidden");
  }
}

function getOutfit(temp, desc, wind) {
  let outfit = { text: "", photo: "" };

  if (desc.includes("rain")) {
    outfit.text = "Raincoat, waterproof shoes, and an umbrella.";
    outfit.photo = "https://i.imgur.com/3sM9tqL.png";
    return outfit;
  }

  if (desc.includes("snow")) {
    outfit.text = "Heavy winter coat, gloves, boots, and scarf.";
    outfit.photo = "https://i.imgur.com/Fh7g3kt.png";
    return outfit;
  }

  if (wind > 10) {
    outfit.text = "It's windy! Wear a windbreaker or jacket.";
    outfit.photo = "https://i.imgur.com/kJY8LhL.png";
    return outfit;
  }

  if (temp < 5) {
    outfit.text = "Heavy coat, thermal wear, gloves, and warm boots.";
    outfit.photo = "https://i.imgur.com/Fh7g3kt.png";
  } else if (temp < 15) {
    outfit.text = "Sweater or jacket with long pants.";
    outfit.photo = "https://i.imgur.com/Up0F9tS.png";
  } else if (temp < 25) {
    outfit.text = "Casual light clothes, jeans or a t-shirt.";
    outfit.photo = "https://i.imgur.com/XZ8H1HJ.png";
  } else {
    outfit.text = "Very warm! Shorts, sunglasses, and breathable clothing.";
    outfit.photo = "https://i.imgur.com/9Z8e0V9.png";
  }

  return outfit;
}

function updateBackground(desc) {
  if (desc.includes("rain"))
    document.body.style.background = "url('https://i.imgur.com/3sM9tqL.jpg') no-repeat center/cover";
  else if (desc.includes("cloud"))
    document.body.style.background = "url('https://i.imgur.com/cCloud.jpg') no-repeat center/cover";
  else if (desc.includes("clear"))
    document.body.style.background = "url('https://i.imgur.com/cClear.jpg') no-repeat center/cover";
  else
    document.body.style.background = "linear-gradient(#b3e5fc, #ffffff)";
}
