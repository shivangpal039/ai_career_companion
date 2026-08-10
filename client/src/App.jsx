import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { LandingPage } from './landing/LandingPage.jsx'
import { Loginpage } from './pages/Loginpage.jsx'
import { Registerpage } from './pages/Registerpage.jsx'
import { Home } from './pages/dashboard/Home.jsx'


import { ResumeBuilder } from './pages/dashboard/Dpage.jsx/ResumeBuilder.jsx'
import { Dashboard } from './pages/dashboard/Dpage.jsx/Dashboard.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />

        {/* home routes  */}
        <Route path='/home' element={<Home/>}>

          <Route path='resume-builder'
          element={<ResumeBuilder/>}
          />

          <Route path='dashboard'
          element={<Dashboard/>}
          />

        
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App