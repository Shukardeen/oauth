import React, { useState } from 'react'
import axios from 'axios'
import { config } from '../config/config'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const handleLogout = async () => {
        const response = await axios.get(`${config.backendUrl}/auth/logout`, {
            withCredentials: true
        });
        if(!response.status === 200) {
            setError("Something went wrong");
            return;
        }
        navigate("/");
    }
    return (
        <div className='flex flex-col justify-center items-center gap-8'>
            <h1 className='text-5xl text-white font-bold'>Welcome to dashboard</h1>
            <button className='text-red-500 bg-red-200 border border-red-300 px-3 py-2 rounded cursor-pointer' onClick={handleLogout}>Logout</button>
            <p className='text-red-500'>{error}</p>
        </div>
    )
}

export default Dashboard
