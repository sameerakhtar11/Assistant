import React, { useContext, useState } from 'react'
import { userDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import { FaCloudUploadAlt } from "react-icons/fa";

function Customize() {
    const { setSelectedImage, setBackendImage, setFrontendImage, frontendImage } = useContext(userDataContext)
    const navigate = useNavigate()
    const [selected, setSelected] = useState(null)


    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setBackendImage(file)
            setFrontendImage(URL.createObjectURL(file))
            setSelected(null) // Unselect preset if uploading
        }
    }

    const handlePresetSelect = (url) => {
        setSelectedImage(url)
        setSelected(url)
        setBackendImage(null)
        setFrontendImage(null)
    }

    const handleNext = () => {
        navigate("/customize2")
    }

    const aiImages = [
        "https://img.freepik.com/free-photo/view-3d-future-robot_23-2151034057.jpg",
        "https://img.freepik.com/free-photo/view-3d-robot-arm-holding-clipboard_23-2151034078.jpg",
        "https://img.freepik.com/free-photo/futuristic-robot-listening-music-headphones_23-2150931221.jpg",
        "https://img.freepik.com/free-photo/robot-doing-peace-sign_1048-3527.jpg"
    ]

    return (
        <div className='w-full min-h-screen bg-gradient-to-b from-black via-[#0a0a30] to-[#00133d] flex flex-col items-center py-10 px-5 text-white'>
            <h1 className='text-3xl md:text-5xl font-bold mb-10 text-center'>Choose Your <span className='text-blue-500'>Assistant</span></h1>

            <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mb-10'>
                {aiImages.map((img, index) => (
                    <div
                        key={index}
                        className={`w-[140px] h-[140px] md:w-[180px] md:h-[180px] rounded-full overflow-hidden cursor-pointer border-4 transition-all hover:scale-105 ${selected === img ? 'border-blue-500 shadow-xl shadow-blue-500/50' : 'border-white/20'}`}
                        onClick={() => handlePresetSelect(img)}
                    >
                        <img src={img} alt={`AI ${index}`} className='w-full h-full object-cover' />
                    </div>
                ))}
            </div>

            <div className="flex flex-col items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full border border-white/30 backdrop-blur transition-all">
                    <FaCloudUploadAlt className="text-2xl text-blue-400" />
                    <span className="text-lg font-medium">Upload Your Own</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>

                {frontendImage && (
                    <div className="w-[120px] h-[120px] rounded-full overflow-hidden border-4 border-green-500 mt-4 shadow-lg">
                        <img src={frontendImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                )}
            </div>

            <button
                onClick={handleNext}
                disabled={!selected && !frontendImage}
                className={`mt-10 px-10 py-3 rounded-full font-bold text-lg transition-all ${(selected || frontendImage)
                    ? 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/40 cursor-pointer'
                    : 'bg-gray-600 cursor-not-allowed opacity-50'
                    }`}
            >
                Continue
            </button>
        </div>
    )
}

export default Customize
