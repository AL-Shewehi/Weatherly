let url;

function buildUrl(city, lang) {
  return `https://crimson-recipe-1241.alshwyhym97.workers.dev/?city=${city}&lang=${lang}`;
}

function loadWeatherData() {
  const savedLang = localStorage.getItem("language") || "en";
  const savedCity = localStorage.getItem("city") || "Cairo";

  updateTextsByLanguage(savedLang);
  url = buildUrl(savedCity, savedLang);
  fetchData();
}

loadWeatherData();

//  أزرار تغيير اللغة
document.getElementById("en").addEventListener("click", () => {
  const savedCity = localStorage.getItem("city") || "Cairo";
  localStorage.setItem("language", "en");
  url = buildUrl(savedCity, "en");
  updateTextsByLanguage("en");
  loadWeatherData();
});

document.getElementById("ar").addEventListener("click", () => {
  const savedCity = localStorage.getItem("city") || "Cairo";
  localStorage.setItem("language", "ar");
  url = buildUrl(savedCity, "ar");
  updateTextsByLanguage("ar");
  loadWeatherData();
});

//  البحث
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city === "") return alert("من فضلك اكتب اسم المدينة");

  const savedLang = localStorage.getItem("language") || "en";
  localStorage.setItem("city", city);
  url = buildUrl(city, savedLang);
  fetchData();
});

// عناصر العرض
const card = document.querySelector(".card");
const temp = document.getElementById("temp");
const description = document.getElementById("description");
const country = document.getElementById("country");
const humidity = document.getElementById("humidity");
const speed = document.getElementById("speed");
const icon = document.getElementById("icon");
const dateSpan = document.querySelector("#date .num");

function fetchData() {
  const loader = document.getElementById("loader");
  loader.style.display = "flex";

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      const savedLang = localStorage.getItem("language") || "en";
      if (!data.weather || !data.weather[0]) {
        country.innerHTML = "⚠️ المدينة غير موجودة أو خطأ في API";
        temp.innerHTML = "--";
        humidity.innerHTML = "--";
        speed.innerHTML = "--";
        icon.src = "";
        return;
      }

      icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

      if (data.weather[0].icon.includes("n")) {
        card.style.background = "linear-gradient(137deg, #9a54eeff, #3330A5)";
      } else {
        card.style.background = "linear-gradient(137deg, #9954ee85, #3430a5a6)";
      }

      temp.innerHTML = Math.round(data.main.temp) + "°C";
      description.innerHTML = data.weather[0].description;
      country.innerHTML = data.name;
      humidity.innerHTML = `${data.main.humidity}%`;
      speed.innerHTML = data.wind.speed;
      dateSpan.innerHTML = new Date(data.dt * 1000).toLocaleString(savedLang, {
        dateStyle: "full",
        timeStyle: "medium",
      });
    })
    .catch((err) => console.error("Fetch error:", err))
    .finally(() => {
      loader.style.display = "none";
    });
}

function updateTextsByLanguage(lang) {
  const updateText = document.getElementById("updateText");
  const humidityText = document.getElementById("humidityText");
  const windText = document.getElementById("windText");

  if (lang === "ar") {
    updateText.innerText = "آخر تحديث:";
    humidityText.innerText = "الرطوبة";
    windText.innerText = "سرعة الرياح";
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  } else {
    updateText.innerText = "Latest update:";
    humidityText.innerText = "Humidity";
    windText.innerText = "Wind Speed";
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }
}

setInterval(fetchData, 5 * 60 * 1000);
