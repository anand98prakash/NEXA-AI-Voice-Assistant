# 🤖 EVA - AI Voice Virtual Assistant

## About the Project




EVA is an AI voice virtual assistant that enables users to communicate using voice commands. It uses the Web Speech API to convert speech into text, sends the text to the Google Gemini API to generate an intelligent response, and then uses Text-to-Speech to read the response aloud. The project is built with React and Vite, providing a fast and interactive user experience.









EVA is an AI-powered voice virtual assistant built using **React.js**, **Vite**, **Google Gemini API**, and the **Web Speech API**.

The assistant allows users to interact using their voice. It listens to what the user says, converts the speech into text, sends the text to Google's Gemini AI, receives a response, and then speaks the answer back to the user.

This project was created to learn how AI, speech recognition, and modern web technologies can work together to build an intelligent virtual assistant.

---

## Features

- 🎤 Voice Recognition (Speech to Text)
- 🤖 AI-generated responses using Google Gemini
- 🔊 Text-to-Speech (AI speaks the response)
- 💬 Natural conversation with the AI
- ⚡ Fast and responsive user interface
- 📱 Works in modern web browsers

---

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Google Gemini API
- Web Speech API

---

## How It Works

1. Click the microphone button.
2. Speak your question.
3. EVA converts your voice into text.
4. The text is sent to the Google Gemini AI model.
5. Gemini generates a response.
6. EVA converts the response into speech.
7. The answer is displayed and spoken back to the user.

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/eva-ai-voice-assistant.git
```

### 2. Open the project folder

```bash
cd eva-ai-voice-assistant
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `gemeni.jsx` file

Add your Gemini API key:

```
apiKey = YOUR_GEMINI_API_KEY
```

You can get an API key from:

https://aistudio.google.com/

### 5. Start the project

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## Project Structure

```
EVA/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── Eva.png.jpg
│   │
│   ├── context/
│   │   └── UserContext.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── gemini.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── package.json
├── vite.config.js
└── README.md

```

---

## Deployment

### Deploy on GitHub

1. Create a new repository on GitHub.
2. Push your project using Git:

```bash
git init
git add .
git commit -m "Initial Commit"
git branch -M main
git remote add origin https://github.com/your-username/eva-ai-voice-assistant.git
git push -u origin main
```

### Deploy on Vercel

1. Push your project to GitHub.
2. Sign in to **Vercel**.
3. Import your GitHub repository.
4. Add the environment variable:

```
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

5. Click **Deploy**.

---

## Future Improvements

- Chat history
- Multiple language support
- Female voice option
- Dark mode
- Weather information
- News updates
- Calendar reminders
- Better voice customization

---

## Author

**Anand Prakash**

- B.Tech in Computer Science & Engineering
- Technocrats Institute of Technology, Bhopal

GitHub:
https://github.com/anand98prakash

LinkedIn:
https://www.linkedin.com/in/anand-prakash-a7006b270/

---

## License



## 📄 package.json

Purpose: Contains project information, dependencies, and npm scripts.

Example:

React
Vite
@google/genai
react-icons

## 📄 main.jsx

Purpose: Entry point of the React application.

What it does:

Renders the React application.
Wraps the app with UserContext.
Connects React with the HTML page.


## 📄 App.jsx

Purpose: Main UI of the application.

What it does:

Displays the EVA assistant image.
Displays the title.
Shows the microphone button.
Starts voice recognition when the user clicks the button.

## 📄 App.css

Purpose: Styles the user interface.

What it contains:

Layout
Button styling
Image styling
Responsive design
Animations

## 📄 UserContext.jsx

Purpose: Manages the application's voice and AI logic using React Context.

What it does:

Creates Context API.
Starts Speech Recognition.
Converts speech into text.
Sends text to Gemini.
Receives the AI response.
Converts the response into speech.
Shares functions with the rest of the application.

## 📄 gemini.jsx

Purpose: Connects the application to Google Gemini AI.

What it does:

Initializes the Gemini client.
Sends prompts to Gemini.
Receives AI-generated responses.
Returns the response to UserContext.

## 📄 index.css

Purpose: Global styling for the application.

## 📁 assets/

Purpose: Stores project images and other static files.

Example:

EVA image
Logo
Icons (if any)




## Project Flow

User Clicks Microphone
        │
        ▼
Speech Recognition
        │
        ▼
Speech ➜ Text
        │
        ▼
Gemini API
        │
        ▼
AI Response
        │
        ▼
Text-to-Speech
        │
        ▼
EVA Speaks the Answer


This project is created for learning, practice, and portfolio purposes.

