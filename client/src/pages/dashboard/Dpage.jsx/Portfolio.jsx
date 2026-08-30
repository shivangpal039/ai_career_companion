import React, { useState } from "react";

const Portfolio = () => {

  // =====================================================
  // PROFILE DATA
  // =====================================================

  const [profile, setProfile] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    about: "",
    github: "",
    linkedin: "",
    portfolio: "",
  });


  // =====================================================
  // SKILLS
  // =====================================================

  const [skills, setSkills] = useState([
    "React",
    "JavaScript",
    "Node.js",
    "MongoDB",
  ]);


  // =====================================================
  // PROJECTS
  // =====================================================

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "",
      description: "",
      technologies: "",
      link: "",
    },
  ]);


  // =====================================================
  // EDUCATION
  // =====================================================

  const [education, setEducation] = useState([
    {
      id: 1,
      degree: "",
      institution: "",
      duration: "",
      grade: "",
    },
  ]);


  // =====================================================
  // EXPERIENCE
  // =====================================================

  const [experience, setExperience] = useState([
    {
      id: 1,
      role: "",
      company: "",
      duration: "",
      description: "",
    },
  ]);


  // =====================================================
  // CERTIFICATES
  // =====================================================

  const [certificates, setCertificates] = useState([
    {
      id: 1,
      name: "",
      issuer: "",
      date: "",
      link: "",
    },
  ]);


  // =====================================================
  // EDIT PROFILE
  // =====================================================

  const [editingProfile, setEditingProfile] = useState(false);


  // =====================================================
  // UPDATE PROFILE
  // =====================================================

  const updateProfile = (field, value) => {

    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));

  };


  // =====================================================
  // ADD SKILL
  // =====================================================

  const addSkill = () => {

    setSkills((prev) => [
      ...prev,
      "",
    ]);

  };


  // =====================================================
  // UPDATE SKILL
  // =====================================================

  const updateSkill = (index, value) => {

    setSkills((prev) =>
      prev.map((skill, i) =>
        i === index
          ? value
          : skill
      )
    );

  };


  // =====================================================
  // REMOVE SKILL
  // =====================================================

  const removeSkill = (index) => {

    setSkills((prev) =>
      prev.filter(
        (_, i) => i !== index
      )
    );

  };


  // =====================================================
  // ADD PROJECT
  // =====================================================

  const addProject = () => {

    setProjects((prev) => [
      ...prev,
      {
        id:
          Date.now() +
          Math.random(),

        name: "",
        description: "",
        technologies: "",
        link: "",
      },
    ]);

  };


  // =====================================================
  // UPDATE PROJECT
  // =====================================================

  const updateProject = (
    id,
    field,
    value
  ) => {

    setProjects((prev) =>
      prev.map((project) =>
        project.id === id
          ? {
              ...project,
              [field]: value,
            }
          : project
      )
    );

  };


  // =====================================================
  // REMOVE PROJECT
  // =====================================================

  const removeProject = (id) => {

    setProjects((prev) =>
      prev.filter(
        (project) =>
          project.id !== id
      )
    );

  };


  // =====================================================
  // ADD EDUCATION
  // =====================================================

  const addEducation = () => {

    setEducation((prev) => [
      ...prev,
      {
        id:
          Date.now() +
          Math.random(),

        degree: "",
        institution: "",
        duration: "",
        grade: "",
      },
    ]);

  };


  // =====================================================
  // UPDATE EDUCATION
  // =====================================================

  const updateEducation = (
    id,
    field,
    value
  ) => {

    setEducation((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );

  };


  // =====================================================
  // REMOVE EDUCATION
  // =====================================================

  const removeEducation = (id) => {

    setEducation((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );

  };


  // =====================================================
  // ADD EXPERIENCE
  // =====================================================

  const addExperience = () => {

    setExperience((prev) => [
      ...prev,
      {
        id:
          Date.now() +
          Math.random(),

        role: "",
        company: "",
        duration: "",
        description: "",
      },
    ]);

  };


  // =====================================================
  // UPDATE EXPERIENCE
  // =====================================================

  const updateExperience = (
    id,
    field,
    value
  ) => {

    setExperience((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );

  };


  // =====================================================
  // REMOVE EXPERIENCE
  // =====================================================

  const removeExperience = (id) => {

    setExperience((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );

  };


  // =====================================================
  // ADD CERTIFICATE
  // =====================================================

  const addCertificate = () => {

    setCertificates((prev) => [
      ...prev,
      {
        id:
          Date.now() +
          Math.random(),

        name: "",
        issuer: "",
        date: "",
        link: "",
      },
    ]);

  };


  // =====================================================
  // UPDATE CERTIFICATE
  // =====================================================

  const updateCertificate = (
    id,
    field,
    value
  ) => {

    setCertificates((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );

  };


  // =====================================================
  // REMOVE CERTIFICATE
  // =====================================================

  const removeCertificate = (id) => {

    setCertificates((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );

  };


  // =====================================================
  // SAVE PROFILE
  // =====================================================

  const saveProfile = () => {

    localStorage.setItem(
      "studentPortfolio",
      JSON.stringify({
        profile,
        skills,
        projects,
        education,
        experience,
        certificates,
      })
    );

    setEditingProfile(false);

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

          <p
            className="
              text-sm
              text-green-400
              font-medium
            "
          >
            Professional Profile
          </p>


          <h1
            className="
              text-2xl
              sm:text-3xl

              font-bold

              mt-1
            "
          >
            My Portfolio
          </h1>


          <p
            className="
              text-sm

              text-gray-400

              mt-2
            "
          >
            Create your professional profile and showcase your
            skills, projects and achievements.
          </p>

        </div>


        <div
          className="
            flex
            flex-wrap
            gap-3
          "
        >

          <button
            type="button"

            onClick={() =>
              setEditingProfile(
                !editingProfile
              )
            }

            className="
              px-5
              py-2.5

              rounded-xl

              border
              border-gray-700

              bg-[#151a2b]

              text-gray-300

              hover:bg-gray-700

              transition

              cursor-pointer
            "
          >
            {editingProfile
              ? "Close Editor"
              : "Edit Profile"}
          </button>


          <button
            type="button"

            onClick={saveProfile}

            className="
              px-5
              py-2.5

              rounded-xl

              bg-blue-600

              text-white

              font-semibold

              hover:bg-blue-500

              transition

              cursor-pointer
            "
          >
            Save Portfolio
          </button>

        </div>

      </div>


      {/* =================================================
          PROFILE CARD
      ================================================= */}

      <div
        className="
          mt-8

          border
          border-gray-700

          rounded-2xl

          bg-[#151a2b]

          p-6
        "
      >

        <div
          className="
            flex
            flex-col
            md:flex-row

            md:items-center

            gap-6
          "
        >

          {/* PROFILE IMAGE */}

          <div
            className="
              w-24
              h-24

              rounded-full

              bg-blue-600

              flex
              items-center
              justify-center

              text-3xl

              font-bold

              text-white

              shrink-0
            "
          >

            {profile.name
              ? profile.name
                  .charAt(0)
                  .toUpperCase()
              : "S"}

          </div>


          {/* PROFILE INFORMATION */}

          <div className="flex-1">

            <h2
              className="
                text-2xl
                font-bold
              "
            >
              {profile.name ||
                "Your Name"}
            </h2>


            <p
              className="
                text-green-400
                mt-1
              "
            >
              {profile.title ||
                "Your Professional Title"}
            </p>


            <p
              className="
                text-sm
                text-gray-400

                mt-3

                max-w-2xl
              "
            >
              {profile.about ||
                "Add a professional summary about yourself to introduce your profile to recruiters."}
            </p>


            <div
              className="
                flex
                flex-wrap

                gap-3

                mt-4
              "
            >

              {profile.location && (

                <span
                  className="
                    px-3
                    py-1.5

                    rounded-lg

                    bg-[#0f1424]

                    border
                    border-gray-700

                    text-sm
                    text-gray-300
                  "
                >
                  {profile.location}
                </span>

              )}


              <span
                className="
                  px-3
                  py-1.5

                  rounded-lg

                  bg-[#0f1424]

                  border
                  border-gray-700

                  text-sm
                  text-gray-300
                "
              >
                Student
              </span>


              <span
                className="
                  px-3
                  py-1.5

                  rounded-lg

                  bg-[#0f1424]

                  border
                  border-gray-700

                  text-sm
                  text-gray-300
                "
              >
                Open to Opportunities
              </span>

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          PROFILE EDITOR
      ================================================= */}

      {editingProfile && (

        <div
          className="
            mt-6

            border
            border-gray-700

            rounded-2xl

            bg-[#151a2b]

            p-6
          "
        >

          <div className="mb-5">

            <h2
              className="
                text-xl
                font-bold
              "
            >
              Edit Profile
            </h2>

            <p
              className="
                text-sm
                text-gray-400

                mt-1
              "
            >
              Add the information recruiters should see.
            </p>

          </div>


          <div
            className="
              grid

              grid-cols-1
              md:grid-cols-2

              gap-5
            "
          >

            <InputField
              label="Full Name"
              value={profile.name}
              onChange={(e) =>
                updateProfile(
                  "name",
                  e.target.value
                )
              }
            />


            <InputField
              label="Professional Title"
              value={profile.title}
              onChange={(e) =>
                updateProfile(
                  "title",
                  e.target.value
                )
              }
            />


            <InputField
              label="Email"
              type="email"
              value={profile.email}
              onChange={(e) =>
                updateProfile(
                  "email",
                  e.target.value
                )
              }
            />


            <InputField
              label="Phone"
              value={profile.phone}
              onChange={(e) =>
                updateProfile(
                  "phone",
                  e.target.value
                )
              }
            />


            <InputField
              label="Location"
              value={profile.location}
              onChange={(e) =>
                updateProfile(
                  "location",
                  e.target.value
                )
              }
            />


            <InputField
              label="GitHub"
              value={profile.github}
              onChange={(e) =>
                updateProfile(
                  "github",
                  e.target.value
                )
              }
            />


            <InputField
              label="LinkedIn"
              value={profile.linkedin}
              onChange={(e) =>
                updateProfile(
                  "linkedin",
                  e.target.value
                )
              }
            />


            <InputField
              label="Portfolio Website"
              value={profile.portfolio}
              onChange={(e) =>
                updateProfile(
                  "portfolio",
                  e.target.value
                )
              }
            />

          </div>


          <div className="mt-5">

            <TextAreaField
              label="About Me"
              value={profile.about}
              onChange={(e) =>
                updateProfile(
                  "about",
                  e.target.value
                )
              }
            />

          </div>


          <button
            type="button"

            onClick={saveProfile}

            className="
              mt-5

              px-6
              py-3

              rounded-xl

              bg-blue-600

              text-white

              font-semibold

              hover:bg-blue-500

              transition

              cursor-pointer
            "
          >
            Save Profile
          </button>

        </div>

      )}


      {/* =================================================
          STATS
      ================================================= */}

      <div
        className="
          grid

          grid-cols-2
          lg:grid-cols-4

          gap-4

          mt-6
        "
      >

        <StatCard
          value={projects.length}
          label="Projects"
        />

        <StatCard
          value={skills.length}
          label="Skills"
        />

        <StatCard
          value={certificates.length}
          label="Certificates"
        />

        <StatCard
          value="Student"
          label="Profile Type"
        />

      </div>


      {/* =================================================
          ABOUT + CONTACT
      ================================================= */}

      <div
        className="
          grid

          grid-cols-1
          xl:grid-cols-3

          gap-6

          mt-6
        "
      >

        <div
          className="
            xl:col-span-2

            border
            border-gray-700

            rounded-2xl

            bg-[#151a2b]

            p-6
          "
        >

          <h2
            className="
              text-xl
              font-bold
            "
          >
            About Me
          </h2>


          <p
            className="
              text-gray-400

              text-sm

              leading-7

              mt-4
            "
          >
            {profile.about ||
              "Your professional introduction will appear here after you add it from the profile editor."}
          </p>

        </div>


        {/* CONTACT */}

        <div
          className="
            border
            border-gray-700

            rounded-2xl

            bg-[#151a2b]

            p-6
          "
        >

          <h2
            className="
              text-xl
              font-bold
            "
          >
            Contact
          </h2>


          <div className="mt-5 space-y-4">

            <ContactItem
              label="Email"
              value={
                profile.email ||
                "Not added"
              }
            />


            <ContactItem
              label="Phone"
              value={
                profile.phone ||
                "Not added"
              }
            />


            <ContactItem
              label="Location"
              value={
                profile.location ||
                "Not added"
              }
            />

          </div>

        </div>

      </div>


      {/* =================================================
          SKILLS
      ================================================= */}

      <div
        className="
          mt-6

          border
          border-gray-700

          rounded-2xl

          bg-[#151a2b]

          p-6
        "
      >

        <SectionHeader
          title="Skills"
          description="Technologies and professional skills"
          buttonText="+ Add Skill"
          onClick={addSkill}
        />


        <div
          className="
            flex
            flex-wrap

            gap-3

            mt-6
          "
        >

          {skills.map(
            (skill, index) => (

              <div
                key={index}

                className="
                  flex
                  items-center
                  gap-2

                  px-3
                  py-2

                  rounded-xl

                  bg-blue-900/10

                  border
                  border-gray-600
                "
              >

                <input
                  value={skill}
                  onChange={(e) =>
                    updateSkill(
                      index,
                      e.target.value
                    )
                  }

                  placeholder="Skill"

                  className="
                    w-24

                    bg-transparent

                    outline-none

                    text-green-400

                    text-sm
                  "
                />


                <button
                  type="button"

                  onClick={() =>
                    removeSkill(index)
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


      {/* =================================================
          EXPERIENCE
      ================================================= */}

      <PortfolioSection
        title="Experience"
        description="Add internships, jobs and professional experience."
        addText="+ Add Experience"
        onAdd={addExperience}
      >

        {experience.map(
          (item, index) => (

            <EditableCard
              key={item.id}

              title={`Experience ${index + 1}`}

              onDelete={() =>
                removeExperience(
                  item.id
                )
              }
            >

              <div
                className="
                  grid

                  grid-cols-1
                  md:grid-cols-2

                  gap-4
                "
              >

                <InputField
                  label="Role"
                  value={item.role}
                  onChange={(e) =>
                    updateExperience(
                      item.id,
                      "role",
                      e.target.value
                    )
                  }
                />


                <InputField
                  label="Company"
                  value={item.company}
                  onChange={(e) =>
                    updateExperience(
                      item.id,
                      "company",
                      e.target.value
                    )
                  }
                />


                <InputField
                  label="Duration"
                  value={item.duration}
                  onChange={(e) =>
                    updateExperience(
                      item.id,
                      "duration",
                      e.target.value
                    )
                  }
                />


                <TextAreaField
                  label="Description"
                  value={
                    item.description
                  }
                  onChange={(e) =>
                    updateExperience(
                      item.id,
                      "description",
                      e.target.value
                    )
                  }
                />

              </div>

            </EditableCard>

          )
        )}

      </PortfolioSection>


      {/* =================================================
          EDUCATION
      ================================================= */}

      <PortfolioSection
        title="Education"
        description="Add your academic qualifications."
        addText="+ Add Education"
        onAdd={addEducation}
      >

        {education.map(
          (item, index) => (

            <EditableCard
              key={item.id}

              title={`Education ${index + 1}`}

              onDelete={() =>
                removeEducation(
                  item.id
                )
              }
            >

              <div
                className="
                  grid

                  grid-cols-1
                  md:grid-cols-2

                  gap-4
                "
              >

                <InputField
                  label="Degree"
                  value={item.degree}
                  onChange={(e) =>
                    updateEducation(
                      item.id,
                      "degree",
                      e.target.value
                    )
                  }
                />


                <InputField
                  label="Institution"
                  value={
                    item.institution
                  }
                  onChange={(e) =>
                    updateEducation(
                      item.id,
                      "institution",
                      e.target.value
                    )
                  }
                />


                <InputField
                  label="Duration"
                  value={
                    item.duration
                  }
                  onChange={(e) =>
                    updateEducation(
                      item.id,
                      "duration",
                      e.target.value
                    )
                  }
                />


                <InputField
                  label="CGPA / Percentage"
                  value={item.grade}
                  onChange={(e) =>
                    updateEducation(
                      item.id,
                      "grade",
                      e.target.value
                    )
                  }
                />

              </div>

            </EditableCard>

          )
        )}

      </PortfolioSection>


      {/* =================================================
          PROJECTS
      ================================================= */}

      <PortfolioSection
        title="Projects"
        description="Showcase your best development and AI projects."
        addText="+ Add Project"
        onAdd={addProject}
      >

        <div
          className="
            grid

            grid-cols-1
            md:grid-cols-2

            gap-5
          "
        >

          {projects.map(
            (project) => (

              <EditableCard
                key={project.id}

                title={
                  project.name ||
                  "New Project"
                }

                onDelete={() =>
                  removeProject(
                    project.id
                  )
                }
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


                <div className="mt-4">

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

                </div>


                <div className="mt-4">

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

                </div>


                <div className="mt-4">

                  <TextAreaField
                    label="Description"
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

              </EditableCard>

            )
          )}

        </div>

      </PortfolioSection>


      {/* =================================================
          CERTIFICATES
      ================================================= */}

      <PortfolioSection
        title="Certificates"
        description="Add certifications and achievements."
        addText="+ Add Certificate"
        onAdd={addCertificate}
      >

        {certificates.map(
          (certificate, index) => (

            <EditableCard
              key={certificate.id}

              title={
                certificate.name ||
                `Certificate ${index + 1}`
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
                  md:grid-cols-2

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

            </EditableCard>

          )
        )}

      </PortfolioSection>


      {/* =================================================
          PROFESSIONAL LINKS
      ================================================= */}

      <div
        className="
          mt-6

          border
          border-gray-700

          rounded-2xl

          bg-[#151a2b]

          p-6
        "
      >

        <h2
          className="
            text-xl
            font-bold
          "
        >
          Professional Links
        </h2>


        <div
          className="
            grid

            grid-cols-1
            md:grid-cols-3

            gap-4

            mt-5
          "
        >

          <SocialLink
            name="GitHub"
            value={
              profile.github ||
              "Not added"
            }
          />


          <SocialLink
            name="LinkedIn"
            value={
              profile.linkedin ||
              "Not added"
            }
          />


          <SocialLink
            name="Portfolio"
            value={
              profile.portfolio ||
              "Not added"
            }
          />

        </div>

      </div>


      {/* =================================================
          FINAL SAVE
      ================================================= */}

      <div
        className="
          mt-8

          flex
          justify-end

          pb-8
        "
      >

        <button
          type="button"

          onClick={saveProfile}

          className="
            px-7
            py-3

            rounded-xl

            bg-blue-600

            text-white

            font-semibold

            hover:bg-blue-500

            transition

            cursor-pointer
          "
        >
          Save Portfolio
        </button>

      </div>

    </div>

  );
};


/* =====================================================
   INPUT FIELD
===================================================== */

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

        value={value ?? ""}

        onChange={onChange}

        className="
          w-full

          h-10

          px-3

          border
          border-gray-700

          bg-transparent

          rounded

          outline-none

          text-amber-50

          focus:border-green-400

          focus:text-green-400

          transition
        "
      />

    </div>

  );
};


/* =====================================================
   TEXT AREA
===================================================== */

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
        value={value ?? ""}

        onChange={onChange}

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

          text-amber-50

          focus:border-green-400

          focus:text-green-400

          transition
        "
      />

    </div>

  );
};


/* =====================================================
   STAT CARD
===================================================== */

const StatCard = ({
  value,
  label,
}) => {

  return (

    <div
      className="
        border
        border-gray-700

        rounded-2xl

        bg-[#151a2b]

        p-5
      "
    >

      <p
        className="
          text-2xl

          font-bold

          text-green-400
        "
      >
        {value}
      </p>


      <p
        className="
          text-sm

          text-gray-400

          mt-1
        "
      >
        {label}
      </p>

    </div>

  );
};


/* =====================================================
   CONTACT
===================================================== */

const ContactItem = ({
  label,
  value,
}) => {

  return (

    <div>

      <p
        className="
          text-xs

          text-gray-500

          uppercase
        "
      >
        {label}
      </p>


      <p
        className="
          text-sm

          text-gray-300

          mt-1

          break-all
        "
      >
        {value}
      </p>

    </div>

  );
};


/* =====================================================
   SECTION HEADER
===================================================== */

const SectionHeader = ({
  title,
  description,
  buttonText,
  onClick,
}) => {

  return (

    <div
      className="
        flex

        flex-col
        sm:flex-row

        sm:items-center
        sm:justify-between

        gap-4
      "
    >

      <div>

        <h2
          className="
            text-xl
            font-bold
          "
        >
          {title}
        </h2>


        <p
          className="
            text-sm

            text-gray-400

            mt-1
          "
        >
          {description}
        </p>

      </div>


      <button
        type="button"

        onClick={onClick}

        className="
          px-4
          py-2

          rounded-lg

          border
          border-gray-700

          text-sm

          text-gray-300

          hover:bg-gray-700

          hover:text-green-400

          transition

          cursor-pointer
        "
      >
        {buttonText}
      </button>

    </div>

  );
};


/* =====================================================
   PORTFOLIO SECTION
===================================================== */

const PortfolioSection = ({
  title,
  description,
  addText,
  onAdd,
  children,
}) => {

  return (

    <div
      className="
        mt-6

        border
        border-gray-700

        rounded-2xl

        bg-[#151a2b]

        p-6
      "
    >

      <SectionHeader
        title={title}
        description={description}
        buttonText={addText}
        onClick={onAdd}
      />


      <div className="mt-6 space-y-4">

        {children}

      </div>

    </div>

  );
};


/* =====================================================
   EDITABLE CARD
===================================================== */

const EditableCard = ({
  title,
  children,
  onDelete,
}) => {

  return (

    <div
      className="
        border
        border-gray-700

        rounded-2xl

        p-5
      "
    >

      <div
        className="
          flex
          items-center
          justify-between

          gap-3

          mb-5
        "
      >

        <h3
          className="
            text-sm

            font-semibold

            text-gray-300
          "
        >
          {title}
        </h3>


        <button
          type="button"

          onClick={onDelete}

          className="
            text-sm

            text-red-500

            hover:text-red-400

            cursor-pointer
          "
        >
          Remove
        </button>

      </div>


      {children}

    </div>

  );
};


/* =====================================================
   SOCIAL LINK
===================================================== */

const SocialLink = ({
  name,
  value,
}) => {

  return (

    <div
      className="
        border
        border-gray-700

        rounded-xl

        bg-[#0f1424]

        p-4
      "
    >

      <p
        className="
          text-sm

          font-semibold

          text-green-400
        "
      >
        {name}
      </p>


      <p
        className="
          text-sm

          text-gray-400

          mt-2

          break-all
        "
      >
        {value}
      </p>

    </div>

  );
};


export default Portfolio;