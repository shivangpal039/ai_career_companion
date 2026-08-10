import React from 'react'
import { Outlet } from 'react-router-dom'
import { Dnav } from './navbar/Dnav'
import { Slidebar } from './slidebar/Slidebar'

export const Home = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-[#0b0f1c]">

            {/* Sidebar */}
            <Slidebar />

            {/* Right side */}
            <div className="flex flex-1 flex-col min-w-0">

                {/* Navbar */}
                <div className="h-16 shrink-0">
                    <Dnav />
                </div>

                {/* Only page content scrolls */}
                <main className="flex-1 min-h-0 overflow-y-auto">
                    <Outlet />
                </main>

            </div>

        </div>
    )
}