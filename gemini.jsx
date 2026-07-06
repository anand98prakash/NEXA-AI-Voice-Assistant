// import { GoogleGenAI } from "@google/genai";

// console.log("API Key:", import.meta.env.VITE_GEMINI_API_KEY);

// const ai = new GoogleGenAI({
//   apiKey: import.meta.env.VITE_GEMINI_API_KEY,
// });

// export async function askGemini(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//   });

//   return response.text;
// }

// import { GoogleGenAI } from '@google/genai';

// const ai = new GoogleGenAI({
//    apiKey,
// });

// const tools = [
//   {
//     type: "google_search",
//   },
// ];

// const generationConfig = {
//     temperature: 1,
//     max_output_tokens: 65536,
//     topP: 0.95,
//     thinkingLevel: 'high',
// };

// async function main() {
//     const interaction = await ai.interactions.create({
//       model: "models/gemini-3-flash-preview",
//       input: "Hello! Who are you",
//       tools: tools,
//       generation_config: generationConfig,
//     });

//     console.log(interaction.steps?.at(-1));
// }

// main();






import { GoogleGenAI } from "@google/genai";



let apiKey = "AQ.Ab8RN6JAzNqzKL1UcGSrjTQ5UTQMOlCq4qfoh4Pz3cOFkTSWHw";

const ai = new GoogleGenAI({
  apiKey,
});


// console.log("API Key:", import.meta.env.apiKey);

export async function askGemini(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      maxOutputTokens: 1024,   // Maximum tokens in the response
      temperature: 0.7,
      topP: 0.95,
    }
  });

  return response.text;
}





// import { GoogleGenAI } from "@google/genai";

// console.log(import.meta.env.VITE_GEMINI_API_KEY);

// const ai = new GoogleGenAI({
//   apiKey: import.meta.env.VITE_GEMINI_API_KEY,
// });

// export async function askGemini(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//     config: {
//       maxOutputTokens: 1024,
//       temperature: 0.7,
//       topP: 0.95,
//     },
//   });

//   return response.text;
// }