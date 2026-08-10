import React, { useState } from 'react'

export const LandingCard = ({header,paragraph}) => {

    
  return (
    <div
    className='relative w-90 h-48 bg-gray-800/10 rounded-2xl flex flex-col border-2 border-amber-50/10
    transition-all duration-300 ease-in-out
    hover:-translate-y-2
    hover:scale-105
    hover:shadow-2xl
    hover:border-emerald-500
    hover:bg-gray-800/20
    '
    >   <div
        className='w-12 h-12 bg-blue-500/10 ml-4 mt-4 rounded-2xl'
        >

        </div>
        <div
        className='font-bold text-amber-50 text-[20px] ml-4 mt-3'
        >
            {header}
        </div>
        <span
        className='text-gray-300 ml-4 mt-3'
        >{paragraph}</span>
    </div>
  )
}
