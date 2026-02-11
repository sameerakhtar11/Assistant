import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userDataContext } from '../context/UserContext'
import axios from 'axios'
import { IoMdArrowRoundBack } from "react-icons/io";

function SignUp() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const { serverUrl, setUserData } = useContext(userDataContext)
    const navigate = useNavigate()

    const submitHandler = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post(`${serverUrl}/api/auth/signup`, { name, email, password })
            console.log(data)
            navigate("/login")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='w-full h-screen bg-black flex items-center justify-center'>
            <div className='w-[400px] p-10 bg-gray-900 rounded-lg text-white'>
                <h1 className='text-3xl font-bold mb-5 text-center'>Sign Up</h1>
                <form onSubmit={submitHandler} className='flex flex-col gap-5'>
                    <input
                        className='p-3 bg-gray-800 rounded outline-none border border-gray-700 focus:border-blue-500'
                        type="text"
                        placeholder='Name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        className='p-3 bg-gray-800 rounded outline-none border border-gray-700 focus:border-blue-500'
                        type="email"
                        placeholder='Email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        className='p-3 bg-gray-800 rounded outline-none border border-gray-700 focus:border-blue-500'
                        type="password"
                        placeholder='Password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button className='p-3 bg-blue-600 rounded font-bold hover:bg-blue-700 transition'>Sign Up</button>
                </form>
                <div className='mt-5 text-center'>
                    <p className='text-gray-400'>Already have an account? <Link to="/login" className='text-blue-500 hover:underline'>Login</Link></p>
                </div>
            </div>
        </div>
    )
}

export default SignUp
