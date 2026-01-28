// index.js

const city = process.argv[2];

if (!city) {
  console.error("❌ Please provide a city name.");
  console.log('Usage: node index.js "London"');
  process.exit(1);
}

// Fetch coordinates for the city
async function getCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city
  )}&count=1`;

  const response = await fetch(geoUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch location data");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }

  return {
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
    name: data.results[0].name,
  };
}

// Fetch weather using coordinates
async function getWeather(latitude, longitude) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

  const response = await fetch(weatherUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data = await response.json();
  return data.current_weather;
}

// Main function
async function main() {
  try {
    const location = await getCoordinates(city);
    const weather = await getWeather(
      location.latitude,
      location.longitude
    );

    console.log(
      `🌤️ Weather in ${location.name}: ${weather.temperature}°C, Wind Speed ${weather.windspeed} km/h`
    );
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

main();
