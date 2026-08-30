import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Check,
  Eye,
  FileText,
  Sparkles,
} from "lucide-react";

import Template1 from "../../../templates/pdfFormat/Template1.jsx";
import Template2 from "../../../templates/pdfFormat/Template2.jsx";
import Template3 from "../../../templates/pdfFormat/Template3.jsx";
import Template4 from "../../../templates/pdfFormat/Template4.jsx";
import Template5 from "../../../templates/pdfFormat/Template5.jsx";


/*
=========================================================
TEMPLATE DATA
=========================================================
*/

const templates = [
  {
    id: "template-1",
    name: "Modern Professional",
    description:
      "Clean and professional layout suitable for most roles.",
    tag: "ATS Friendly",

    /*
      For now Template 1 is connected.
      Later you can connect Template2-5 here.
    */
    component: Template1,
  },

  
  {
    id: "template-2",
    name: "Minimal",
    description:
      "Simple and elegant resume layout with a clean structure.",
    tag: "Popular",
    component: Template2,
  },

  {
    id: "template-3",
    name: "Executive",
    description:
      "Professional design for corporate and experienced roles.",
    tag: "Professional",
    component: Template3,
  },

  {
    id: "template-4",
    name: "Creative",
    description:
      "Modern visual layout for creative and technology roles.",
    tag: "Modern",
    component: Template4,
  },

  {
    id: "template-5",
    name: "Classic",
    description:
      "Traditional resume format with strong readability.",
    tag: "ATS Friendly",
    component: Template5,
  },
  
];


/*
=========================================================
SAMPLE RESUME DATA FOR TEMPLATE PREVIEW
=========================================================
*/

const previewResume = {
  personalDetails: {
    fullName: "Shivang Pal",
    title: "Computer Science Student",
    email: "shivang@example.com",
    phone: "+91 98765 43210",
    linkedin: "linkedin.com/in/shivang",
    github: "github.com/shivang",
    portfolio: "shivang.dev",
    location: "Kanpur, India",
  },

  professionalSummary:
    "Computer Science student passionate about software development, AI, and building scalable applications. Experienced with React, Node.js, Python, and machine learning technologies.",

  experience: [
    {
      id: 1,
      role: "Software Developer Intern",
      company: "Tech Company",
      duration: "2026",
      location: "India",
      description:
        "Developed web applications using React and Node.js and worked on API integration and database management.",
    },
  ],

  education: [
    {
      id: 2,
      degree: "B.Tech Computer Science",
      institution: "Dr. A.P.J. Abdul Kalam Technical University",
      duration: "2024 - 2028",
      grade: "8.0 CGPA",
      location: "Uttar Pradesh, India",
    },
  ],

  projects: [
    {
      id: 3,
      name: "AI Career Companion",
      description:
        "AI-powered career platform providing resume analysis, ATS scoring, skill-gap analysis and career recommendations.",
      technologies: "React, Node.js, Python, FastAPI",
      duration: "2026",
      link: "",
    },
  ],

  certificates: [
    {
      id: 4,
      name: "Full Stack Development",
      issuer: "Online Platform",
      date: "2026",
      link: "",
    },
  ],

  skills: {
    languages: [
      "JavaScript",
      "Python",
      "C++",
    ],

    frameworks: [
      "React",
      "Node.js",
      "Express",
    ],

    tools: [
      "Git",
      "GitHub",
      "Docker",
    ],

    softSkills: [
      "Problem Solving",
      "Teamwork",
    ],

    other: [
      "Machine Learning",
    ],
  },
};


/*
=========================================================
TEMPLATE SECTION
=========================================================
*/

export const TemplateSection = () => {

  const navigate = useNavigate();

  const [selectedTemplate, setSelectedTemplate] =
    useState(
      localStorage.getItem(
        "selectedResumeTemplate"
      ) || null
    );

  const [previewTemplate, setPreviewTemplate] =
    useState(null);


  /*
  =======================================================
  SELECT TEMPLATE
  =======================================================
  */

  const handleSelect = (template) => {

    setSelectedTemplate(
      template.id
    );

    localStorage.setItem(
      "selectedResumeTemplate",
      template.id
    );

  };


  /*
  =======================================================
  CONTINUE TO RESUME BUILDER
  =======================================================
  */

  const handleContinue = () => {

    if (!selectedTemplate) {
      return;
    }

    /*
      Your ResumeBuilder route is:

      /home/resume-builder

      NOT:

      /dashboard/resume-builder/edit
    */

    navigate(
      "/home/resume-builder",
      {
        state: {
          templateId:
            selectedTemplate,
        },
      }
    );

  };


  /*
  =======================================================
  RENDER
  =======================================================
  */

  return (

    <div
      className="
        min-h-screen
        w-full

        bg-[#0b0f1c]

        text-amber-50

        px-4
        sm:px-6
        lg:px-8

        py-6
      "
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <div
        className="
          flex
          flex-col

          lg:flex-row

          lg:items-center
          lg:justify-between

          gap-5

          mb-8
        "
      >

        <div>

          {/* BACK */}

          <button
            type="button"

            onClick={() =>
              navigate(-1)
            }

            className="
              flex
              items-center

              gap-2

              mb-5

              text-gray-400

              hover:text-green-400

              transition

              cursor-pointer
            "
          >

            <ArrowLeft
              size={18}
            />

            Back

          </button>


          {/* TITLE */}

          <div
            className="
              flex
              items-center

              gap-3

              mb-3
            "
          >

            <div
              className="
                w-10
                h-10

                flex
                items-center
                justify-center

                rounded-xl

                bg-blue-600
              "
            >

              <FileText
                size={20}
              />

            </div>


            <div>

              <p
                className="
                  text-sm

                  font-medium

                  text-green-400
                "
              >
                Resume Builder
              </p>

            </div>

          </div>


          <h1
            className="
              text-2xl
              sm:text-3xl

              font-bold

              mb-2
            "
          >
            Choose Resume Template
          </h1>


          <p
            className="
              text-sm
              sm:text-base

              text-gray-400
            "
          >
            Select a template and continue
            to edit your resume.
          </p>

        </div>


        {/* TEMPLATE COUNT */}

        <div
          className="
            flex
            items-center

            gap-2

            px-4
            py-3

            rounded-xl

            border
            border-gray-700

            bg-[#151a2b]

            text-sm

            text-gray-400
          "
        >

          <Sparkles
            size={17}
            className="text-green-400"
          />

          <span>
            {templates.length} professional templates
          </span>

        </div>

      </div>


      {/* =================================================
          SELECTED TEMPLATE BAR
      ================================================= */}

      {selectedTemplate && (

        <div
          className="
            mb-8

            flex
            flex-col

            md:flex-row

            md:items-center
            md:justify-between

            gap-4

            p-5

            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]
          "
        >

          <div>

            <p
              className="
                text-xs

                uppercase

                tracking-wider

                text-green-400

                font-bold
              "
            >
              Selected Template
            </p>


            <h2
              className="
                text-lg

                font-bold

                mt-1
              "
            >

              {
                templates.find(
                  (template) =>
                    template.id ===
                    selectedTemplate
                )?.name
              }

            </h2>


            <p
              className="
                text-sm

                text-gray-400

                mt-1
              "
            >
              Continue to edit your resume.
            </p>

          </div>


          <button
            type="button"

            onClick={
              handleContinue
            }

            className="
              flex
              items-center
              justify-center

              gap-2

              rounded-xl

              bg-blue-600

              px-6
              py-3

              text-sm

              font-bold

              text-amber-50

              hover:bg-blue-500

              cursor-pointer

              transition
            "
          >

            Continue & Edit Resume

            <ArrowLeft
              size={17}
              className="rotate-180"
            />

          </button>

        </div>

      )}


      {/* =================================================
          TEMPLATE GRID
      ================================================= */}

      <div
        className="
          grid

          gap-6

          sm:grid-cols-2

          lg:grid-cols-3
        "
      >

        {templates.map(
          (template) => {

            const isSelected =
              selectedTemplate ===
              template.id;

            const TemplateComponent =
              template.component;


            return (

              <div
                key={
                  template.id
                }

                className={`
                  group

                  overflow-hidden

                  rounded-2xl

                  border

                  bg-[#151a2b]

                  transition-all

                  duration-300

                  ${
                    isSelected
                      ? `
                        border-green-400
                        ring-1
                        ring-green-400/30
                        shadow-lg
                        shadow-green-400/5
                      `
                      : `
                        border-gray-700
                        hover:border-gray-500
                        hover:-translate-y-1
                      `
                  }
                `}
              >

                {/* =================================================
                    TEMPLATE PREVIEW
                ================================================= */}

                <div
                  className="
                    relative

                    h-[430px]

                    overflow-hidden

                    bg-[#0f1424]
                  "
                >

                  {/* A4 PREVIEW */}

                  <div
                    className="
                      absolute

                      left-1/2
                      top-4

                      origin-top

                      -translate-x-1/2

                      scale-[0.48]

                      shadow-2xl
                    "
                  >

                    <div
                      style={{
                        width:
                          "793.7px",

                        minHeight:
                          "1122.5px",
                      }}
                    >

                      <TemplateComponent
                        resume={
                          previewResume
                        }
                      />

                    </div>

                  </div>


                  {/* OVERLAY */}

                  <div
                    className="
                      absolute
                      inset-0

                      flex
                      items-center
                      justify-center

                      bg-black/0

                      group-hover:bg-black/40

                      transition
                    "
                  >

                    <button
                      type="button"

                      onClick={() =>
                        setPreviewTemplate(
                          template
                        )
                      }

                      className="
                        flex
                        items-center

                        gap-2

                        px-5
                        py-3

                        rounded-xl

                        bg-[#151a2b]

                        border
                        border-gray-600

                        text-amber-50

                        font-bold

                        opacity-0

                        translate-y-3

                        group-hover:opacity-100

                        group-hover:translate-y-0

                        hover:border-green-400

                        hover:text-green-400

                        transition

                        cursor-pointer

                        shadow-xl
                      "
                    >

                      <Eye
                        size={17}
                      />

                      Preview

                    </button>

                  </div>


                  {/* SELECTED */}

                  {isSelected && (

                    <div
                      className="
                        absolute

                        left-4
                        top-4

                        flex
                        items-center

                        gap-2

                        rounded-xl

                        bg-green-400

                        px-3
                        py-1.5

                        text-xs

                        font-bold

                        text-[#0b0f1c]

                        shadow-lg
                      "
                    >

                      <Check
                        size={14}
                      />

                      Selected

                    </div>

                  )}


                  {/* TAG */}

                  <div
                    className="
                      absolute

                      right-4
                      top-4

                      rounded-xl

                      border
                      border-gray-600

                      bg-[#151a2b]/95

                      px-3
                      py-1.5

                      text-xs

                      font-semibold

                      text-gray-300
                    "
                  >

                    {template.tag}

                  </div>

                </div>


                {/* =================================================
                    TEMPLATE INFORMATION
                ================================================= */}

                <div
                  className="
                    p-5
                  "
                >

                  <h3
                    className="
                      text-lg

                      font-bold
                    "
                  >
                    {template.name}
                  </h3>


                  <p
                    className="
                      mt-2

                      min-h-[48px]

                      text-sm

                      leading-6

                      text-gray-400
                    "
                  >
                    {template.description}
                  </p>


                  <button
                    type="button"

                    onClick={() =>
                      handleSelect(
                        template
                      )
                    }

                    className={`
                      mt-5

                      flex
                      w-full

                      items-center
                      justify-center

                      gap-2

                      rounded-xl

                      px-4
                      py-3

                      text-sm

                      font-bold

                      cursor-pointer

                      transition

                      ${
                        isSelected
                          ? `
                            bg-blue-600
                            text-amber-50
                            hover:bg-blue-500
                          `
                          : `
                            border
                            border-gray-700
                            bg-transparent
                            text-gray-300

                            hover:border-green-400
                            hover:text-green-400
                            hover:bg-green-400/5
                          `
                      }
                    `}
                  >

                    {isSelected ? (

                      <>
                        <Check
                          size={17}
                        />

                        Selected

                      </>

                    ) : (

                      "Use This Template"

                    )}

                  </button>

                </div>

              </div>

            );

          }
        )}

      </div>


      {/* =================================================
          PREVIEW MODAL
      ================================================= */}

      {previewTemplate && (

        <div
          className="
            fixed

            inset-0

            z-50

            flex

            items-center
            justify-center

            bg-black/80

            p-5
          "
        >

          <div
            className="
              relative

              flex

              h-[95vh]

              w-full

              max-w-5xl

              flex-col

              overflow-hidden

              rounded-2xl

              border
              border-gray-700

              bg-[#151a2b]

              shadow-2xl
            "
          >

            {/* HEADER */}

            <div
              className="
                flex

                items-center
                justify-between

                border-b
                border-gray-700

                px-5
                py-4
              "
            >

              <div>

                <h2
                  className="
                    font-bold

                    text-amber-50
                  "
                >
                  {previewTemplate.name}
                </h2>


                <p
                  className="
                    text-xs

                    text-gray-500

                    mt-1
                  "
                >
                  Template preview
                </p>

              </div>


              <button
                type="button"

                onClick={() =>
                  setPreviewTemplate(
                    null
                  )
                }

                className="
                  px-4
                  py-2

                  rounded-lg

                  text-sm

                  font-medium

                  text-gray-400

                  hover:text-green-400

                  hover:bg-gray-700

                  cursor-pointer

                  transition
                "
              >
                Close
              </button>

            </div>


            {/* PREVIEW */}

            <div
              className="
                flex-1

                overflow-auto

                bg-[#0f1424]

                p-8
              "
            >

              <div
                className="
                  flex

                  justify-center

                  items-start

                  min-w-max
                "
              >

                <div
                  className="
                    origin-top
                  "
                  style={{
                    width:
                      "793.7px",

                    minHeight:
                      "1122.5px",

                    transform:
                      "scale(0.75)",

                    transformOrigin:
                      "top center",

                    marginBottom:
                      "-280px",
                  }}
                >

                  {(() => {

                    const PreviewComponent =
                      previewTemplate.component;

                    return (

                      <PreviewComponent
                        resume={
                          previewResume
                        }
                      />

                    );

                  })()}

                </div>

              </div>

            </div>


            {/* FOOTER */}

            <div
              className="
                flex

                flex-col

                sm:flex-row

                items-center
                justify-between

                gap-4

                border-t
                border-gray-700

                bg-[#151a2b]

                px-5
                py-4
              "
            >

              <div
                className="
                  text-sm

                  text-gray-400
                "
              >
                Want to use this template?
              </div>


              <button
                type="button"

                onClick={() => {

                  handleSelect(
                    previewTemplate
                  );

                  setPreviewTemplate(
                    null
                  );

                }}

                className="
                  flex

                  items-center

                  gap-2

                  rounded-xl

                  bg-blue-600

                  px-5
                  py-2.5

                  text-sm

                  font-bold

                  text-amber-50

                  hover:bg-blue-500

                  cursor-pointer

                  transition
                "
              >

                <Check
                  size={17}
                />

                Use This Template

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

};


export default TemplateSection;