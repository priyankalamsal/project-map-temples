const cityConfig = {
  chennai: {
    label: "Chennai",
    color: "#d97706",
    fillColor: "#ffedd5",
    center: [13.0827, 80.2707],
    radius: 22000,
  },
  mumbai: {
    label: "Mumbai",
    color: "#0f766e",
    fillColor: "#ccfbf1",
    center: [19.076, 72.8777],
    radius: 24000,
  },
};

const locations = [
  {
    name: "Kapaleeshwarar Temple",
    city: "chennai",
    type: "Temple",
    lat: 13.0337,
    lng: 80.2699,
    address: "North Mada Street, Mylapore, Chennai, Tamil Nadu 600004",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/9/99/Kapaleeswarar1.jpg",
      alt: "Kapaleeshwarar Temple tower in Mylapore, Chennai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Kapaleeshwarar_Temple",
    },
  },
  {
    name: "Parthasarathy Temple",
    city: "chennai",
    type: "Temple",
    lat: 13.05395,
    lng: 80.27675,
    address: "TP Koil Street, Triplicane, Chennai, Tamil Nadu 600005",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Tiruvallikeni1.jpg",
      alt: "Parthasarathy Temple entrance in Triplicane, Chennai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Parthasarathy_Temple%2C_Chennai",
    },
  },
  {
    name: "Vadapalani Andavar Temple",
    city: "chennai",
    type: "Temple",
    lat: 13.05278,
    lng: 80.21361,
    address: "Palani Andavar Koil Street, Vadapalani, Chennai, Tamil Nadu 600026",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/6/66/Vadapalani_murugan_temple_tank.jpg",
      alt: "Vadapalani Andavar Temple complex in Chennai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Vadapalani_Andavar_Temple",
    },
  },
  {
    name: "Ashtalakshmi Temple",
    city: "chennai",
    type: "Temple",
    lat: 12.9926,
    lng: 80.2704,
    address: "Besant Nagar, near Elliot's Beach, Chennai, Tamil Nadu 600090",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Ashtalakshmi_temple_2.jpg",
      alt: "Ashtalakshmi Temple near Besant Nagar in Chennai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Ashtalakshmi_Temple%2C_Chennai",
    },
  },
  {
    name: "Kalikambal Temple",
    city: "chennai",
    type: "Temple",
    lat: 13.09455,
    lng: 80.2891,
    address: "Thambu Chetty Street, Parry's Corner, Chennai, Tamil Nadu 600001",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Kaalikaambaal_Temple_Main_Entrance%2C_Chennai.jpg",
      alt: "Kalikambal Temple entrance in Chennai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Kalikambal_Temple",
    },
  },
  {
    name: "Gateway of India",
    city: "mumbai",
    type: "Tourist Attraction",
    lat: 18.922,
    lng: 72.8347,
    address: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Mumbai_03-2016_30_Gateway_of_India.jpg",
      alt: "Gateway of India monument in Mumbai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Gateway_of_India",
    },
  },
  {
    name: "Marine Drive",
    city: "mumbai",
    type: "Tourist Attraction",
    lat: 18.943,
    lng: 72.8238,
    address: "Netaji Subhash Chandra Bose Road, South Mumbai, Maharashtra",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/7/74/Mumbai_03-2016_27_skyline_at_Marine_Drive.jpg",
      alt: "Marine Drive skyline in Mumbai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Marine_Drive%2C_Mumbai",
    },
  },
  {
    name: "Chhatrapati Shivaji Maharaj Terminus",
    city: "mumbai",
    type: "Tourist Attraction",
    lat: 18.9401,
    lng: 72.8353,
    address: "Dr. Dadabhai Naoroji Road, Fort, Mumbai, Maharashtra 400001",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Chhatrapati_shivaji_terminus%2C_esterno_01.jpg",
      alt: "Chhatrapati Shivaji Maharaj Terminus facade in Mumbai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Chhatrapati_Shivaji_Terminus",
    },
  },
  {
    name: "Juhu Beach",
    city: "mumbai",
    type: "Tourist Attraction",
    lat: 19.0995,
    lng: 72.8263,
    address: "Juhu Tara Road, Juhu, Mumbai, Maharashtra 400049",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Juhu_beach_%28Arial%29.jpg",
      alt: "Aerial view of Juhu Beach in Mumbai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Juhu",
    },
  },
  {
    name: "Elephanta Caves Ferry Point",
    city: "mumbai",
    type: "Tourist Attraction",
    lat: 18.9226,
    lng: 72.834,
    address: "Gateway Jetty, Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Elephanta_Caves_Trimurti.jpg",
      alt: "Trimurti sculpture inside the Elephanta Caves near Mumbai",
      creditLabel: "Wikipedia",
      creditUrl: "https://en.wikipedia.org/wiki/Elephanta_Caves",
    },
  },
];

const sortedLocations = [...locations].sort((a, b) => a.name.localeCompare(b.name));
const initialLocation = sortedLocations[0] ?? locations[0];

const state = {
  activeLocationName: initialLocation?.name ?? "",
  spotlightToken: 0,
};

const templeList = document.getElementById("temple-list");
const spotlightName = document.getElementById("spotlight-name");
const spotlightSubtitle = document.getElementById("spotlight-subtitle");
const spotlightStatus = document.getElementById("spotlight-status");
const spotlightMetrics = document.getElementById("spotlight-metrics");
const weatherStage = document.getElementById("weather-stage");

const weatherCache = new Map();

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
  const entityMap = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return String(value).replace(/[&<>"']/g, (char) => entityMap[char]);
}

function formatCity(city) {
  return cityConfig[city]?.label ?? city;
}

function formatClock(isoValue) {
  if (!isoValue) return "N/A";

  const date = new Date(isoValue);
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function getLocationByName(name) {
  return locations.find((location) => location.name === name) ?? null;
}

function getFilteredLocations(filter = "all") {
  return filter === "all"
    ? locations
    : locations.filter((location) => location.city === filter);
}

function decodeWeatherCode(code) {
  if (code === 0) return { label: "Clear sky", type: "sunny" };
  if (code <= 2) return { label: "Partly cloudy", type: "partly-cloudy" };
  if (code === 3) return { label: "Overcast", type: "cloudy" };
  if (code <= 49) return { label: "Foggy or hazy", type: "foggy" };
  if (code <= 57) return { label: "Drizzle", type: "rainy" };
  if (code <= 67) return { label: "Rain", type: "rainy" };
  if (code <= 77) return { label: "Snow", type: "snowy" };
  if (code <= 82) return { label: "Rain showers", type: "rainy" };
  if (code <= 86) return { label: "Snow showers", type: "snowy" };
  if (code <= 99) return { label: "Thunderstorm", type: "stormy" };
  return { label: "Cloudy", type: "cloudy" };
}

async function fetchWeather(lat, lng) {
  const key = `${lat},${lng}`;
  if (weatherCache.has(key)) return weatherCache.get(key);

  const request = (async () => {
    try {
      const params = new URLSearchParams({
        latitude: lat,
        longitude: lng,
        current: [
          "temperature_2m",
          "apparent_temperature",
          "relative_humidity_2m",
          "is_day",
          "precipitation",
          "weather_code",
          "cloud_cover",
          "wind_speed_10m",
          "wind_direction_10m",
          "wind_gusts_10m",
        ].join(","),
        daily: [
          "temperature_2m_max",
          "temperature_2m_min",
          "sunrise",
          "sunset",
        ].join(","),
        forecast_days: "1",
        wind_speed_unit: "kmh",
        timezone: "auto",
      });

      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
      if (!response.ok) throw new Error(`Weather request failed with ${response.status}`);

      const data = await response.json();
      const current = data.current ?? {};
      const daily = data.daily ?? {};
      const decoded = decodeWeatherCode(current.weather_code);

      return {
        temp: Math.round(current.temperature_2m ?? 0),
        apparentTemp: Math.round(current.apparent_temperature ?? current.temperature_2m ?? 0),
        humidity: Math.round(current.relative_humidity_2m ?? 0),
        precipitation: Number(current.precipitation ?? 0),
        wind: Math.round(current.wind_speed_10m ?? 0),
        windDirection: Math.round(current.wind_direction_10m ?? 0),
        gust: Math.round(current.wind_gusts_10m ?? current.wind_speed_10m ?? 0),
        cloudCover: Math.round(current.cloud_cover ?? 0),
        isDay: current.is_day === 1,
        code: current.weather_code,
        label: decoded.label,
        type: decoded.type,
        high: Math.round(daily.temperature_2m_max?.[0] ?? current.temperature_2m ?? 0),
        low: Math.round(daily.temperature_2m_min?.[0] ?? current.temperature_2m ?? 0),
        sunrise: daily.sunrise?.[0] ?? "",
        sunset: daily.sunset?.[0] ?? "",
        time: current.time ?? "",
        timezone: data.timezone ?? "Asia/Kolkata",
      };
    } catch (error) {
      console.error("Weather fetch failed:", error);
      weatherCache.delete(key);
      return null;
    }
  })();

  weatherCache.set(key, request);
  return request;
}

function getScenePalette(weather) {
  const day = weather.isDay;

  switch (weather.type) {
    case "sunny":
      return day
        ? {
            top: "#6bc7ff",
            bottom: "#ffe29a",
            glow: "rgba(255, 251, 214, 0.72)",
            haze: "rgba(251, 191, 36, 0.24)",
            orb: "#fbbf24",
            ground: "rgba(30, 64, 175, 0.18)",
          }
        : {
            top: "#071530",
            bottom: "#112d52",
            glow: "rgba(59, 130, 246, 0.32)",
            haze: "rgba(148, 163, 184, 0.16)",
            orb: "#f8fafc",
            ground: "rgba(15, 23, 42, 0.42)",
          };
    case "partly-cloudy":
      return day
        ? {
            top: "#78c9ff",
            bottom: "#fef3c7",
            glow: "rgba(255, 255, 255, 0.66)",
            haze: "rgba(191, 219, 254, 0.28)",
            orb: "#fbbf24",
            ground: "rgba(30, 64, 175, 0.18)",
          }
        : {
            top: "#0b1736",
            bottom: "#1e3a5f",
            glow: "rgba(125, 211, 252, 0.22)",
            haze: "rgba(100, 116, 139, 0.18)",
            orb: "#e2e8f0",
            ground: "rgba(15, 23, 42, 0.44)",
          };
    case "cloudy":
      return day
        ? {
            top: "#94a3b8",
            bottom: "#dbe4ef",
            glow: "rgba(255, 255, 255, 0.36)",
            haze: "rgba(226, 232, 240, 0.2)",
            orb: "#e2e8f0",
            ground: "rgba(51, 65, 85, 0.18)",
          }
        : {
            top: "#111827",
            bottom: "#374151",
            glow: "rgba(148, 163, 184, 0.18)",
            haze: "rgba(100, 116, 139, 0.2)",
            orb: "#cbd5e1",
            ground: "rgba(15, 23, 42, 0.46)",
          };
    case "foggy":
      return day
        ? {
            top: "#cbd5e1",
            bottom: "#f8fafc",
            glow: "rgba(255, 255, 255, 0.38)",
            haze: "rgba(255, 255, 255, 0.26)",
            orb: "#f8fafc",
            ground: "rgba(71, 85, 105, 0.14)",
          }
        : {
            top: "#202a37",
            bottom: "#3a4657",
            glow: "rgba(226, 232, 240, 0.18)",
            haze: "rgba(203, 213, 225, 0.18)",
            orb: "#e2e8f0",
            ground: "rgba(15, 23, 42, 0.44)",
          };
    case "rainy":
      return day
        ? {
            top: "#4f8cc9",
            bottom: "#7dd3fc",
            glow: "rgba(191, 219, 254, 0.32)",
            haze: "rgba(59, 130, 246, 0.2)",
            orb: "#f8fafc",
            ground: "rgba(14, 116, 144, 0.2)",
          }
        : {
            top: "#13253f",
            bottom: "#1d4f7f",
            glow: "rgba(96, 165, 250, 0.18)",
            haze: "rgba(30, 64, 175, 0.18)",
            orb: "#dbeafe",
            ground: "rgba(8, 47, 73, 0.42)",
          };
    case "stormy":
      return day
        ? {
            top: "#313a5a",
            bottom: "#475569",
            glow: "rgba(129, 140, 248, 0.18)",
            haze: "rgba(71, 85, 105, 0.2)",
            orb: "#f8fafc",
            ground: "rgba(15, 23, 42, 0.38)",
          }
        : {
            top: "#111827",
            bottom: "#1f2937",
            glow: "rgba(99, 102, 241, 0.16)",
            haze: "rgba(55, 65, 81, 0.24)",
            orb: "#f8fafc",
            ground: "rgba(2, 6, 23, 0.5)",
          };
    case "snowy":
      return day
        ? {
            top: "#afdbff",
            bottom: "#eff6ff",
            glow: "rgba(255, 255, 255, 0.58)",
            haze: "rgba(219, 234, 254, 0.2)",
            orb: "#f8fafc",
            ground: "rgba(148, 163, 184, 0.18)",
          }
        : {
            top: "#0f172a",
            bottom: "#1e3a5f",
            glow: "rgba(191, 219, 254, 0.18)",
            haze: "rgba(125, 211, 252, 0.14)",
            orb: "#e2e8f0",
            ground: "rgba(30, 41, 59, 0.44)",
          };
    default:
      return {
        top: "#94a3b8",
        bottom: "#dbe4ef",
        glow: "rgba(255, 255, 255, 0.36)",
        haze: "rgba(226, 232, 240, 0.2)",
        orb: "#e2e8f0",
        ground: "rgba(51, 65, 85, 0.18)",
      };
  }
}

function getWindDrift(weather) {
  const directionRadians = ((weather.windDirection ?? 0) * Math.PI) / 180;
  const eastWestBias = Math.sin(directionRadians);
  return Math.round(eastWestBias * clamp((weather.wind ?? 0) * 1.25, 6, 24));
}

function buildStars(count) {
  return Array.from({ length: count }, () => {
    const left = Math.random() * 100;
    const top = Math.random() * 52;
    const size = 1 + Math.random() * 2.2;
    const delay = Math.random() * 3;

    return `
      <span
        class="star"
        style="--star-left:${left}%;--star-top:${top}%;--star-size:${size}px;--star-delay:${delay}s;"
      ></span>`;
  }).join("");
}

function buildClouds(weather, variant) {
  const compact = variant === "compact";
  const baseCount = weather.cloudCover >= 80 ? 5 : weather.cloudCover >= 45 ? 4 : 3;
  const count = compact ? Math.max(2, baseCount - 1) : baseCount;

  return Array.from({ length: count }, (_, index) => {
    const top = compact ? 16 + (index % 3) * 16 : 14 + (index % 3) * 14;
    const left = compact ? -12 + index * 28 : -10 + index * 22;
    const scale = compact ? 0.75 + Math.random() * 0.45 : 0.92 + Math.random() * 0.65;
    const opacity = clamp(0.42 + weather.cloudCover / 140 + Math.random() * 0.15, 0.4, 0.96);
    const duration = clamp(16 - (weather.wind ?? 0) / 7 + Math.random() * 4, 8, 19);
    const delay = Math.random() * -duration;

    return `
      <span
        class="cloud"
        style="--cloud-top:${top}%;--cloud-left:${left}%;--cloud-scale:${scale};--cloud-opacity:${opacity};--cloud-duration:${duration}s;--cloud-delay:${delay}s;"
      ></span>`;
  }).join("");
}

function buildRainDrops(weather, variant) {
  const compact = variant === "compact";
  const intensity = weather.type === "stormy" ? 1.45 : weather.precipitation > 1 ? 1.2 : 1;
  const count = compact ? Math.round(18 * intensity) : Math.round(42 * intensity);
  const windDrift = getWindDrift(weather);
  const driftSign = windDrift === 0 ? 1 : Math.sign(windDrift);

  return Array.from({ length: count }, () => {
    const left = Math.random() * 100;
    const delay = Math.random() * 1.25;
    const duration = 0.55 + Math.random() * 0.45;
    const size = compact ? 10 + Math.random() * 8 : 16 + Math.random() * 16;
    const opacity = 0.45 + Math.random() * 0.4;
    const drift = windDrift + driftSign * (4 + Math.random() * 10);
    const angle = drift < 0 ? -12 : 12;

    return `
      <span
        class="drop"
        style="--drop-left:${left}%;--drop-delay:${delay}s;--drop-duration:${duration}s;--drop-size:${size}px;--drop-drift:${drift}px;--drop-angle:${angle}deg;--drop-opacity:${opacity};"
      ></span>`;
  }).join("");
}

function buildSnowFlakes(weather, variant) {
  const compact = variant === "compact";
  const count = compact ? 18 : 30;
  const windDrift = clamp(getWindDrift(weather), -18, 18);

  return Array.from({ length: count }, () => {
    const left = Math.random() * 100;
    const delay = Math.random() * 2.8;
    const duration = compact ? 2.8 + Math.random() * 1.8 : 3.4 + Math.random() * 2.4;
    const size = compact ? 4 + Math.random() * 4 : 5 + Math.random() * 6;
    const drift = windDrift + (Math.random() * 12 - 6);

    return `
      <span
        class="flake"
        style="--flake-left:${left}%;--flake-delay:${delay}s;--flake-duration:${duration}s;--flake-size:${size}px;--flake-drift:${drift}px;"
      ></span>`;
  }).join("");
}

function buildFogBands() {
  return Array.from({ length: 4 }, (_, index) => {
    const top = 24 + index * 14;
    const delay = index * 0.7;
    const opacity = 0.22 + index * 0.12;
    const scale = 0.86 + index * 0.08;

    return `
      <span
        class="fog-band"
        style="--fog-top:${top}%;--fog-delay:${delay}s;--fog-opacity:${opacity};--fog-scale:${scale};"
      ></span>`;
  }).join("");
}

function buildLightning() {
  return `
    <span class="lightning-bolt"></span>
    <span class="lightning-bolt lightning-bolt--second"></span>
  `;
}

function renderWeatherScene(weather, variant = "spotlight") {
  const compact = variant === "compact";
  const palette = getScenePalette(weather);
  const cloudMarkup = buildClouds(weather, variant);
  const rainMarkup = weather.type === "rainy" || weather.type === "stormy"
    ? `<div class="wx-scene__rain">${buildRainDrops(weather, variant)}</div>`
    : "";
  const snowMarkup = weather.type === "snowy"
    ? `<div class="wx-scene__snow">${buildSnowFlakes(weather, variant)}</div>`
    : "";
  const fogMarkup = weather.type === "foggy"
    ? `<div class="wx-scene__fog">${buildFogBands()}</div>`
    : "";
  const lightningMarkup = weather.type === "stormy" ? buildLightning() : "";
  const starCount = compact ? 12 : 22;
  const starsMarkup = !weather.isDay && weather.cloudCover < 70 && weather.type !== "stormy"
    ? buildStars(starCount)
    : "";
  const orbMarkup = weather.type === "stormy"
    ? ""
    : weather.isDay
      ? '<span class="sun-orb"></span>'
      : '<span class="moon-orb"></span>';

  return `
    <div
      class="wx-scene wx-scene--${variant} wx-scene--${weather.type} ${weather.isDay ? "is-day" : "is-night"}"
      style="--sky-top:${palette.top};--sky-bottom:${palette.bottom};--sky-glow:${palette.glow};--sky-haze:${palette.haze};--orb-color:${palette.orb};--ground-color:${palette.ground};"
    >
      <div class="wx-scene__skyglow"></div>
      ${orbMarkup}
      ${starsMarkup}
      <div class="wx-scene__clouds">${cloudMarkup}</div>
      ${fogMarkup}
      ${rainMarkup}
      ${snowMarkup}
      ${lightningMarkup}
      <div class="wx-scene__horizon"></div>
    </div>`;
}

function renderMetricCard(label, value, detail) {
  return `
    <div class="spotlight-metric">
      <span class="spotlight-metric__label">${label}</span>
      <strong class="spotlight-metric__value">${value}</strong>
      <span class="spotlight-metric__detail">${detail}</span>
    </div>`;
}

function renderSpotlightLoading(location) {
  spotlightName.textContent = location.name;
  spotlightSubtitle.textContent = `${formatCity(location.city)} • ${location.type} • ${location.address}`;
  spotlightStatus.textContent = "Fetching current temperature, cloud cover, rain, and wind data.";
  spotlightMetrics.innerHTML = `
    <div class="spotlight-metric spotlight-metric--loading"></div>
    <div class="spotlight-metric spotlight-metric--loading"></div>
    <div class="spotlight-metric spotlight-metric--loading"></div>
    <div class="spotlight-metric spotlight-metric--loading"></div>`;
  weatherStage.innerHTML = `
    <div class="wx-loading wx-loading--large">
      <span class="wx-spinner"></span>
      Loading weather stage...
    </div>`;
}

function renderSpotlight(location, weather) {
  spotlightName.textContent = location.name;
  spotlightSubtitle.textContent = `${formatCity(location.city)} • ${location.type} • ${location.address}`;

  if (!weather) {
    spotlightStatus.textContent = "Live weather is unavailable right now. The map and location list still work.";
    spotlightMetrics.innerHTML = `
      ${renderMetricCard("Temperature", "Unavailable", "Check network and try again")}
      ${renderMetricCard("Sky", "Unavailable", "Live cloud and rain data missing")}
      ${renderMetricCard("Wind", "Unavailable", "Current wind speed not available")}
      ${renderMetricCard("Daylight", "Unavailable", "Sunrise and sunset not available")}`;
    weatherStage.innerHTML = `
      <div class="wx-loading wx-loading--large">
        <span class="wx-spinner"></span>
        Weather stage unavailable
      </div>`;
    return;
  }

  spotlightStatus.textContent = `Live update ${formatClock(weather.time)} • ${weather.label}`;
  spotlightMetrics.innerHTML = `
    ${renderMetricCard("Temperature", `${weather.temp}°C`, `Feels like ${weather.apparentTemp}°C`)}
    ${renderMetricCard("Sky", weather.label, `Cloud cover ${weather.cloudCover}%`)}
    ${renderMetricCard("Wind", `${weather.wind} km/h`, `Gusts up to ${weather.gust} km/h`)}
    ${renderMetricCard("Day Range", `${weather.high}° / ${weather.low}°`, `Sunrise ${formatClock(weather.sunrise)} • Sunset ${formatClock(weather.sunset)}`)}`;
  weatherStage.innerHTML = renderWeatherScene(weather, "spotlight");
}

function renderWeatherWidget(container, weather) {
  if (!weather) {
    container.innerHTML = `<p class="wx-error">Live weather could not be loaded.</p>`;
    return;
  }

  container.innerHTML = `
    ${renderWeatherScene(weather, "compact")}
    <div class="wx-data">
      <div class="wx-temp">${weather.temp}<span class="wx-unit">°C</span></div>
      <div class="wx-desc">${weather.label}</div>
      <div class="wx-meta">
        <span>Feels like ${weather.apparentTemp}°C</span>
        <span>Humidity ${weather.humidity}%</span>
        <span>Wind ${weather.wind} km/h</span>
        <span>Clouds ${weather.cloudCover}%</span>
      </div>
      <div class="wx-footnote">
        Day range ${weather.high}° / ${weather.low}° • Updated ${formatClock(weather.time)}
      </div>
    </div>`;
}

function queueMapRefresh() {
  window.requestAnimationFrame(() => map.invalidateSize({ pan: false }));
  window.setTimeout(() => map.invalidateSize({ pan: false }), 180);
}

function createTempleIcon(city) {
  return L.divIcon({
    className: "temple-marker-wrapper",
    html: `<span class="temple-marker temple-marker--${city}"></span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -18],
    tooltipAnchor: [0, -18],
  });
}

function createPopupContent(location) {
  const weatherId = slugify(location.name);
  const imageMarkup = location.image
    ? `<div class="temple-popup__media">
        <img
          class="temple-popup__image"
          src="${escapeHtml(location.image.src)}"
          alt="${escapeHtml(location.image.alt)}"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        />
      </div>`
    : "";
  const creditMarkup = location.image?.creditUrl
    ? `<p class="temple-popup__credit">
        <a href="${escapeHtml(location.image.creditUrl)}" target="_blank" rel="noreferrer">
          Photo: ${escapeHtml(location.image.creditLabel ?? "Source")}
        </a>
      </p>`
    : "";

  return `
    <div class="temple-popup" data-location-name="${escapeHtml(location.name)}">
      ${imageMarkup}
      <h3>${escapeHtml(location.name)}</h3>
      <span class="temple-popup__city temple-popup__city--${escapeHtml(location.city)}">
        ${escapeHtml(formatCity(location.city))}
      </span>
      <p><strong>Type:</strong> ${escapeHtml(location.type)}</p>
      <p><strong>Address:</strong> ${escapeHtml(location.address)}</p>
      <p><strong>Coordinates:</strong> ${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}</p>
      <div class="wx-widget" data-weather-id="${weatherId}">
        <div class="wx-loading">
          <span class="wx-spinner"></span>
          Loading live weather...
        </div>
      </div>
      ${creditMarkup}
    </div>`;
}

function syncActiveListState() {
  const buttons = templeList.querySelectorAll(".temple-list__button");
  buttons.forEach((button) => {
    const isActive = button.dataset.locationName === state.activeLocationName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

async function loadSpotlight(location) {
  state.activeLocationName = location.name;
  syncActiveListState();
  renderSpotlightLoading(location);

  const token = ++state.spotlightToken;
  const weather = await fetchWeather(location.lat, location.lng);
  if (token !== state.spotlightToken) return;

  renderSpotlight(location, weather);
}

function buildTempleList(visibleLocations) {
  templeList.innerHTML = "";

  if (!visibleLocations.length) {
    const empty = document.createElement("li");
    empty.className = "temple-list__empty";
    empty.textContent = "No locations match the current view.";
    templeList.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  visibleLocations.forEach((location) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    const media = document.createElement("div");
    const content = document.createElement("div");
    const titleRow = document.createElement("div");
    const title = document.createElement("span");
    const cityBadge = document.createElement("span");
    const address = document.createElement("p");
    const weatherBadge = document.createElement("div");

    button.type = "button";
    button.className = "temple-list__button";
    button.dataset.city = location.city;
    button.dataset.locationName = location.name;
    button.addEventListener("click", () => focusLocation(location.name));

    media.className = "temple-list__media";
    content.className = "temple-list__content";
    titleRow.className = "temple-list__title-row";
    title.className = "temple-list__title";
    cityBadge.className = "temple-list__city";
    cityBadge.dataset.city = location.city;
    address.className = "temple-list__address";
    weatherBadge.className = "temple-list__wx";
    weatherBadge.innerHTML = `<span class="wx-list-spinner"></span><span class="wx-list-label">Loading weather...</span>`;

    title.textContent = location.name;
    cityBadge.textContent = formatCity(location.city);
    address.textContent = `${location.type} • ${location.address}`;

    if (location.image?.src) {
      const image = document.createElement("img");
      image.className = "temple-list__image";
      image.src = location.image.src;
      image.alt = location.image.alt ?? `${location.name} preview`;
      image.loading = "lazy";
      image.decoding = "async";
      image.referrerPolicy = "no-referrer";
      media.appendChild(image);
    }

    titleRow.append(title, cityBadge);
    content.append(titleRow, address, weatherBadge);
    button.append(media, content);
    li.appendChild(button);
    fragment.appendChild(li);

    fetchWeather(location.lat, location.lng).then((weather) => {
      if (!weatherBadge.isConnected) return;

      if (!weather) {
        weatherBadge.innerHTML = `<span class="wx-list-label wx-list-na">Weather unavailable</span>`;
        return;
      }

      weatherBadge.innerHTML = `
        <span class="wx-list-icon wx-list-icon--${weather.type}"></span>
        <span class="wx-list-temp">${weather.temp}°C</span>
        <span class="wx-list-label">${weather.label}</span>`;
    });
  });

  templeList.appendChild(fragment);
  syncActiveListState();
}

function renderHighlights(filter) {
  highlightLayer.clearLayers();
  const cities = filter === "all" ? ["chennai", "mumbai"] : [filter];

  cities.forEach((city) => {
    const config = cityConfig[city];
    L.circle(config.center, {
      radius: config.radius,
      color: config.color,
      weight: 2,
      fillColor: config.fillColor,
      fillOpacity: 0.12,
      dashArray: "8 8",
    }).addTo(highlightLayer);
  });
}

function renderTempleView(filter) {
  const visibleLocations = getFilteredLocations(filter);
  const bounds = [];

  markerLayer.clearLayers();
  markerRegistry.clear();

  visibleLocations.forEach((location) => {
    const marker = L.marker([location.lat, location.lng], {
      icon: createTempleIcon(location.city),
      title: location.name,
    });

    marker
      .bindTooltip(location.name, {
        direction: "top",
        sticky: true,
        className: "temple-tooltip",
      })
      .bindPopup(createPopupContent(location));

    marker.addTo(markerLayer);
    markerRegistry.set(location.name, marker);
    bounds.push([location.lat, location.lng]);
  });

  renderHighlights(filter);
  buildTempleList([...visibleLocations].sort((a, b) => a.name.localeCompare(b.name)));

  if (bounds.length) {
    map.fitBounds(bounds, { padding: [60, 60] });
  }

  queueMapRefresh();
}

function focusLocation(name) {
  const marker = markerRegistry.get(name);
  const location = getLocationByName(name);

  if (location) loadSpotlight(location);
  if (!marker) return;

  const latLng = marker.getLatLng();
  map.flyTo(latLng, Math.max(map.getZoom(), 13), { duration: 0.8 });
  window.setTimeout(() => marker.openPopup(), 260);
}

const map = L.map("map", { zoomControl: true, minZoom: 4 });
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const highlightLayer = L.layerGroup().addTo(map);
const markerRegistry = new Map();

map.on("popupopen", async (event) => {
  const popupElement = event.popup.getElement();
  const popupContent = popupElement?.querySelector(".temple-popup");
  if (!popupContent) return;

  const locationName = popupContent.dataset.locationName;
  const location = getLocationByName(locationName);
  if (!location) return;

  state.activeLocationName = location.name;
  syncActiveListState();
  loadSpotlight(location);

  const widgetId = slugify(location.name);
  const widgetElement = popupContent.querySelector(`[data-weather-id="${widgetId}"]`);
  if (!widgetElement) return;

  const weather = await fetchWeather(location.lat, location.lng);
  if (!widgetElement.isConnected) return;

  renderWeatherWidget(widgetElement, weather);
  event.popup.update();
});

window.addEventListener("load", () => {
  queueMapRefresh();
  if (initialLocation) loadSpotlight(initialLocation);
});

window.addEventListener("resize", queueMapRefresh);

renderTempleView("all");
