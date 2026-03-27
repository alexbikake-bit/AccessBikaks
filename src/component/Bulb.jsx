"use client"
import React, { useState } from 'react'


export default function Bulb() {

    const [loggedIn, setLoggedIn] = useState(false)
    const [isOn, setIsOn] = useState(false)
    const handleLogin = () => {
        setLoggedIn(!loggedIn)
    }

    const handleBulb = () => {
        setIsOn(!isOn)
    }
    return (
        <div className='w-screen flex justify-center items-center flex-col bg-pink-200  p-4 '>
            <div onClick={handleBulb} className={`w-20 h-20 bg-gray-600 rounded-br-full transform rotate-225 m-6 ${isOn ? 'bg-yellow-400' : 'bg-gray-400'}`}>

            </div>
            <div onClick={handleBulb} className={`w-20 h-7 rounded-2xl flex items-center ${isOn ? 'justify-end bg-green-500' : 'justify-start bg-red-500'}`}>

                {isOn && (<p>Off</p>)}
                <div className='w-5 h-6 rounded-full bg-black'></div>
                {!isOn && (<p>On</p>)}
            </div>

            {
                loggedIn ? (<h2 className='text-xl mt-5 font-bold mb-4'>Welcome</h2>) : (<h1 className='text-2xl mt-5 font-bold mb-4'>Login</h1>)
            }
            <button onClick={handleLogin} className={`${loggedIn ? 'bg-red-400' : 'bg-green-400'} text-white px-3 py-2`}> {loggedIn ? "Logout" : "Login"}</button>



        </div>
    )
}