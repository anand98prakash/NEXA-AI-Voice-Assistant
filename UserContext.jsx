import React, { createContext, useState } from "react";

import { askGemini } from "../gemini";


export const datacontext = createContext();

const UserContext = ({ children }) => {

let [speaking, setSpeaking] = useState(false)

let [aiprompt, setaiprompt] = useState("listening...")
let [response, setresponse] = useState(false)

  // 1. Text-to-Speech Function

  function speak(text) {
    console.log(text);

    // let text_speak = new SpeechSynthesisUtterance(text);

    // text_speak.volume = 1;
    // text_speak.rate = 1;
    // text_speak.pitch = 1;
    // text_speak.lang = "en-GB";
    // window.speechSynthesis.speak(text_speak);

let utterance = new SpeechSynthesisUtterance(text);

utterance.volume = 1;
utterance.rate = 1;
utterance.pitch = 1;
utterance.lang = "en-US";



window.speechSynthesis.speak(utterance);

  }

  // 2. AI Response Handler

  async function aiResponse(prompt) {
    try {
      let text = await askGemini(prompt);
      let newText =
        text.split("**") &&
        text.split("*") &&
        text.replace("google", "Anand Trivedi") &&
        text.split("*") &&
        text.replace("Google", "Anand Trivedi");
    setaiprompt(newText);
      speak(newText);
      setresponse(true)
      setTimeout(() => {
              setSpeaking(false);
      },5000)
    } catch (error) {
      console.error("Error fetching Gemini response:", error);
      speak("Sorry, I encountered an error processing that request.");
    }
  }

  // 3. Speech Recognition Setup

  let speechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  let recognition = new SpeechRecognition();

  
  recognition.onresult = (e) => {
    let currentIndex = e.resultIndex;
    let transcript = e.results[currentIndex][0].transcript;

    // console.log("Received Transcript:", transcript);

    setaiprompt(transcript);
takeCommand(transcript.toLowerCase())
  };

  // 4. Expose functions and objects to the rest of the application

  function takeCommand(command){
if(command.includes("open") && command.includes("youtube")){
  window.open("https://www.youtube.com/", "_blank");
  speak("opening Youtube")
        setresponse(true);

  setaiprompt("opening Youtube...")
  setTimeout(() => {
    setSpeaking(false);
  }, 5000);
}  else if (command.includes("open") && command.includes("google")) {
  window.open("https://www.google.com/", "_blank");
  speak("opening Youtube");
  setaiprompt("opening Google...");
        setresponse(true);

  setTimeout(() => {
    setSpeaking(false);
  }, 5000);
} else if (command.includes("open") && command.includes("instagram")) {
  window.open("https://www.instagram.com/", "_blank");
  speak("opening Youtube");
        setresponse(true);

  setaiprompt("opening instagram...");
  setTimeout(() => {
    setSpeaking(false);
  }, 5000);
} else if(command.includes("time")){
  let time = new Date().toLocaleDateString(undefined,
    {hour:"numeric",minute:"numeric"})
  speak(time)
        setresponse(true);

  setaiprompt(time)
  setTimeout(() => {
    setSpeaking(false);
  }, 5000);
} else if (command.includes("date")){
  let date = new Date().toLocaleString(undefined,
    {day:"numeric", month:"short"})
    speak(date)
          setresponse(true);

    setaiprompt(date)
    setTimeout(() => {
      setSpeaking(false);
    }, 5000);
}
else {
  aiResponse(command);
}
  }

  let value = {
    recognition,
    speaking,
    setSpeaking,
    aiprompt,
    setaiprompt,
    response,
    setresponse
    
    // speak,
    // aiResponse,
  };

  return <datacontext.Provider value={value}>{children}
  </datacontext.Provider>;
};

export default UserContext;


