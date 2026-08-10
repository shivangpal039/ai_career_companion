import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export const Sitem = ({name,link,icon:Icon}) => {
    
  return (
    <Link
    to={link}
    >
        <div
    className='w-full  h-12 flex justify-center mt-4 mb-4'
    >
        <div
        className='text-[20px] text-gray-400/50 w-62 hover:bg-gray-700 rounded-2xl hover:text-green-400'
        >   
            
            <span
            className='flex items-center gap-3 ml-4 mt-2'
            >
            {Icon && <Icon size={20} />}
                {name}
            </span>
        </div>
    </div>
    </Link>
    
  )
}
