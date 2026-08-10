import React from 'react'
import { Bell } from 'lucide-react'

export const Dnotification = () => {
    return (
        <button
            type="button"
            className="w-10 h-10 p-0 m-0 flex items-center justify-center rounded-2xl text-gray-400 hover:bg-gray-700 hover:text-green-400 cursor-pointer"
        >
            <Bell size={24} />
        </button>
    )
}