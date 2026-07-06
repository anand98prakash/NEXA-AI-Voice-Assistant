
import React, { useContext } from "react";

import "./App.css"

import eva from "./assets/eva.png.jpg"

import { FaMicrophoneAlt } from "react-icons/fa";

import { askGemini } from "./gemini";
import { datacontext } from './context/UserContext';

import speakingimg from "./assets/aiAssistantcircle.gif"
  
import aigif from "./assets/siri.gif"


const App = () => {

  
let { recognition, speaking, setSpeaking, aiprompt, response, setaiprompt, setresponse

} =
  useContext(datacontext);

// speak("achha se bolo ")


    // async function handleAsk() {
    //   const reply = await askGemini("Hello! Who are you?");
    //   console.log(reply);
    // }



  return (
    <div className="main">
      <img src={eva} alt="" id="Eva" />
      <span>Hi, I'm Nexa Your Personal AI Assistant</span>
      {!speaking ? (
        <button
          onClick={() => {
            setaiprompt("listening...");
            setSpeaking(true);
            setresponse(false);
            recognition.start();
          }}
        >
          Click Here <FaMicrophoneAlt />
        </button>
      ) : (
        <div className="response">
          {!response ? (
            <img src={speakingimg} alt="" id="speaking" />
          ) : (
            <img src={aigif} alt="" id="aigif" />
          )}

          <p>{aiprompt}</p>
        </div>
      )}
    </div>
  );
}

export default App