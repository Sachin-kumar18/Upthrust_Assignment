# 🚀 Upthrust — AI Workflow Automation

A simple full-stack application where users can define and run a 2-step workflow powered by an AI agent and third-party APIs like **OpenWeather**, **GitHub Trending**, and **NewsAPI**.  
The app takes a user prompt, fetches external data, and generates a contextual AI response using **Groq LLM**.

---

## ⚙️ Backend Setup (Express.js)

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Create `.env` file
```env
PORT=3001

# Groq AI
API_KEY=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
AI_MODEL=llama-3.1-8b-instant

# Weather API
OPENWEATHER_API_KEY=d61e2cb47b7610ffb6187fd2bffc9edc
DEFAULT_LOCATION=Delhi

# News API
NEWS_API_KEY=708095e9f4e748deb8518bf232b48e48
NEWSAPI_COUNTRY=us

# GitHub Token (optional, for higher rate limits)
GITHUB_TOKEN=

# Cache
CACHE_TTL=60
```

### 3. Run the backend
```bash
npm start
```


---

## 🎨 Frontend Setup (React + Vite + Tailwind)

### 1. Install dependencies
```bash
cd frontend
npm install
```

### 2. Create `.env` file
```env
VITE_API_URL=http://localhost:3001
```

### 3. Run the frontend
```bash
npm run dev
```

Frontend will be available at:
```
http://localhost:5173
```

---

## 🌍 APIs Used
- **Groq AI (LLaMA 3.1)** → Generates contextual AI responses.
- **OpenWeather API** → Provides current weather summary.
- **GitHub API** → Fetches trending repositories.
- **NewsAPI** → Fetches top headlines.

---

## 🛠 Features
- ✅ Input a **prompt** and select a data source (**Weather / GitHub / News**)  
- ✅ Backend fetches external data and generates an **AI response**  
- ✅ Handles API errors gracefully with friendly AI messages  
- ✅ Simple, responsive UI with **React + Tailwind**  
- ✅ Built-in **rate limiting, caching, and error handling**  

---

## 📌 Example Workflow
1. User enters: *“Write a tweet about today’s weather in Delhi”*  
2. Backend fetches **weather data** from OpenWeather.  
3. AI generates a **short tweet-style response** incorporating the weather.  
4. Final result displayed in frontend.  


