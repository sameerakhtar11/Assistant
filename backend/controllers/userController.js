import User from "../models/userModel.js"
import uploadcloudinary from "../config/cloudinary.js"
import moment from "moment"
import geminiResponse from "../gemini.js"
export const getCurrentUser=async(req,res)=>{

    try{
const userId=req.userId
const user=await User.findById(userId).select("-password")
if(!user){
    return res.status(400).json({message:"user not found"})
}
return res.status(200).json(user)
    }catch(error){
return res.status(400).json({message:"get current user error in Auth"})
    }
}


export const updateAssistant = async (req, res) => {
    try {
        const { assistantName, imageUrl } = req.body;

        let assistantImage;

        if (req.file) {
            assistantImage = await uploadcloudinary(req.file.path);
        } else {
            assistantImage = imageUrl;
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            { assistantName, assistantImage },
            { new: true }
        ).select("-password");

        return res.status(200).json(user);
    } catch (err) {
        console.log(err);
        return res.status(400).json({ message: "Update Assistant Error" });
    }
};

export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;

    // Get logged-in user
    const user = await User.findById(req.userId);
    user.history.push(command)
    user.save()
    const userName = user.name;
    const assistantName = user.assistantName;

    // Call Gemini response generator
    const result = await geminiResponse(command, assistantName, userName);

    // Extract JSON from the model output
    // const jsonMatch = result?.match(/{[\s\S]*}/);

    // GET AI GENERATED TEXT
    const aiText =
      result?.candidates?.[0]?.content?.parts?.[0]?.text || null;

    if (!aiText) {
      return res.status(400).json({ message: "Invalid AI response structure" });
    }

    // Extract JSON
    const jsonMatch = aiText.match(/{[\s\S]*}/);

    if (!jsonMatch) {
      return res.status(400).json({ message: "Invalid AI JSON format" });
    }

    // if (!jsonMatch) {
    //   return res.status(400).json({
    //     // success: false,
    //     message: "Invalid AI response format",
    //   });
    // }

    const gemResult = JSON.parse(jsonMatch[0]);
     const type=gemResult.type

switch(type){
case "get_date":
  return res.json({
    type,
    userInput: gemResult.userinput,
    response: `Current date is ${moment().format("YYYY-MM-DD")}`
  });

case "get_time":
  return res.json({
    type,
    userInput: gemResult.userinput,
    response: `Current time is ${moment().format("hh:mm A")}`
  });

case "get_day":
  return res.json({
    type,
    userInput: gemResult.userinput,
    response: `today is ${moment().format("dddd")}`
  });

  case "get_month":
  return res.json({
    type,
    userInput: gemResult.userinput,
    response: `today is ${moment().format("MMMM")}`
  });

case "google_search":
case "youtube_search":
case "youtube_play":
case "general":
case "calculator_open":
case "instagram_open":
case "facebook_open":
case "weather_show":
  return res.json({
    type,
    userInput: gemResult.userinput,
    response: gemResult.response,
  });

  default:
    return res.status(400).json({response: "I didn't understand that command"})

}

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      response: "Internal server error Ask assistant error",
    });
  }
};


// export const updateAssistant=async(req,res)=>{

//     try{
//         const {assistantName,imageUrl}=req.body;

//         let assistantImage;

//         if(req.file){
//             assistantImage=await uploadcloudinary(req.file.path)
//         }
//         else{
//             assitantImage=imageUrl
//         }
// const user=await User.findByIdAndUpdate(req.userId,{
//     assistantName,assistantImage
// },{new:true}).select("-password")

// return res.status(200).json(user)

//     }catch(err){
// return res.status(400).json({message:"Update Assistant Error"})
//     }
// }