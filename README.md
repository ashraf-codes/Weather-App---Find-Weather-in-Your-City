# 🌦️ Weather App – Find Weather in Your City

A modern and responsive weather forecast web application that allows users to check live weather conditions and a 3-day forecast for any city worldwide. The app also auto-detects the user's location and displays local weather using WeatherAPI.com.

---

## 🚀 Features

- 🔍 Search for any city and get detailed weather data  
- 📍 Auto-detects user location on first load  
- 🌤️ 3-day weather forecast (Today + 2 upcoming days)  
- 🎨 Modern glassmorphism UI with clean design  
- 📱 Fully responsive layout for all devices  
- ⚡ Loading spinner while fetching data  
- ❌ Error message for invalid or unknown cities  
- 🌡️ Weather details include:
  - Temperature  
  - Weather condition  
  - Rain chance  
  - Wind speed  
  - Weather icons  

---

## 🛠️ Technologies Used

- HTML5  
- CSS3 (Glassmorphism + Responsive Design)  
- Bootstrap 5  
- JavaScript (ES6+)  
- Font Awesome Icons  
- WeatherAPI.com (Forecast API)

---

## 🔑 API Key Setup

This project uses **WeatherAPI.com**.

1. Go to: https://www.weatherapi.com/  
2. Create a free account  
3. Copy your API key  
4. Replace the key inside `java.js`:

```js
const API_KEY = 'YOUR_API_KEY_HERE';
---

## 📁 Project Structure

weather-app/
│
├── index.html
│
├── css/
│   ├── style.css
│   ├── media.css
│   ├── bootstrap.min.css
│   └── all.min.css
│
├── js/
│   ├── java.js
│   └── bootstrap.bundle.min.js
│
├── images/
│   ├── cloudy.png
│   ├── b-g.jpg
│   └── (other icons)
│
└── README.md


## 🎯 How It Works

1. **User Input**: Enter any city name in the search bar
2. **API Call**: Fetches weather data from WeatherAPI
3. **Dynamic Display**:
   - Background changes based on temperature/condition
   - Weather animations activate
   - 3-day forecast cards appear with smooth animations
4. **Real-time Updates**: Search updates as you type (after 3 characters)

## 🙏 Acknowledgments

- Weather data provided by [WeatherAPI.com](https://www.weatherapi.com/)
- Icons from [Font Awesome](https://fontawesome.com/)
- Animations from [Animate.css](https://animate.style/)
- Bootstrap framework

## 📞 Support

If you found this project helpful, please give it a ⭐!
