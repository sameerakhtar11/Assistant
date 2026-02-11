import React, { useContext } from "react";
import { userDataContext } from "../context/userContext";

function Card({ image }) {
  const {
    serverUrl,
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
  } = useContext(userDataContext);

  return (
    <div
      className={`
        w-[200px] sm:w-[220px] md:w-[250px]
        h-[280px] sm:h-[300px] md:h-[330px]
        bg-[#030326] border rounded-2xl overflow-hidden cursor-pointer
        shadow-lg shadow-blue-900/30 transition-all duration-300 ease-in-out
        flex items-center justify-center
        ${selectedImage === image ? "border-4 border-white shadow-2xl shadow-blue-950" : ""}
      `}
      onClick={() => {
        setSelectedImage(image);
        setBackendImage(null);
        setFrontendImage(null);
      }}
    >
      <img
        src={image}
        alt="Card"
        className="w-full h-full object-cover hover:brightness-110 transition-all duration-300"
      />
    </div>
  );
}

export default Card;



// import React, { useContext } from "react";
// import { userDataContext } from "../context/userContext";

// function Card({ image }) {
//   const {
//     serverUrl,
//     userData,
//     setUserData,
//     backendImage,
//     setBackendImage,
//     frontendImage,
//     setFrontendImage,
//     selectedImage,
//     setSelectedImage,
//   } = useContext(userDataContext);

//   return (
//     <div
//       className={`w-[200px] sm:w-[220px] md:w-[250px]
//         h-[280px] sm:h-[300px] md:h-[330px]
//         bg-[#030326] border rounded-2xl overflow-hidden cursor-pointer
//         shadow-lg shadow-blue-900/30 transition-all duration-300 ease-in-out
//         flex items-center justify-center
//         ${
//           selectedImage === image
//             ? "border-4 border-white shadow-2xl shadow-blue-950"
//             : null
//         }
//         hover:shadow-blue-500/50 hover:scale-105 hover:rotate-1`}
//       onClick={() => setSelectedImage(image)}
//     >
//       <img
//         src={image}
//         alt="Card"
//         className="w-full h-full object-cover hover:brightness-110 transition-all duration-300"
//       />
//     </div>
//   );
// }

// export default Card;
