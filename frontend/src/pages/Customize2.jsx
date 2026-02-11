import React, { useContext, useState } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { IoMdArrowRoundBack } from "react-icons/io";


function Customize2() {
    const { userData, backendImage, selectedImage,
        serverUrl, setUserData
    } = useContext(userDataContext);
    const [assistantName, setAssistantName] = useState(userData?.AssistantName || "");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const handleUpdateAssistant = async () => {
        setLoading(true)
        try {
            let formData = new FormData()
            formData.append("assistantName", assistantName)
            if (backendImage) {
                formData.append("assistantImage", backendImage)
            }
            else {
                formData.append("imageUrl", selectedImage)
            }
            const result = await axios.post(`${serverUrl}/api/user/update`, formData,
                { withCredentials: true }
            )
            setLoading(false)
            console.log(result.data)
            setUserData(result.data)
            navigate("/")
        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

    return (
        <div className="w-full min-h-screen bg-gradient-to-b from-black via-[#0a0a30] to-[#00133d] flex items-center justify-center px-5 py-10 relative ">

            <div className="w-full max-w-[500px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 sm:p-10 flex flex-col items-center shadow-xl shadow-black/40 animate-fadeIn relative">
                <IoMdArrowRoundBack className="absolute top-[30px] left-[30px] cursor-pointer text-white w-[25px] h-[25px]"
                    onClick={() => navigate("/customize")}
                />
                <h1 className="text-white text-3xl sm:text-4xl font-bold mb-8 text-center drop-shadow-lg">
                    Enter Your <span className="text-blue-400">Assistant Name</span>
                </h1>

                <input
                    type="text"
                    placeholder="e.g. Shifra"
                    className="
            w-full h-[55px] sm:h-[60px]
            outline-none border-2 border-white/40
            bg-white/10 text-white placeholder-gray-300
            px-5 rounded-full text-lg
            backdrop-blur-md transition-all
            focus:border-blue-400 focus:shadow-lg focus:shadow-blue-500/20
          "
                    required
                    onChange={(e) => setAssistantName(e.target.value)}
                    value={assistantName}
                />

                {assistantName && (
                    <button
                        className="
              w-full sm:w-[220px] h-[55px] sm:h-[60px] 
              bg-white text-black font-semibold text-lg
              rounded-full mt-8 transition-all duration-300
              hover:scale-105 hover:shadow-xl hover:shadow-blue-300/40
            "
                        disabled={loading}
                        onClick={() => { handleUpdateAssistant() }}
                    >
                        {!loading ? "Finally Create Your Assistant" : "Loading..."}
                    </button>
                )}
            </div>
        </div>
    );
}

export default Customize2;
