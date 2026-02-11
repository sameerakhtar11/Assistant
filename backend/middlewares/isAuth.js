// middlewares/isAuth.js
import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
    // support cookie or Authorization header (Bearer)
    let token = req.cookies?.token || null;

    if (!token && req.headers.authorization) {
      token = req.headers.authorization.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : req.headers.authorization;
    }

    if (!token) {
      return res.status(401).json({ message: "Token not found" });
    }

    // verify token
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.userId;
    return next();
  } catch (err) {
    console.log("isAuth error:", err?.name || err?.message);
    // If token invalid or expired -> 401
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default isAuth;


// import jwt from "jsonwebtoken";

// const isAuth = async (req, res, next) => {
//   try {
//     const token = req.cookies?.token;
//     if (!token) {
//       return res.status(401).json({ message: "Token not found" });
//     }

//     const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
//     // Expect payload shape { userId: ... }
//     req.userId = verifyToken.userId;
//     next();
//   } catch (error) {
//     console.log("isAuth error:", error);
//     // invalid token -> 401
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };
// export default isAuth;




// import jwt from "jsonwebtoken"

// const isAuth=async(req,res,next)=>{

//     try{
// const token=req.cookies.token
// if(!token){
//     return res.status(400).json({message:"token not found"})
// }
// const verifyToken=await jwt.verify(token,process.env.JWT_SECRET)
// req.userId=verifyToken.userId
// next()
//     }
// catch(error){
// console.log(error)
// return res.status(500).json({message:"is Auth Error"})
// }
// }
// export default isAuth