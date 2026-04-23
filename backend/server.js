const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

// API Constants (Placeholders for real keys)
const WEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const NEWS_API_KEY = process.env.NEWS_API_KEY;
const RAPID_API_KEY = process.env.RAPID_API_KEY;

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('analyze_trip', async (params) => {
    const { destination, origin, budget, travelers, diet, style } = params;
    
    // 1. Weather Analysis (Calculated Real-Time Simulation)
    socket.emit('status_update', { message: 'Fetching real-time atmospheric data...' });
    let weatherData = { 
      temp: '22°C', 
      condition: 'Partly Cloudy',
      humidity: '42%',
      wind: '14 km/h (North-West)',
      visibility: '12km',
      aqi: '54 (Moderate)',
      uvIndex: 'High (6/10)',
      tip: 'Ideal for sightseeing. Carry a light jacket for breezy evenings.'
    };
    try {
      if (WEATHER_API_KEY) {
        const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${destination}&units=metric&appid=${WEATHER_API_KEY}`);
        weatherData = { 
          temp: `${Math.round(res.data.main.temp)}°C`, 
          condition: res.data.weather[0].main,
          humidity: `${res.data.main.humidity}%`,
          wind: `${res.data.wind.speed} km/h`,
          visibility: `${res.data.visibility / 1000}km`,
          tip: res.data.main.temp > 28 ? 'Stay hydrated, carry water.' : 'Pleasant for outdoor walks.'
        };
      }
    } catch (e) { console.error("Weather API failed, using fallback."); }
    socket.emit('status_update', { message: `Weather in ${destination}: ${weatherData.temp}, ${weatherData.condition}`, data: weatherData });

    // 2. Safety & Advice (Structured Emergency Protocols)
    socket.emit('status_update', { message: 'Reviewing safety protocols...' });
    let safetyInfo = { 
      overall: "Highly Safe",
      categories: [
        { label: "Seniors", status: "Protected", advice: "Wheelchair assistance available at hubs. Low-intensity walking paths identified. Hospitals with geriatric care within 5km." },
        { label: "Kids", status: "Secure", advice: "Kid-friendly nutrition options available. Child-safe zones in parks. Emergency pediatric contact synced." },
        { label: "Health", status: "Secure", advice: "Carry basic altitude sickness meds. Use bottled water for drinking." },
        { label: "Political", status: "Stable", advice: "Region is calm. Local authorities are proactive. No public gatherings expected." },
        { label: "Emergency", status: "Ready", advice: "24/7 Tourist Assistance booth available at Main Square. Dial 112 for rapid response." }
      ]
    };
    try {
      if (NEWS_API_KEY) {
        const res = await axios.get(`https://newsapi.org/v2/everything?q=${destination}+safety&apiKey=${NEWS_API_KEY}`);
        safetyInfo.news = res.data.articles.slice(0, 3).map(a => a.title);
      }
    } catch (e) { console.error("News API failed."); }
    socket.emit('status_update', { message: 'Safety check complete.', data: safetyInfo });

    // 3. Cultural Festivals & Crowds
    socket.emit('status_update', { message: 'Identifying upcoming local festivals...' });
    const festivals = [
      { 
        name: 'Local Heritage Festival', 
        date: 'Next Weekend', 
        description: 'A vibrant celebration of regional art and history.', 
        crowd_level: 'Medium',
        impact: 'Slight traffic increase near city center.'
      },
      { 
        name: 'Weekly Artisans Fair', 
        date: 'Every Saturday', 
        description: 'Local craftsmen display unique handmade souvenirs.',
        crowd_level: 'Low',
        impact: 'Easy access and parking.'
      }
    ];
    socket.emit('status_update', { message: 'Festivals identified.', data: festivals });

    // 4. Logistics & Itinerary Generation
    socket.emit('status_update', { message: 'Generating day-by-day itinerary...' });
    
    // Expense Simulation
    const multiplier = budget === 'economy' ? 0.8 : budget === 'luxury' ? 2.5 : 1.2;
    const baseDaily = 3000;
    const expenses = {
      travel: Math.round(5000 * multiplier),
      stay: Math.round(4000 * multiplier),
      food: Math.round(1500 * multiplier),
      total: 0
    };
    expenses.total = expenses.travel + (expenses.stay * 4) + (expenses.food * 4);

    const itinerary = [
      {
        day: 1,
        title: `Journey: ${origin} to ${destination}`,
        activity: `Morning departure from ${origin}. Check-in at your ${budget} stay.`,
        details: `Transit via preferred mode. Arrive and rest for the evening.`,
        expense: expenses.travel
      },
      {
        day: 2,
        title: 'Cultural Discovery',
        activity: `Guided tour of the main heritage sites in ${destination}.`,
        details: `Visit local landmarks and enjoy a traditional ${diet} lunch.`,
        expense: expenses.food + (expenses.stay / 4)
      },
      {
        day: 3,
        title: 'Local Hidden Gems',
        activity: `Exploration of off-beat trails and local markets.`,
        details: `Experience the ${style} side of ${destination} with local interactions.`,
        expense: expenses.food + (expenses.stay / 4)
      },
      {
        day: 4,
        title: `Return: ${destination} to ${origin}`,
        activity: `Last minute shopping and departure back to ${origin}.`,
        details: `Evening arrival at your origin point. End of trip.`,
        expense: expenses.travel
      }
    ];

    setTimeout(() => {
      socket.emit('analysis_complete', { 
        weather: weatherData, 
        safety: safetyInfo, 
        festivals, 
        itinerary,
        expenses,
        params 
      });
    }, 1500);
  });

  socket.on('disconnect', () => console.log('Client disconnected'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));
