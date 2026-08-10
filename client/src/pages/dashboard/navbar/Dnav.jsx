import React from 'react'
import { Dsearch } from './Dsearch'
import { DproIcon } from './DproIcon'
import { Dnotification } from './Dnotification'

export const Dnav = () => {
    return (
        <nav className="w-full h-full bg-[#0b0f1c] flex items-center justify-between px-6 border-b-2 border-gray-800">

            {/* Search */}
            <Dsearch />

            {/* Right side */}
            <div className="flex items-center gap-5">
                <Dnotification />
                <DproIcon />
            </div>

        </nav>
    )
}