import React from 'react'
import { Search } from 'lucide-react'

export const Dsearch = () => {
    return (
        <div className="relative">

            <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                type="text"
                placeholder="Search..."
                className="
                    w-80 h-10
                    pl-10 pr-4
                    rounded-xl
                    bg-[#151b2d]
                    text-gray-400
                    outline-none
                    border border-transparent

                    focus:text-green-400
                    focus:border-green-400
                    focus:shadow-[0_0_12px_rgba(34,197,94,0.5)]
                "
            />

        </div>
    )
}