import React from 'react'
import { Helmet } from 'react-helmet-async'
import { GetStarted } from '../component/GetStarted'
import { Icon } from '../logo/Icon'
import { LandingCard } from '../component/LandingCard'

export const LandingPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020308]">

      <Helmet>
        <title>CAREER COMPASS</title>
      </Helmet>

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] rounded-full bg-cyan-500/40 blur-[200px] md:blur-[400px] pointer-events-none" />


      {/* ================= NAVBAR ================= */}

      <nav className="relative z-10 w-full min-h-20 flex items-center justify-between px-5 md:px-8 lg:px-12 bg-blue-800/10">

        <Icon />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-center gap-6 lg:gap-10">

          <div
            className="
              relative text-white font-bold cursor-pointer
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-blue-500
              after:transition-all after:duration-300
              hover:after:w-full
            "
          >
            Features
          </div>

          <div
            className="
              relative text-white font-bold cursor-pointer
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-blue-500
              after:transition-all after:duration-300
              hover:after:w-full
            "
          >
            For Team
          </div>

          <div
            className="
              relative text-white font-bold cursor-pointer
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px] after:w-0
              after:bg-blue-500
              after:transition-all after:duration-300
              hover:after:w-full
            "
          >
            Pricing
          </div>

          <GetStarted />

        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <GetStarted />
        </div>

      </nav>


      {/* ================= HERO SECTION ================= */}

      <section className="relative z-10 w-full px-5 md:px-8 py-16 md:py-24">

        {/* Badge */}

        <div className="flex justify-center">

          <div className="
            flex h-9 items-center gap-3
            rounded-full border border-white/20
            bg-blue-500/10
            px-4
            text-xs sm:text-sm
            font-medium text-white
            backdrop-blur-sm
          ">

            <span className="relative flex h-2 w-2">

              <span className="
                absolute inline-flex h-full w-full
                animate-ping rounded-full
                bg-emerald-400 opacity-75
              " />

              <span className="
                relative inline-flex h-2 w-2
                rounded-full bg-emerald-500
              " />

            </span>

            <span>AI-powered career acceleration</span>

            <span className="
              rounded-full
              bg-blue-500/20
              px-2 py-0.5
              text-[10px] sm:text-xs
              font-bold
              text-blue-400
              border border-blue-400/30
            ">
              NEW
            </span>

          </div>

        </div>


        {/* Main Heading */}

        <div className="mt-12 md:mt-16 flex justify-center text-center">

          <h1 className="
            max-w-5xl
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            font-extrabold
            tracking-tight
            text-white
          ">

            Your AI companion for a <br className="hidden sm:inline" />

            <span className="text-blue-400">
              career that takes off
            </span>

          </h1>

        </div>


        {/* Description */}

        <div className="mt-8 md:mt-12 flex justify-center text-center">

          <p className="
            max-w-2xl
            text-base
            sm:text-lg
            md:text-xl
            text-slate-300
            leading-relaxed
          ">
            Build ATS-ready resumes, track your coding progress across
            platforms, practice AI mock interviews, and get hired
            faster—all in a single platform.
          </p>

        </div>


        {/* CTA */}

        <div className="mt-10 md:mt-16 flex justify-center">
          <GetStarted />
        </div>

      </section>


      {/* ================= DASHBOARD PREVIEW ================= */}

      <section className="relative z-10 w-full px-4 md:px-8 py-10 md:py-20">

        <div className="
          w-full
          max-w-6xl
          mx-auto
          bg-blue-900/20
          border-2
          border-amber-100/30
          rounded-2xl
          shadow-xl
          shadow-blue-500/40
          overflow-hidden
        ">

          {/* Browser Header */}

          <div className="
            flex
            items-center
            h-14
            border-b-2
            border-amber-100/30
            px-4
          ">

            <div className="flex items-center gap-2">

              <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-red-400" />

              <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-yellow-400" />

              <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-green-400" />

            </div>


            <div className="flex-1 flex justify-center">

              <div className="
                hidden sm:flex
                w-1/2
                md:w-1/3
                h-7
                bg-gray-800
                rounded-2xl
                justify-center
                items-center
              ">

                <span className="text-zinc-400 text-xs md:text-sm">
                  careercompass.ai/dashboard
                </span>

              </div>

            </div>

          </div>


          {/* Dashboard */}

          <div className="w-full flex min-h-[500px]">

            {/* Sidebar */}

            <div className="
              hidden
              md:block
              w-1/5
              bg-gray-950/40
              p-4
            ">

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

              <div className="w-full h-10 bg-gray-900 mb-4 rounded-xl" />

            </div>


            {/* Main Dashboard */}

            <div className="w-full md:w-4/5 p-4 md:p-6">

              {/* Stats */}

              <div className="
                grid
                grid-cols-2
                lg:grid-cols-4
                gap-4
              ">

                {/* Resume */}

                <div className="
                  h-28
                  bg-blue-900/10
                  rounded-2xl
                  border-2
                  border-amber-100/40
                  p-4
                ">

                  <span className="text-gray-400 font-bold text-sm md:text-lg">
                    Resume
                  </span>

                  <div className="text-gray-300 font-bold text-2xl md:text-4xl mt-1">
                    85
                  </div>

                  <div className="w-full h-2 bg-blue-700 rounded-full mt-3" />

                </div>


                {/* ATS */}

                <div className="
                  h-28
                  bg-blue-900/10
                  rounded-2xl
                  border-2
                  border-amber-100/40
                  p-4
                ">

                  <span className="text-gray-400 font-bold text-sm md:text-lg">
                    ATS
                  </span>

                  <div className="text-gray-300 font-bold text-2xl md:text-4xl mt-1">
                    80
                  </div>

                  <div className="w-full h-2 bg-violet-700 rounded-full mt-3" />

                </div>


                {/* Skill */}

                <div className="
                  h-28
                  bg-blue-900/10
                  rounded-2xl
                  border-2
                  border-amber-100/40
                  p-4
                ">

                  <span className="text-gray-400 font-bold text-sm md:text-lg">
                    Skill
                  </span>

                  <div className="text-gray-300 font-bold text-2xl md:text-4xl mt-1">
                    85%
                  </div>

                  <div className="w-full h-2 bg-yellow-700 rounded-full mt-3" />

                </div>


                {/* Aptitude */}

                <div className="
                  h-28
                  bg-blue-900/10
                  rounded-2xl
                  border-2
                  border-amber-100/40
                  p-4
                ">

                  <span className="text-gray-400 font-bold text-sm md:text-lg">
                    Aptitude
                  </span>

                  <div className="text-gray-300 font-bold text-2xl md:text-4xl mt-1">
                    92%
                  </div>

                  <div className="w-full h-2 bg-green-700 rounded-full mt-3" />

                </div>

              </div>


              {/* Graph */}

              <div className="
                w-full
                h-64
                md:h-80
                mt-6
                border-2
                border-amber-100/30
                rounded-2xl
                p-4
                flex
                items-end
                gap-2
                md:gap-4
                overflow-hidden
              ">

                <div className="w-full h-[35%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[50%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[25%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[65%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[55%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[80%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[60%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[45%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[70%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[85%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[65%] bg-blue-800 rounded-t-xl" />

                <div className="w-full h-[35%] bg-blue-800 rounded-t-xl" />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}


      <section className="relative w-full py-20 md:py-28 lg:py-32">

  {/* ================= FEATURE HEADER ================= */}

  <div className="flex flex-col items-center text-center px-5">

    {/* Badge */}
    <div className="
      inline-flex
      items-center
      rounded-full
      border
      border-blue-400/30
      bg-blue-500/10
      px-4
      py-1.5
      text-sm
      font-semibold
      text-blue-300
      shadow-sm
      shadow-blue-500/10
    ">
      Features
    </div>


    {/* Heading */}
    <h2 className="
      mt-6
      max-w-3xl
      text-3xl
      sm:text-4xl
      md:text-5xl
      font-bold
      tracking-tight
      text-white
    ">
      Everything you need to
      <span className="text-blue-400">
        {" "}land your dream job
      </span>
    </h2>


    {/* Description */}
    <p className="
      mt-5
      max-w-2xl
      text-sm
      sm:text-base
      md:text-lg
      leading-relaxed
      text-gray-400
    ">
      From resume to offer letter — AI Career Companion covers
      every step of your journey.
    </p>

  </div>


  {/* ================= FEATURE GRID ================= */}

  <div className="
    mx-auto
    mt-14
    grid
    w-full
    max-w-6xl
    grid-cols-1
    gap-6
    px-5
    sm:px-6
    md:grid-cols-2
    lg:grid-cols-3
    lg:gap-8
    

  ">

    {/* Card 1 */}
    <LandingCard
      header="AI Resume Builder"
      paragraph="Create ATS-friendly resumes with live preview and 6 professional templates."
    />

    {/* Card 2 */}
    <LandingCard
      header="Resume ATS Analyzer"
      paragraph="Get an instant ATS score with AI-powered suggestions to beat the bots."
    />

    {/* Card 3 */}
    <LandingCard
      header="Coding Analytics"
      paragraph="Connect GitHub, LeetCode, Codeforces & more to track your progress."
    />

    {/* Card 4 */}
    <LandingCard
      header="AI Career Mentor"
      paragraph="Chat with an AI mentor for resume reviews, prep plans, and career advice."
    />

    {/* Card 5 */}
    <LandingCard
      header="Mock Interviews"
      paragraph="Practice technical, HR, and behavioral interviews with AI-generated questions."
    />

    {/* Card 6 */}
    <LandingCard
      header="Career Roadmap"
      paragraph="Get a personalized, phased learning plan tailored to your target role."
    />

    {/* Card 7 */}
    <LandingCard
      header="Job Recommendations"
      paragraph="AI-matched jobs and internships based on your skills and profile."
    />

    {/* Card 8 */}
    <LandingCard
      header="Skill Gap Analysis"
      paragraph="See exactly which skills you need to learn based on real market demand."
    />

    {/* Card 9 */}
    <LandingCard
      header="Progress Tracking"
      paragraph="Beautiful charts, heatmaps, and insights to keep you motivated."
    />

  </div>

      </section>




      {/* ================= STUDENT / RECRUITER ================= */}

      <section className="w-full py-20 md:py-32">

        <div className="
          w-full
          flex
          flex-col
          lg:flex-row
          justify-center
          items-center
          gap-10
          px-5
          md:px-8
        ">


          {/* ================= STUDENT CARD ================= */}

          <div className="
            w-full
            max-w-md
            min-h-[600px]
            bg-gray-900
            rounded-2xl
            overflow-hidden
            shadow-xl
            shadow-blue-500/20
          ">

            {/* Header */}

            <div className="
              bg-blue-500
              min-h-[136px]
              rounded-t-2xl
              flex
              flex-col
              justify-center
              px-6
              md:px-8
            ">

              <h2 className="
                font-bold
                text-3xl
                md:text-4xl
                font-sans
                text-white
              ">
                For Student
              </h2>

              <p className="
                font-semibold
                text-base
                md:text-[20px]
                text-white
                mt-1
              ">
                Land your dream Internship and Job
              </p>

            </div>


            {/* Body */}

            <div className="
              min-h-[466px]
              bg-gray-900
              rounded-b-2xl
              px-6
              md:px-8
              py-8
              flex
              flex-col
            ">

              <div className="
                font-semibold
                text-[16px]
                md:text-[18px]
                text-white
                space-y-3
              ">

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  AI Resume Builder with live preview
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  ATS score & AI suggestions
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Coding analytics across multiple platforms
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  AI Career Mentor chatbot
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Mock interview generator
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Personalized career roadmap
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Job & internship recommendations
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Skill gap analysis
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Portfolio builder
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Certificate manager
                </div>

              </div>


              <div className="mt-auto pt-8 flex justify-center">
                <GetStarted />
              </div>

            </div>

          </div>


          {/* ================= RECRUITER CARD ================= */}

          <div className="
            w-full
            max-w-md
            min-h-[600px]
            bg-gray-900
            rounded-2xl
            overflow-hidden
            shadow-xl
            shadow-blue-500/20
          ">

            {/* Header */}

            <div className="
              bg-blue-500
              min-h-[136px]
              rounded-t-2xl
              flex
              flex-col
              justify-center
              px-6
              md:px-8
            ">

              <h2 className="
                font-bold
                text-3xl
                md:text-4xl
                font-sans
                text-white
              ">
                Recruiter
              </h2>

              <p className="
                text-base
                md:text-[20px]
                font-semibold
                font-sans
                text-white
                mt-1
              ">
                Hire faster with AI ranking
              </p>

            </div>


            {/* Body */}

            <div className="
              min-h-[466px]
              bg-gray-900
              rounded-b-2xl
              text-white
              px-6
              md:px-8
              py-8
              flex
              flex-col
            ">

              <div className="
                font-semibold
                text-[16px]
                md:text-[18px]
                space-y-3
              ">

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Recruiter dashboard with hiring analytics
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Post jobs & internships
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  AI candidate ranking
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Manage applications & Kanban pipeline
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Shortlist & reject candidates
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Schedule interviews
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Resume preview & candidate analytics
                </div>

                <div>
                  <span className="text-green-500 mr-2">✓</span>
                  Hiring funnel insights
                </div>

              </div>


              <div className="mt-auto pt-8 flex justify-center">
                <GetStarted />
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="w-full bg-gray-900">

        <div className="
          w-full
          flex
          flex-col
          md:flex-row
          px-6
          md:px-10
          lg:px-16
          py-12
          gap-10
        ">


          {/* Brand */}

          <div className="w-full md:w-2/5">

            <div className="flex items-center">
              <Icon />
            </div>

            <p className="
              text-[15px]
              md:text-[16px]
              text-amber-50/50
              mt-5
              max-w-md
              leading-relaxed
            ">
              Make progress with Career Compass, build your career,
              and land your dream internship or job.
            </p>

          </div>


          {/* Product */}

          <div className="w-full md:w-1/5">

            <div className="font-bold text-white">
              Product
            </div>

            <div className="text-amber-50/50 mt-4 hover:text-white cursor-pointer">
              Features
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Pricing
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Templates
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Integrations
            </div>

          </div>


          {/* Company */}

          <div className="w-full md:w-1/5">

            <div className="text-white font-bold">
              Company
            </div>

            <div className="text-amber-50/50 mt-4 hover:text-white cursor-pointer">
              About
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Blog
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Careers
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Contact
            </div>

          </div>


          {/* Resources */}

          <div className="w-full md:w-1/5">

            <div className="text-white font-bold">
              Resources
            </div>

            <div className="text-amber-50/50 mt-4 hover:text-white cursor-pointer">
              Help Center
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Community
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              Guides
            </div>

            <div className="text-amber-50/50 mt-2 hover:text-white cursor-pointer">
              API Docs
            </div>

          </div>

        </div>


        {/* Copyright */}

        <div className="
          w-full
          border-t
          border-white/10
          px-6
          md:px-10
          lg:px-16
          py-5
          text-sm
          text-amber-50/50
        ">
          © 2026 Career Compass. All rights reserved.
        </div>

      </footer>

    </div>
  )
}