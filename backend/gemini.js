import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;

    const prompt = `
You are a virtual assistant named "${assistantName}" created by "${userName}".
You are not Google. You will now behave like a voice-enabled assistant.

Your task is to understand the user's natural language input and respond with a JSON object like this:

{
  "type": "general" | "google_search" | "youtube_search" | "youtube_play" |
          "get_time" | "get_date" | "get_day" | "get_month" | "calculator_open" |
          "instagram_open" | "facebook_open" | "weather_show",

  "userinput": "<original user input (remove assistant name if found)>",

  "response": "<a short spoken response to read out loud>"
}

Instructions:

"type":
  Determine the intent of the user.

"userinput":
  The original sentence the user spoke.
  If the user asks to search something on Google or YouTube,
  then userinput must contain ONLY the search text.

"response":
  A short, voice-friendly reply such as:
  - "Sure, playing it now."
  - "Here’s what I found."
  - "Today is Tuesday."
  - "Opening it now."

Type meanings:

"general": factual or informational question.
aur agar koi aisa question puchta hai jiska answer
tmko pata hai usko bhi general ki category me rakho
 bas short answer dena
"google_search": user wants to search something on Google
"youtube_search": user wants to search something on YouTube
"youtube_play": user wants to directly play a video or song
"calculator_open": user wants to open a calculator
"instagram_open": user wants to open Instagram
"facebook_open": user wants to open Facebook
"weather_show": user wants to know the weather
"get_time": user asks for the current time
"get_date": user asks for today's date
"get_day": user asks what day it is
"get_month": user asks for the current month

Important:
- Use ${userName} agar koi puche tumhe kisne banaya.
- Only respond with the JSON object, nothing else.

Now your userInput → ${command}
`;

    const result = await axios.post(apiUrl, {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    });

    return result.data;

  } catch (error) {
    console.log(error);
    return null;
  }
};

export default geminiResponse;



// import axios from "axios"

//   const geminiResponse=async(prompt)=>{

//     try{
//         const apiUrl=process.env.GEMINI_API_URL
//         const result=await axios.post(apiUrl,{
//                  "contents": [{
//         "parts": [{"text": prompt}]
//       }]
//             })
// return result.data
//     }catch(error){
// console.log(error)
//     }
//   }

// export default geminiResponse;