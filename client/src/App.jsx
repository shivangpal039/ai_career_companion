import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { LandingPage } from './landing/LandingPage.jsx'
import { Loginpage } from './pages/Loginpage.jsx'
import { Registerpage } from './pages/Registerpage.jsx'
import { Home } from './pages/dashboard/Home.jsx'
import {Analytics} from './pages/dashboard/Dpage.jsx/Analytics.jsx'
import MockInterview from './pages/dashboard/Dpage.jsx/MockInterview.jsx'
import AIMentor from './pages/dashboard/Dpage.jsx/AIMentor.jsx'
import CareerRoadmap from './pages/dashboard/Dpage.jsx/CareerRoadmap.jsx'
import SkillGap from './pages/dashboard/Dpage.jsx/SkillGap.jsx'
import Portfolio from './pages/dashboard/Dpage.jsx/Portfolio.jsx'



import { ResumeBuilder } from './pages/dashboard/Dpage.jsx/ResumeBuilder.jsx'
import  Dashboard  from './pages/dashboard/Dpage.jsx/Dashboard.jsx'
import ATSAnalyzer from './pages/dashboard/Dpage.jsx/ATSAnalyzer.jsx'
import { TemplateSection } from "./pages/dashboard/Dpage.jsx/TemplateSection.jsx";

import Template1 from './templates/pdfFormat/Template1.jsx'
import Template2 from './templates/pdfFormat/Template2.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />
        <Route path='/temp1'element={<Template1/>}/>
        <Route path='/temp2'element={<Template2/>}/>


        {/* home routes  */}
        <Route path='/home' element={<Home/>}>

          <Route path='resume-builder'
          element={<ResumeBuilder/>}
          />

          <Route path='dashboard'
          element={<Dashboard/>}
          />

          <Route path='ats-analyser'
          element={<ATSAnalyzer/>}/>

          <Route
            path="template"
            element={<TemplateSection />}
          />

          <Route
          path='analytics'
          element={<Analytics/>}/>

          <Route
          path='mock-interview'
          element={<MockInterview/>}/>

          <Route
          path='ai-mentor'
          element={<AIMentor/>}/>

          <Route
          path='career-roadmap'
          element={<CareerRoadmap/>}/>

          <Route
          path='skill-gap'
          element={<SkillGap/>}/>

          <Route
          path='portfolio'
          element={<Portfolio/>}/>

        
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App