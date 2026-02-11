import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

const uploadcloudinary = async (filePath) => {
    try {
        const uploadResult = await cloudinary.uploader.upload(filePath);
        fs.unlinkSync(filePath);
        return uploadResult.secure_url;
    } catch (error) {
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        console.log("Cloudinary error:", error);
        throw new Error("Cloudinary upload failed");
    }
};

export default uploadcloudinary;


// import { v2 as cloudinary } from 'cloudinary';
// import fs from 'fs'

// const uploadcloudinary=async(filePath)=>{

//      // Configuration
//     cloudinary.config({ 
//         cloud_name: process.env.CLOUD_NAME, 
//         api_key: process.env.API_KEY, 
//         api_secret: process.env.API_SECRET
//     });
//     try{
//     // Upload an image
//      const uploadResult = await cloudinary.uploader
//        .upload(filePath)
//        fs.unlinkSync(filePath)
//         return uploadResult.secure_url
//     }catch(error){
// fs.unlinkSync(filePath)
// return resizeBy.status(500).res.json({messsage:"cloudinary Error"})
//     }
// }
// export default uploadcloudinary