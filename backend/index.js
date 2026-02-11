import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/userRoute.js";
// gemini file kept but not invoked directly here
import geminiResponse from "./gemini.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// serve static uploads
app.use("/public", express.static("public"));

// Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

const port = process.env.PORT || 5000;

// connect to DB before starting server
const start = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

start();




// import express from "express"
// import dotenv from "dotenv"
// dotenv.config()
// import connectDB from "./config/db.js";
// import authRouter from "./routes/authRoute.js";
// import cookieParser from "cookie-parser";
// import cors from "cors"
// import userRouter from "./routes/userRoute.js";
// import geminiResponse from "./gemini.js";


// const app=express();
// app.use(cors({
//    origin:"http://localhost:5173",
//    credentials:true
// }))
// const port=process.env.PORT || 5000
// app.use(express.json())
// app.use(cookieParser())
// //baad mein
// app.use("/public", express.static("public"));

// app.use("/api/auth",authRouter)
// app.use("/api/user",userRouter)

// // app.get("/",async(req,res)=>{
// // let prompt=req.query.prompt
// // let data=await geminiResponse(prompt)
// // res.json(data)
// // })

// app.listen(port,()=>{
//    connectDB()
//    console.log("server started")
// })