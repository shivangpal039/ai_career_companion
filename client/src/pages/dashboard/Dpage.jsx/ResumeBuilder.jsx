import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Sparkles,
  Grip,
  Trash2,
  Plus,
} from "lucide-react";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import Template1 from "../../../templates/pdfFormat/Template1.jsx";


export const ResumeBuilder = () => {

  // =====================================================
  // RESUME STATE
  // =====================================================

  const [resume, setResume] = useState({

    // ===================================================
    // PERSONAL DETAILS
    // ===================================================

    personalDetails: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      portfolio: "",
      location: "",
    },


    // ===================================================
    // PROFESSIONAL SUMMARY
    // ===================================================

    professionalSummary: "",


    // ===================================================
    // EXPERIENCE
    // ===================================================

    experience: [
      {
        id: Date.now(),
        role: "",
        company: "",
        duration: "",
        location: "",
        description: "",
      },
    ],


    // ===================================================
    // EDUCATION
    // ===================================================

    education: [
      {
        id: Date.now() + 1,
        degree: "",
        institution: "",
        duration: "",
        grade: "",
        location: "",
      },
    ],


    // ===================================================
    // PROJECTS
    // ===================================================

    projects: [
      {
        id: Date.now() + 2,
        name: "",
        description: "",
        technologies: "",
        duration: "",
        link: "",
      },
    ],


    // ===================================================
    // CERTIFICATES
    // ===================================================

    certificates: [
      {
        id: Date.now() + 3,
        name: "",
        issuer: "",
        date: "",
        link: "",
      },
    ],


    // ===================================================
    // SKILLS
    // ===================================================

    skills: {

      languages: [
        "React",
      ],

      frameworks: [
        "React",
      ],

      tools: [
        "Git",
      ],

      softSkills: [
        "",
      ],

      other: [
        "",
      ],

    },

  });


  // =====================================================
  // PREVIEW
  // =====================================================

  const previewContainerRef =
    useRef(null);

  // const A4_WIDTH = 793.7;
  // const A4_HEIGHT = 1122.5;
  const [previewScale, setPreviewScale] =
    useState(0.8);


  // =====================================================
  // A4 DIMENSIONS
  // =====================================================

  const A4_WIDTH = 793.7;
  const A4_HEIGHT = 1122.5;


  // =====================================================
  // RESPONSIVE PREVIEW SCALE
  // =====================================================

  // useEffect(() => {

  //   const updatePreviewScale = () => {

  //     if (!previewContainerRef.current) {
  //       return;
  //     }

  //     const containerWidth =
  //       previewContainerRef.current.clientWidth;

  //     const containerHeight =
  //       previewContainerRef.current.clientHeight;


  //     const horizontalPadding = 48;

  //     const verticalPadding = 48;


  //     const availableWidth =
  //       containerWidth -
  //       horizontalPadding;

  //     const availableHeight =
  //       containerHeight -
  //       verticalPadding;


  //     const widthScale =
  //       availableWidth /
  //       A4_WIDTH;

  //     const heightScale =
  //       availableHeight /
  //       A4_HEIGHT;


  //     let scale =
  //       Math.min(
  //         widthScale,
  //         heightScale
  //       );


  //     /*
  //       Keep the preview readable,
  //       but never larger than actual A4.
  //     */

  //     scale =
  //       Math.min(
  //         scale,
  //         1
  //       );


  //     scale =
  //       Math.max(
  //         scale,
  //         0.45
  //       );


  //     setPreviewScale(scale);

  //   };


  //   updatePreviewScale();


  //   window.addEventListener(
  //     "resize",
  //     updatePreviewScale
  //   );


  //   return () => {

  //     window.removeEventListener(
  //       "resize",
  //       updatePreviewScale
  //     );

  //   };

  // }, []);


  // =====================================================
  // PERSONAL DETAILS
  // =====================================================

  const updatePersonalDetail = (
    field,
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      personalDetails: {

        ...prev.personalDetails,

        [field]: value,

      },

    }));

  };


  // =====================================================
  // PROFESSIONAL SUMMARY
  // =====================================================

  const updateSummary = (
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      professionalSummary:
        value,

    }));

  };


  // =====================================================
  // EXPERIENCE
  // =====================================================

  const addExperience = () => {

    setResume((prev) => ({

      ...prev,

      experience: [

        ...prev.experience,

        {
          id:
            Date.now() +
            Math.random(),

          role: "",

          company: "",

          duration: "",

          location: "",

          description: "",
        },

      ],

    }));

  };


  const removeExperience = (
    id
  ) => {

    setResume((prev) => ({

      ...prev,

      experience:
        prev.experience.filter(
          (item) =>
            item.id !== id
        ),

    }));

  };


  const updateExperience = (
    id,
    field,
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      experience:
        prev.experience.map(
          (item) =>

            item.id === id
              ? {
                  ...item,
                  [field]: value,
                }
              : item
        ),

    }));

  };


  // =====================================================
  // EDUCATION
  // =====================================================

  const addEducation = () => {

    setResume((prev) => ({

      ...prev,

      education: [

        ...prev.education,

        {
          id:
            Date.now() +
            Math.random(),

          degree: "",

          institution: "",

          duration: "",

          grade: "",

          location: "",
        },

      ],

    }));

  };


  const removeEducation = (
    id
  ) => {

    setResume((prev) => ({

      ...prev,

      education:
        prev.education.filter(
          (item) =>
            item.id !== id
        ),

    }));

  };


  const updateEducation = (
    id,
    field,
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      education:
        prev.education.map(
          (item) =>

            item.id === id
              ? {
                  ...item,
                  [field]: value,
                }
              : item
        ),

    }));

  };


  // =====================================================
  // PROJECTS
  // =====================================================

  const addProject = () => {

    setResume((prev) => ({

      ...prev,

      projects: [

        ...prev.projects,

        {
          id:
            Date.now() +
            Math.random(),

          name: "",

          description: "",

          technologies: "",

          duration: "",

          link: "",
        },

      ],

    }));

  };


  const removeProject = (
    id
  ) => {

    setResume((prev) => ({

      ...prev,

      projects:
        prev.projects.filter(
          (item) =>
            item.id !== id
        ),

    }));

  };


  const updateProject = (
    id,
    field,
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      projects:
        prev.projects.map(
          (item) =>

            item.id === id
              ? {
                  ...item,
                  [field]: value,
                }
              : item
        ),

    }));

  };


  // =====================================================
  // CERTIFICATES
  // =====================================================

  const addCertificate = () => {

    setResume((prev) => ({

      ...prev,

      certificates: [

        ...prev.certificates,

        {
          id:
            Date.now() +
            Math.random(),

          name: "",

          issuer: "",

          date: "",

          link: "",
        },

      ],

    }));

  };


  const removeCertificate = (
    id
  ) => {

    setResume((prev) => ({

      ...prev,

      certificates:
        prev.certificates.filter(
          (item) =>
            item.id !== id
        ),

    }));

  };


  const updateCertificate = (
    id,
    field,
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      certificates:
        prev.certificates.map(
          (item) =>

            item.id === id
              ? {
                  ...item,
                  [field]: value,
                }
              : item
        ),

    }));

  };


  // =====================================================
  // SKILLS
  // =====================================================

  const addSkill = (
    category
  ) => {

    setResume((prev) => ({

      ...prev,

      skills: {

        ...prev.skills,

        [category]: [

          ...prev.skills[category],

          "",

        ],

      },

    }));

  };


  const removeSkill = (
    category,
    index
  ) => {

    setResume((prev) => ({

      ...prev,

      skills: {

        ...prev.skills,

        [category]:
          prev.skills[
            category
          ].filter(
            (_, skillIndex) =>
              skillIndex !== index
          ),

      },

    }));

  };


  const updateSkill = (
    category,
    index,
    value
  ) => {

    setResume((prev) => ({

      ...prev,

      skills: {

        ...prev.skills,

        [category]:
          prev.skills[
            category
          ].map(
            (skill, skillIndex) =>

              skillIndex === index
                ? value
                : skill
          ),

      },

    }));

  };


  // =====================================================
  // DOWNLOAD PDF
  // =====================================================

  const downloadPDF = async () => {
  const originalElement = document.getElementById(
    "resume-template-1"
  );

  if (!originalElement) {
    console.error("Resume template not found");
    return;
  }

  let clone = null;

  try {
    /*
      =====================================================
      CREATE AN UN-SCALED COPY
      =====================================================
    */

    clone = originalElement.cloneNode(true);

    /*
      IMPORTANT:
      The live preview has transform: scale(...)
      on its parent.

      We put the clone directly inside body so
      it has NO transformed parent.
    */

    clone.style.transform = "none";
    clone.style.transformOrigin = "top left";

    clone.style.width = "210mm";
    clone.style.minWidth = "210mm";

    clone.style.height = "297mm";
    clone.style.minHeight = "297mm";

    clone.style.maxHeight = "297mm";

    clone.style.margin = "0";

    clone.style.position = "fixed";

    clone.style.left = "-10000px";
    clone.style.top = "0";

    clone.style.zIndex = "-1";

    clone.style.background = "#ffffff";

    clone.style.overflow = "hidden";

    /*
      Append directly to body.
      This prevents the preview scale from
      affecting the PDF version.
    */

    document.body.appendChild(clone);


    /*
      =====================================================
      WAIT FOR BROWSER RENDER
      =====================================================
    */

    await new Promise((resolve) =>
      requestAnimationFrame(() => {
        requestAnimationFrame(resolve);
      })
    );


    /*
      =====================================================
      CAPTURE REAL A4 SIZE
      =====================================================
    */

    const canvas = await html2canvas(clone, {
      scale: 2,

      useCORS: true,

      backgroundColor: "#ffffff",

      logging: false,

      width: clone.scrollWidth,

      height: clone.scrollHeight,

      windowWidth: 794,

      windowHeight: 1123,
    });


    /*
      =====================================================
      CREATE A4 PDF
      =====================================================
    */

    const imageData = canvas.toDataURL(
      "image/png",
      1.0
    );


    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });


    const pageWidth =
      pdf.internal.pageSize.getWidth();

    const pageHeight =
      pdf.internal.pageSize.getHeight();


    /*
      Keep the exact A4 aspect ratio.
    */

    pdf.addImage(
      imageData,
      "PNG",
      0,
      0,
      pageWidth,
      pageHeight,
      undefined,
      "FAST"
    );


    pdf.save("resume-template-1.pdf");

  } catch (error) {

    console.error(
      "PDF generation failed:",
      error
    );

  } finally {

    /*
      Always remove temporary clone.
    */

    if (clone && clone.parentNode) {
      clone.parentNode.removeChild(clone);
    }

  }
};


  // =====================================================
  // RENDER
  // =====================================================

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
        "
      >

        <div>

          <h1
            className="
              text-2xl
              sm:text-3xl

              font-bold

              mb-2
            "
          >
            Resume Builder
          </h1>


          <p
            className="
              text-sm
              sm:text-base

              text-gray-400
            "
          >
            Build ATS friendly resume
            with live preview
          </p>

        </div>


        <div
          className="
            flex
            flex-col

            sm:flex-row

            gap-3
          "
        >

          <button
            type="button"

            className="
              text-base
              sm:text-lg

              font-bold

              text-amber-50

              px-6
              py-3

              rounded-xl

              hover:text-green-400
              hover:bg-gray-700

              cursor-pointer

              transition
            "
          >
            Templates
          </button>


          <button
            type="button"

            onClick={
              downloadPDF
            }

            className="
              text-base
              sm:text-lg

              font-bold

              text-amber-50

              bg-blue-600

              px-6
              py-3

              rounded-xl

              hover:bg-blue-500

              cursor-pointer

              transition
            "
          >
            Download PDF
          </button>

        </div>

      </div>


      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <div
        className="
          flex

          flex-col
          lg:flex-row

          gap-6

          mt-8
        "
      >

        {/* =================================================
            LEFT EDITOR
        ================================================= */}

        <div
          className="
            w-full

            lg:w-[580px]

            max-w-full

            h-fit

            border-2
            border-gray-700

            rounded-2xl

            overflow-hidden
          "
        >

          {/* TABS */}

          <div
            className="
              flex
              gap-6

              border-b
              border-gray-700

              h-14

              items-center

              px-5
            "
          >

            <div
              className="
                cursor-pointer

                text-green-400

                font-medium
              "
            >
              Content
            </div>


            <div
              className="
                cursor-pointer

                text-gray-400

                hover:text-green-400
              "
            >
              Design
            </div>

          </div>


          {/* FORM */}

          <div
            className="
              px-4
              sm:px-5

              pt-5
              pb-8
            "
          >

            {/* =================================================
                PERSONAL DETAILS
            ================================================= */}

            <SectionTitle>
              Personal Details
            </SectionTitle>


            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2

                gap-5
              "
            >

              <InputField
                label="Full Name"
                value={
                  resume.personalDetails.fullName
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "fullName",
                    e.target.value
                  )
                }
              />


              <InputField
                label="Title"
                value={
                  resume.personalDetails.title
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "title",
                    e.target.value
                  )
                }
              />


              <InputField
                label="Email"
                type="email"
                value={
                  resume.personalDetails.email
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "email",
                    e.target.value
                  )
                }
              />


              <InputField
                label="Phone No."
                type="tel"
                value={
                  resume.personalDetails.phone
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "phone",
                    e.target.value
                  )
                }
              />


              <InputField
                label="LinkedIn"
                value={
                  resume.personalDetails.linkedin
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "linkedin",
                    e.target.value
                  )
                }
              />


              <InputField
                label="GitHub"
                value={
                  resume.personalDetails.github
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "github",
                    e.target.value
                  )
                }
              />


              <InputField
                label="Portfolio"
                value={
                  resume.personalDetails.portfolio
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "portfolio",
                    e.target.value
                  )
                }
              />


              <InputField
                label="Location"
                value={
                  resume.personalDetails.location
                }
                onChange={(e) =>
                  updatePersonalDetail(
                    "location",
                    e.target.value
                  )
                }
              />

            </div>


            {/* =================================================
                PROFESSIONAL SUMMARY
            ================================================= */}

            <div className="mt-7">

              <div
                className="
                  flex
                  flex-col

                  sm:flex-row

                  sm:items-center
                  sm:justify-between

                  gap-2

                  mb-2
                "
              >

                <label
                  className="
                    text-lg

                    font-bold
                  "
                >
                  Professional Summary
                </label>


                <button
                  type="button"

                  className="
                    text-green-400

                    font-bold

                    text-sm

                    hover:text-green-300

                    flex
                    items-center

                    gap-2

                    cursor-pointer
                  "
                >

                  <Sparkles
                    size={18}
                  />

                  AI Generate

                </button>

              </div>


              <textarea
                value={
                  resume.professionalSummary
                }

                onChange={(e) =>
                  updateSummary(
                    e.target.value
                  )
                }

                placeholder="Write your professional summary..."

                className="
                  w-full

                  border
                  border-gray-700

                  bg-transparent

                  rounded

                  focus:border-green-400

                  outline-none

                  h-32

                  resize-none

                  p-3

                  focus:text-green-400
                "
              />

            </div>


            {/* =================================================
                EXPERIENCE
            ================================================= */}

            <BuilderSection
              title="Experience"
              onAdd={addExperience}
            >

              {resume.experience.map(
                (
                  experience,
                  index
                ) => (

                  <BuilderCard
                    key={
                      experience.id
                    }

                    title={`Experience ${index + 1}`}

                    canDelete={
                      resume.experience.length > 1
                    }

                    onDelete={() =>
                      removeExperience(
                        experience.id
                      )
                    }
                  >

                    <div
                      className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2

                        gap-4
                      "
                    >

                      <InputField
                        label="Role"
                        value={
                          experience.role
                        }
                        onChange={(e) =>
                          updateExperience(
                            experience.id,
                            "role",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Company"
                        value={
                          experience.company
                        }
                        onChange={(e) =>
                          updateExperience(
                            experience.id,
                            "company",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Duration"
                        value={
                          experience.duration
                        }
                        onChange={(e) =>
                          updateExperience(
                            experience.id,
                            "duration",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Location"
                        value={
                          experience.location
                        }
                        onChange={(e) =>
                          updateExperience(
                            experience.id,
                            "location",
                            e.target.value
                          )
                        }
                      />


                      <div
                        className="
                          sm:col-span-2
                        "
                      >

                        <TextAreaField
                          label="Description"
                          value={
                            experience.description
                          }
                          onChange={(e) =>
                            updateExperience(
                              experience.id,
                              "description",
                              e.target.value
                            )
                          }
                        />

                      </div>

                    </div>

                  </BuilderCard>

                )
              )}

            </BuilderSection>


            {/* =================================================
                EDUCATION
            ================================================= */}

            <BuilderSection
              title="Education"
              onAdd={addEducation}
            >

              {resume.education.map(
                (
                  education,
                  index
                ) => (

                  <BuilderCard
                    key={
                      education.id
                    }

                    title={`Education ${index + 1}`}

                    canDelete={
                      resume.education.length > 1
                    }

                    onDelete={() =>
                      removeEducation(
                        education.id
                      )
                    }
                  >

                    <div
                      className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2

                        gap-4
                      "
                    >

                      <InputField
                        label="Degree"
                        value={
                          education.degree
                        }
                        onChange={(e) =>
                          updateEducation(
                            education.id,
                            "degree",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Institution"
                        value={
                          education.institution
                        }
                        onChange={(e) =>
                          updateEducation(
                            education.id,
                            "institution",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Duration"
                        value={
                          education.duration
                        }
                        onChange={(e) =>
                          updateEducation(
                            education.id,
                            "duration",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="CGPA / Percentage"
                        value={
                          education.grade
                        }
                        onChange={(e) =>
                          updateEducation(
                            education.id,
                            "grade",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Location"
                        value={
                          education.location
                        }
                        onChange={(e) =>
                          updateEducation(
                            education.id,
                            "location",
                            e.target.value
                          )
                        }
                      />

                    </div>

                  </BuilderCard>

                )
              )}

            </BuilderSection>


            {/* =================================================
                PROJECTS
            ================================================= */}

            <BuilderSection
              title="Projects"
              onAdd={addProject}
            >

              {resume.projects.map(
                (
                  project,
                  index
                ) => (

                  <BuilderCard
                    key={
                      project.id
                    }

                    title={`Project ${index + 1}`}

                    canDelete={
                      resume.projects.length > 1
                    }

                    onDelete={() =>
                      removeProject(
                        project.id
                      )
                    }
                  >

                    <div
                      className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2

                        gap-4
                      "
                    >

                      <InputField
                        label="Project Name"
                        value={
                          project.name
                        }
                        onChange={(e) =>
                          updateProject(
                            project.id,
                            "name",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Duration"
                        value={
                          project.duration
                        }
                        onChange={(e) =>
                          updateProject(
                            project.id,
                            "duration",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Technologies"
                        value={
                          project.technologies
                        }
                        onChange={(e) =>
                          updateProject(
                            project.id,
                            "technologies",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Project Link"
                        value={
                          project.link
                        }
                        onChange={(e) =>
                          updateProject(
                            project.id,
                            "link",
                            e.target.value
                          )
                        }
                      />


                      <div
                        className="
                          sm:col-span-2
                        "
                      >

                        <TextAreaField
                          label="Project Description"
                          value={
                            project.description
                          }
                          onChange={(e) =>
                            updateProject(
                              project.id,
                              "description",
                              e.target.value
                            )
                          }
                        />

                      </div>

                    </div>

                  </BuilderCard>

                )
              )}

            </BuilderSection>


            {/* =================================================
                CERTIFICATES
            ================================================= */}

            <BuilderSection
              title="Certificates"
              onAdd={addCertificate}
            >

              {resume.certificates.map(
                (
                  certificate,
                  index
                ) => (

                  <BuilderCard
                    key={
                      certificate.id
                    }

                    title={`Certificate ${index + 1}`}

                    canDelete={
                      resume.certificates.length > 1
                    }

                    onDelete={() =>
                      removeCertificate(
                        certificate.id
                      )
                    }
                  >

                    <div
                      className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2

                        gap-4
                      "
                    >

                      <InputField
                        label="Certificate Name"
                        value={
                          certificate.name
                        }
                        onChange={(e) =>
                          updateCertificate(
                            certificate.id,
                            "name",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Issuing Organization"
                        value={
                          certificate.issuer
                        }
                        onChange={(e) =>
                          updateCertificate(
                            certificate.id,
                            "issuer",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Date"
                        value={
                          certificate.date
                        }
                        onChange={(e) =>
                          updateCertificate(
                            certificate.id,
                            "date",
                            e.target.value
                          )
                        }
                      />


                      <InputField
                        label="Certificate Link"
                        value={
                          certificate.link
                        }
                        onChange={(e) =>
                          updateCertificate(
                            certificate.id,
                            "link",
                            e.target.value
                          )
                        }
                      />

                    </div>

                  </BuilderCard>

                )
              )}

            </BuilderSection>


            {/* =================================================
                SKILLS
            ================================================= */}

            <div className="mt-8">

              <SectionTitle>
                Skills
              </SectionTitle>


              <SkillCategory
                title="Languages"
                category="languages"
                skills={
                  resume.skills.languages
                }
                addSkill={
                  addSkill
                }
                removeSkill={
                  removeSkill
                }
                updateSkill={
                  updateSkill
                }
              />


              <SkillCategory
                title="Framework / Libraries"
                category="frameworks"
                skills={
                  resume.skills.frameworks
                }
                addSkill={
                  addSkill
                }
                removeSkill={
                  removeSkill
                }
                updateSkill={
                  updateSkill
                }
              />


              <SkillCategory
                title="Tools"
                category="tools"
                skills={
                  resume.skills.tools
                }
                addSkill={
                  addSkill
                }
                removeSkill={
                  removeSkill
                }
                updateSkill={
                  updateSkill
                }
              />


              <SkillCategory
                title="Soft Skills"
                category="softSkills"
                skills={
                  resume.skills.softSkills
                }
                addSkill={
                  addSkill
                }
                removeSkill={
                  removeSkill
                }
                updateSkill={
                  updateSkill
                }
              />


              <SkillCategory
                title="Other Skills"
                category="other"
                skills={
                  resume.skills.other
                }
                addSkill={
                  addSkill
                }
                removeSkill={
                  removeSkill
                }
                updateSkill={
                  updateSkill
                }
              />

            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT LIVE PREVIEW
        ================================================= */}

{/* =================================================
    RIGHT LIVE PREVIEW
================================================= */}

<div
  className="
    hidden
    lg:flex

    flex-1
    min-w-0

    h-[calc(100vh-120px)]

    flex-col

    bg-[#151a2b]

    rounded-2xl

    border
    border-gray-700

    overflow-hidden
  "
>

  {/* =================================================
      PREVIEW HEADER
  ================================================= */}

  <div
    className="
      h-14
      shrink-0

      flex
      items-center
      justify-between

      px-5

      border-b
      border-gray-700

      bg-[#151a2b]
    "
  >

    {/* LEFT */}

    <div>

      <h2
        className="
          text-sm
          font-semibold
          text-gray-200
        "
      >
        Live Preview
      </h2>

      <p
        className="
          text-xs
          text-gray-500
          mt-0.5
        "
      >
        Template 1 · A4
      </p>

    </div>


    {/* RIGHT CONTROLS */}

    <div
      className="
        flex
        items-center
        gap-2
      "
    >

      {/* ZOOM OUT */}

      <button
        type="button"
        onClick={() =>
          setPreviewScale((prev) =>
            Math.max(
              0.5,
              Number(
                (prev - 0.1).toFixed(1)
              )
            )
          )
        }
        className="
          w-8
          h-8

          flex
          items-center
          justify-center

          rounded-lg

          border
          border-gray-700

          bg-[#0f1424]

          text-gray-300

          hover:bg-gray-700
          hover:text-white

          transition

          cursor-pointer
        "
        title="Zoom out"
      >
        −
      </button>


      {/* CURRENT ZOOM */}

      <button
        type="button"
        onClick={() =>
          setPreviewScale(1)
        }
        className="
          min-w-[58px]

          h-8

          px-2

          flex
          items-center
          justify-center

          rounded-lg

          border
          border-gray-700

          bg-[#0f1424]

          text-xs
          font-medium

          text-gray-300

          hover:bg-gray-700
          hover:text-white

          transition

          cursor-pointer
        "
        title="Actual size"
      >
        {Math.round(
          previewScale * 100
        )}%
      </button>


      {/* ZOOM IN */}

      <button
        type="button"
        onClick={() =>
          setPreviewScale((prev) =>
            Math.min(
              1.2,
              Number(
                (prev + 0.1).toFixed(1)
              )
            )
          )
        }
        className="
          w-8
          h-8

          flex
          items-center
          justify-center

          rounded-lg

          border
          border-gray-700

          bg-[#0f1424]

          text-gray-300

          hover:bg-gray-700
          hover:text-white

          transition

          cursor-pointer
        "
        title="Zoom in"
      >
        +
      </button>


      {/* LIVE */}

      <div
        className="
          ml-2

          flex
          items-center
          gap-2

          px-2.5
          py-1

          rounded-lg

          bg-green-400/10
        "
      >

        <span
          className="
            w-2
            h-2

            rounded-full

            bg-green-400
          "
        />

        <span
          className="
            text-xs

            font-medium

            text-green-400
          "
        >
          Live
        </span>

      </div>

    </div>

  </div>


  {/* =================================================
      PREVIEW AREA
  ================================================= */}

  <div
    ref={previewContainerRef}
    className="
      flex-1

      overflow-auto

      bg-[#0f1424]

      p-8
    "
  >

    {/* =================================================
        RESUME HOLDER

        This holder takes the scaled size of the
        resume so scrolling works correctly.
    ================================================= */}

    <div
      className="
        flex
        justify-center
        items-start

        min-w-max
      "
    >

      <div
        style={{
          width: `${A4_WIDTH * previewScale}px`,
          height: `${A4_HEIGHT * previewScale}px`,

          flexShrink: 0,
        }}
      >

        {/* =================================================
            ACTUAL A4 TEMPLATE

            Template itself always stays at 100%.
            Only this wrapper is scaled.
        ================================================= */}

        <div
          style={{
            width: `${A4_WIDTH}px`,
            height: `${A4_HEIGHT}px`,

            transform:
              `scale(${previewScale})`,

            transformOrigin:
              "top left",

            flexShrink: 0,
          }}
        >

          <Template1
            resume={resume}
          />

        </div>

      </div>

    </div>

  </div>

</div>

      </div>

    </div>

  );
};


// =====================================================
// SECTION TITLE
// =====================================================

const SectionTitle = ({
  children,
}) => {

  return (

    <h2
      className="
        text-base

        font-bold

        mb-4
      "
    >
      {children}
    </h2>

  );

};


// =====================================================
// BUILDER SECTION
// =====================================================

const BuilderSection = ({
  title,
  onAdd,
  children,
}) => {

  return (

    <div
      className="
        mt-8
      "
    >

      <div
        className="
          flex
          items-center
          justify-between

          mb-3
        "
      >

        <h2
          className="
            text-lg

            font-bold
          "
        >
          {title}
        </h2>


        <button
          type="button"

          onClick={
            onAdd
          }

          className="
            text-blue-400

            hover:text-green-300

            cursor-pointer

            transition
          "
        >

          <Plus
            size={25}
          />

        </button>

      </div>


      <div
        className="
          space-y-4
        "
      >

        {children}

      </div>

    </div>

  );

};


// =====================================================
// BUILDER CARD
// =====================================================

const BuilderCard = ({
  title,
  children,
  canDelete,
  onDelete,
}) => {

  return (

    <div
      className="
        border
        border-gray-700

        rounded-2xl

        p-4
      "
    >

      {/* CARD HEADER */}

      <div
        className="
          flex
          items-center
          justify-between

          mb-4
        "
      >

        <div
          className="
            flex
            items-center

            gap-2

            text-gray-400
          "
        >

          <Grip
            size={20}
            className="rotate-90"
          />


          <span
            className="
              text-sm
            "
          >
            {title}
          </span>

        </div>


        {canDelete && (

          <button
            type="button"

            onClick={
              onDelete
            }

            className="
              text-red-500

              hover:text-red-400

              cursor-pointer
            "
          >

            <Trash2
              size={19}
            />

          </button>

        )}

      </div>


      {children}

    </div>

  );

};


// =====================================================
// INPUT FIELD
// =====================================================

const InputField = ({
  label,
  type = "text",
  value,
  onChange,
}) => {

  return (

    <div
      className="
        flex
        flex-col
      "
    >

      <label
        className="
          text-sm

          text-gray-400

          font-serif

          mb-2
        "
      >
        {label}
      </label>


      <input
        type={type}

        value={
          value ?? ""
        }

        onChange={
          onChange
        }

        className="
          w-full

          h-9

          px-3

          border
          border-gray-700

          bg-transparent

          rounded

          outline-none

          focus:border-green-400

          focus:text-green-400

          transition
        "
      />

    </div>

  );

};


// =====================================================
// TEXT AREA FIELD
// =====================================================

const TextAreaField = ({
  label,
  value,
  onChange,
}) => {

  return (

    <div
      className="
        flex
        flex-col
      "
    >

      <label
        className="
          text-sm

          text-gray-400

          font-serif

          mb-2
        "
      >
        {label}
      </label>


      <textarea
        value={
          value ?? ""
        }

        onChange={
          onChange
        }

        className="
          w-full

          min-h-[100px]

          px-3
          py-2

          border
          border-gray-700

          bg-transparent

          rounded

          outline-none

          resize-y

          focus:border-green-400

          focus:text-green-400

          transition
        "
      />

    </div>

  );

};


// =====================================================
// SKILL CATEGORY
// =====================================================

const SkillCategory = ({
  title,
  category,
  skills,
  addSkill,
  removeSkill,
  updateSkill,
}) => {

  return (

    <div
      className="
        mb-6
      "
    >

      {/* CATEGORY HEADER */}

      <div
        className="
          flex
          items-center
          justify-between

          mb-3
        "
      >

        <label
          className="
            text-gray-400

            text-sm
          "
        >
          {title}
        </label>


        <button
          type="button"

          onClick={() =>
            addSkill(
              category
            )
          }

          className="
            text-blue-400

            font-bold

            text-2xl

            hover:text-green-300

            cursor-pointer
          "
        >

          <Plus
            size={23}
          />

        </button>

      </div>


      {/* SKILL LIST */}

      <div
        className="
          flex

          flex-wrap

          gap-2
        "
      >

        {skills.map(
          (
            skill,
            index
          ) => (

            <div
              key={
                index
              }

              className="
                flex
                items-center

                gap-2

                rounded-2xl

                bg-blue-900/10

                text-green-400

                border
                border-gray-500

                px-3
                py-1
              "
            >

              <input
                type="text"

                value={
                  skill ?? ""
                }

                onChange={(e) =>
                  updateSkill(
                    category,
                    index,
                    e.target.value
                  )
                }

                placeholder="Skill"

                className="
                  w-20

                  sm:w-24

                  bg-transparent

                  outline-none

                  text-green-400

                  placeholder:text-gray-600
                "
              />


              <button
                type="button"

                onClick={() =>
                  removeSkill(
                    category,
                    index
                  )
                }

                className="
                  text-gray-500

                  hover:text-red-400

                  cursor-pointer

                  text-sm
                "
              >
                ×
              </button>

            </div>

          )
        )}

      </div>

    </div>

  );

};


export default ResumeBuilder;