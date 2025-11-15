// API Configuration
const API_KEY = '01aa3391658f4769a32143949251511'; // API key from weatherapi.com
const API_URL = 'https://api.weatherapi.com/v1/forecast.json';

// Get elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCards = document.getElementById('weatherCards');

// Days of the week
const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Event Listeners
searchBtn.addEventListener('click', () => {
    const location = searchInput.value.trim();
    if (location) {
        getWeatherData(location);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const location = searchInput.value.trim();
        if (location) {
            getWeatherData(location);
        }
    }
});

// Get user's location on page load
window.addEventListener('load', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                getWeatherData(`${lat},${lon}`);
            },
            () => {
                // If user denies location, show default city
                getWeatherData('Cairo');
            }
        );
    } else {
        getWeatherData('Cairo');
    }
});

// Fetch weather data
async function getWeatherData(location) {
    showLoading();
    
    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}&q=${location}&days=3&aqi=no`);
        
        if (!response.ok) {
            throw new Error('Location not found');
        }
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError('Unable to fetch weather data. Please check the city name and try again.');
        console.error('Error:', error);
    }
}

// Show loading state
function showLoading() {
    weatherCards.innerHTML = `
        <div class="col-12">
            <div class="loading">
                <div class="spinner"></div>
                <p>Loading weather data...</p>
            </div>
        </div>
    `;
}

// Show error message
function showError(message) {
    weatherCards.innerHTML = `
        <div class="col-12 text-center">
            <div class="alert alert-danger" role="alert">
                <i class="fas fa-exclamation-circle me-2"></i>
                ${message}
            </div>
        </div>
    `;
}

// Display weather data
function displayWeather(data) {
    const location = data.location;
    const forecast = data.forecast.forecastday;
    
    let cardsHTML = '';
    
    forecast.forEach((day, index) => {
        const date = new Date(day.date);
        const dayName = daysOfWeek[date.getDay()];
        const dayNumber = date.getDate();
        const monthName = date.toLocaleString('en', { month: 'long' });
        
        if (index === 0) {
            // Today's weather (main card)
            cardsHTML += `
                <div class="col-lg-4 col-md-12">
                    <div class="weather-card main-card">
                        <div class="card-header">
                            <span class="day-name">${dayName}</span>
                            <span class="date">${dayNumber} ${monthName}</span>
                        </div>
                        <div class="location">${location.name}</div>
                        <div class="temperature">
                            <span class="temp-value">${Math.round(day.day.avgtemp_c)}</span>
                            <span class="temp-unit">°C</span>
                        </div>
                        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" class="weather-icon">
                        <div class="condition">${day.day.condition.text}</div>
                        <div class="weather-details">
                            <div class="detail-item">
                                <i class="fas fa-umbrella"></i>
                                <span>${day.day.daily_chance_of_rain}%</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-wind"></i>
                                <span>${Math.round(day.day.maxwind_kph)}km/h</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-compass"></i>
                                <span>East</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Next days forecast
            cardsHTML += `
                <div class="col-lg-4 col-md-6">
                    <div class="weather-card forecast-card">
                        <div class="card-header">
                            <span class="day-name">${dayName}</span>
                            <span class="date">${dayNumber} ${monthName}</span>
                        </div>
                        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" class="weather-icon">
                        <div class="temperature">
                            <span class="temp-value">${Math.round(day.day.avgtemp_c)}</span>
                            <span class="temp-unit">°C</span>
                        </div>
                        <div class="temp-range">
                            <span class="temp-high">${Math.round(day.day.maxtemp_c)}°</span>
                            <span class="temp-low">${Math.round(day.day.mintemp_c)}°</span>
                        </div>
                        <div class="condition">${day.day.condition.text}</div>
                    </div>
                </div>
            `;
        }
    });
    
    weatherCards.innerHTML = cardsHTML;
}

// Optional: Add smooth scroll effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});