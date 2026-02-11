import React, { useContext, useState, useRef } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
// import { current } from "@reduxjs/toolkit"; // Removed unused import to avoid crash
import aiImage from "../assets/AI.mp4"
import userImage from "../assets/user.mp4"
import { IoMdMenu } from "react-icons/io";
import { ImCross } from "react-icons/im";

function Home() {
    const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext);
    const navigate = useNavigate();
    const [listening, setListening] = useState(false);
    const [messages, setMessages] = useState([]); // Store chat history
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [inputText, setInputText] = useState(""); // For typing
    const chatContainerRef = useRef(null); // For auto-scrolling
    const isSpeakingRef = useRef(false)
    const recognitionRef = useRef(null)
    const [voices, setVoices] = useState([]);
    const isRecognizingRef = useRef(false)

    useEffect(() => {
        const loadVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            setVoices(availableVoices);
        };

        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    const handleLogout = async () => {
        try {
            await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
            setUserData(null);
            navigate("/login");
        } catch (error) {
            console.log(error);
        }
    };

    const startRecognition = () => {
        try {
            recognitionRef.current?.start();
            setListening(true)
        } catch (error) {
            // Updated to handle InvalidStateError properly
            if (error.name !== 'InvalidStateError' && (error.message && !error.message.includes("state"))) {
                console.log("Recognition error :", error)
            }
        }
    };

    const speak = (text) => {
        if (!text) return;

        const synth = window.speechSynthesis;

        if (synth.speaking) {
            synth.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";

        const availableVoices = synth.getVoices();
        const preferredVoice = availableVoices.find(v =>
            v.name.includes("Google US English") ||
            v.name.includes("Microsoft Zira") ||
            v.lang.startsWith("en-")
        );

        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        utterance.onstart = () => {
            console.log("Speech started");
            setIsSpeaking(true);
            isSpeakingRef.current = true;
        };

        utterance.onerror = (e) => {
            console.error("Speech error:", e);
            if (e.error === 'not-allowed' || e.error === 'audio-busy') {
                setMessages(prev => [...prev, { sender: 'ai', text: "Click microphone to enable voice." }]);
            }
            setIsSpeaking(false);
            isSpeakingRef.current = false;
        };

        utterance.onend = () => {
            console.log("Speech ended");
            setIsSpeaking(false);
            isSpeakingRef.current = false;
            startRecognition();
        };

        synth.speak(utterance);
    };

    const handleCommand = (data) => {
        const { type, userInput, response } = data;
        speak(response);

        if (type === `google_search`) {
            const query = encodeURIComponent(userInput)
            window.open(`https://www.google.com/search?q=${query}`, `_blank`);
        }
        if (type === `calculator_open`) {
            window.open(`https://www.google.com/search?q=calculator`, `_blank`);
        }
        if (type === `instagram_open`) {
            window.open(`https://www.instagram.com/`, `_blank`);
        }
        if (type === `facebook_open`) {
            window.open(`https://www.facebook.com/`, `_blank`);
        }
        if (type === `weather_open`) {
            window.open(`https://www.google.com/search?q=weather`, `_blank`);
        }
        if (type === `youtube_search` || type === `youtube_play`) {
            const query = encodeURIComponent(userInput)
            window.open(`https://www.youtube.com/results?search_query=${query}`, `_blank`);
        }
    }

    // Function to process user input (voice or text)
    const processCommand = async (command) => {
        if (!command) return;

        // Add user message to chat
        setMessages(prev => [...prev, { sender: 'user', text: command }]);

        // Stop listening temporarily
        if (isRecognizingRef.current) {
            recognitionRef.current.stop();
            isRecognizingRef.current = false;
        }
        setListening(false);

        // Add a temporary "Thinking..." message
        setMessages(prev => [...prev, { sender: 'ai', text: "Thinking...", isTemp: true }]);

        try {
            const data = await getGeminiResponse(command);

            // Remove temp message and add real response
            setMessages(prev => prev.filter(msg => !msg.isTemp));

            if (data && data.response) {
                setMessages(prev => [...prev, { sender: 'ai', text: data.response }]);
                speak(data.response);
                handleCommand(data);
            } else {
                setMessages(prev => [...prev, { sender: 'ai', text: "I didn't quite catch that." }]);
                speak("I didn't quite catch that.");
            }

        } catch (error) {
            console.error(error);
            setMessages(prev => prev.filter(msg => !msg.isTemp));
            setMessages(prev => [...prev, { sender: 'ai', text: "Sorry, something went wrong." }]);
        }
    };

    const handleSend = () => {
        if (inputText.trim()) {
            processCommand(inputText);
            setInputText("");
        }
    };

    // Auto-scroll to bottom of chat
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.error("Speech Recognition not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.lang = "en-US";

        recognitionRef.current = recognition

        const safeRecognition = () => {
            if (!isSpeakingRef.current && !isRecognizingRef.current) {
                try {
                    recognition.start()
                    console.log("Recognition requested to Start")
                } catch (error) {
                    if (error.name !== "InvalidStateError") {
                        console.log("state error: ", error)
                    }
                }

            }
        }

        recognition.onstart = () => {
            console.log("Recognition started")
            isRecognizingRef.current = true;
            setListening(true);
        }

        recognition.onend = () => {
            console.log("Recognition ended")
            isRecognizingRef.current = false
            setListening(false)
        }

        if (!isSpeakingRef.current) {
            setTimeout(() => {
                safeRecognition();
            }, 1000)
        };

        recognition.onerror = (event) => {
            console.warn("Recognition Error: ", event.error);
            isRecognizingRef.current = false;
            setListening(false)
            if (event.error !== "aborted" && !isSpeakingRef.current) {
                setTimeout(() => {
                    safeRecognition();
                }, 1000)
            }
        }
        recognition.onresult = async (e) => {
            const transcript = e.results[e.results.length - 1][0].transcript.trim()
            console.log("heard: " + transcript)

            // Only respond if assistant name is mentioned OR if we interpret everything as a command (optional)
            // For now, keeping the name check logic as per original requirement
            if (transcript.toLowerCase().includes(userData?.assistantName?.toLowerCase())) {
                processCommand(transcript);
            }
        }

        const fallback = setInterval(() => {
            if (!isSpeakingRef.current && !isRecognizingRef.current) {
                safeRecognition()

            }
        }, 10000)

        safeRecognition()

        return () => {
            recognition.stop()
            setListening(false)
            isRecognizingRef.current = false
            clearInterval(fallback)

        }

        // Cleanup when component unmounts
        // return () => {
        //   recognition.stop();
        // };
    }, []);



    return (
        <div className="relative w-full min-h-screen bg-gradient-to-b from-black via-[#0a0a30] to-[#00133d] flex flex-col items-center justify-center px-6 py-10">

            {/* === TOP RIGHT BUTTONS === */}
            <div className="absolute top-5 right-5 flex gap-4">
                <IoMdMenu className="lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]" />

                <div className="absolute top-0 w-full h-full bg-[black] backdrop-blur-lg">
                    <IoMdMenu className="lg:hidden text-white 
 absolute top-[20px] right-[20px] w-[25px] h-[25px]"/>

                </div>
                <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-white/90 hover:bg-white rounded-full absolute hidden lg:block font-semibold shadow-md text-black text-[16px] transition-all"
                >
                    Logout
                </button>

                <button
                    onClick={() => navigate("/customize")}
                    className="px-6 py-2 bg-white/90 hover:bg-white absolute hidden lg:block rounded-full font-semibold shadow-md text-black text-[16px] transition-all"
                >
                    Customize
                </button>
            </div>

            {/* === MAIN CONTAINER === */}
            {/* === CHAT & ASSISTANT SPLIT VIEW === */}
            <div className="flex flex-col md:flex-row w-full max-w-6xl mt-10 gap-8 h-[75vh]">

                {/* LEFT: ASSISTANT AVATAR (Hidden on small screens when chatting?) - keeping visible for now */}
                <div className="flex flex-col items-center justify-center flex-1">
                    <div className="w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] rounded-full overflow-hidden shadow-2xl shadow-blue-500/30 border-4 border-white/10 relative">
                        {!isSpeaking && <video src={userImage} autoPlay loop muted className='w-full h-full object-cover' />}
                        {isSpeaking && <video src={aiImage} autoPlay loop muted className='w-full h-full object-cover' />}
                    </div>

                    <h1 className="text-white text-3xl font-bold mt-6 drop-shadow-lg">
                        I'm <span className="text-blue-400">{userData?.assistantName || "Assistant"}</span>
                    </h1>

                    {/* MIC BUTTON */}
                    <button
                        onClick={() => {
                            setListening(true);
                            const synth = window.speechSynthesis;
                            if (synth.speaking) synth.cancel();
                            startRecognition();
                        }}
                        className={`mt-6 px-8 py-3 rounded-full font-semibold shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 ${listening ? 'bg-red-500 animate-pulse text-white' : 'bg-blue-600 text-white'}`}
                    >
                        {listening ? "Listening..." : "Tap to Speak"}
                    </button>
                </div>

                {/* RIGHT: CHAT INTERFACE */}
                <div className="flex flex-col flex-1 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden shadow-xl">

                    {/* MESSAGES AREA */}
                    <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-transparent">
                        {messages.length === 0 && (
                            <div className="h-full flex items-center justify-center text-gray-400 italic">
                                Start a conversation...
                            </div>
                        )}
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-white ${msg.sender === 'user' ? 'bg-blue-600 rounded-br-none' : 'bg-gray-700/80 rounded-bl-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* INPUT AREA */}
                    <div className="p-4 bg-black/20 flex gap-2">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type a message..."
                            className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <button
                            onClick={handleSend}
                            className="p-3 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                            </svg>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Home;
