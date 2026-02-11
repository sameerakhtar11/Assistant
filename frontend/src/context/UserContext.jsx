import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const userDataContext = createContext();

function UserContext({ children }) {
  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  // Backend from your .env / server. Keep consistent with server CORS origin.
  const serverUrl = "http://localhost:8000";

  const handleCurrentUser = async () => {
    try {
      setLoadingUser(true);
      const result = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true,
      });
      setUserData(result.data);
    } catch (err) {
      // not logged in or error -> keep userData null
      setUserData(null);
      console.log("current user:", err?.response?.data || err.message);
    } finally {
      setLoadingUser(false);
    }
  };

  const getGeminiResponse = async (command) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        { command },
        { withCredentials: true }
      );
      return result.data;
    } catch (error) {
      console.log("getGeminiResponse error:", error?.response?.data || error?.message);
      return null;
    }
  };

  useEffect(() => {
    handleCurrentUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
    getGeminiResponse,
    loadingUser,
  };

  return <userDataContext.Provider value={value}>{children}</userDataContext.Provider>;
}

export default UserContext;



// import React, { createContext, useState, useEffect } from "react";
// import axios from "axios";

// export const userDataContext = createContext();

// function UserContext({ children }) {
//   const [userData, setUserData] = useState(null);
//   const[frontendImage,setFrontendImage]=useState(null)
//   const[backendImage,setBackendImage]=useState(null)
//   const[selectedImage,setSelectedImage]=useState(null)
//   const serverUrl = "http://localhost:8000";

//   const handleCurrentUser = async () => {
//     try {
//       const result = await axios.get(`${serverUrl}/api/user/current`, {
//         withCredentials: true,
//       });
//       setUserData(result.data);
//       console.log(result.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

// const getGeminiResponse=async(command)=>{

//   try{
// const result=await axios.post(`${serverUrl}/api/user/asktoassistant`,{command},{
//   withCredentials:true
// })
// return result.data
//   }catch(error){
// console.log(error)
//   }
// }

//   useEffect(() => {
//     handleCurrentUser();
//   }, []);

//   const value = {
//     serverUrl,
//     userData,
//     setUserData,backendImage,setBackendImage,
//     frontendImage,setFrontendImage,selectedImage,setSelectedImage,
//     getGeminiResponse
//   };

//   return (
//     <userDataContext.Provider value={value}>
//       {children}
//     </userDataContext.Provider>
//   );
// }

// export default UserContext;
