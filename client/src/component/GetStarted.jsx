import React from 'react'
import { useNavigate } from 'react-router-dom'

export const GetStarted = () => {
  const navigate = useNavigate();
  const handleClick = () =>{
    navigate('/login')
  }
  return (
  <div className="flex justify-center">
    <button 
      onClick={handleClick}
      type="button"
      className="group flex h-12 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-7 font-bold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:bg-emerald-500 hover:shadow-emerald-500/30 active:scale-95 cursor-pointer"
    >
      <span>Get started</span>
      <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </button>
  </div>
  )
}
