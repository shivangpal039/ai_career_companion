import React from "react";

const LiveResumePreview = ({ resume }) => {
  const {
    personalDetails,
    professionalSummary,
    experience,
    education,
    skills,
  } = resume;

  return (
    <div className="w-full bg-white text-black min-h-[1120px] p-8 sm:p-10">

      {/* ================= HEADER ================= */}

      <div className="border-b-2 border-black pb-4">

        <h1 className="text-3xl font-bold uppercase">
          {personalDetails.fullName || "Your Name"}
        </h1>

        <p className="text-lg text-gray-700 mt-1">
          {personalDetails.title || "Your Professional Title"}
        </p>


        {/* CONTACT */}

        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-600">

          {personalDetails.email && (
            <span>{personalDetails.email}</span>
          )}

          {personalDetails.phone && (
            <span>{personalDetails.phone}</span>
          )}

          {personalDetails.linkedin && (
            <span>{personalDetails.linkedin}</span>
          )}

          {personalDetails.github && (
            <span>{personalDetails.github}</span>
          )}

        </div>

      </div>


      {/* ================= SUMMARY ================= */}

      {professionalSummary && (
        <section className="mt-5">

          <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
            Professional Summary
          </h2>

          <p className="text-sm leading-6 mt-2 text-gray-800">
            {professionalSummary}
          </p>

        </section>
      )}


      {/* ================= EXPERIENCE ================= */}

      {experience.some(
        (item) =>
          item.role ||
          item.company ||
          item.duration
      ) && (

        <section className="mt-5">

          <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
            Experience
          </h2>


          <div className="mt-3 space-y-4">

            {experience.map(
              (item) => (

                (item.role ||
                  item.company ||
                  item.duration) && (

                  <div key={item.id}>

                    <div className="flex justify-between gap-4">

                      <div>

                        <h3 className="font-bold text-base">
                          {item.role}
                        </h3>

                        <p className="text-sm text-gray-700">
                          {item.company}
                        </p>

                      </div>


                      <span className="text-sm text-gray-600 whitespace-nowrap">
                        {item.duration}
                      </span>

                    </div>

                  </div>

                )
              )
            )}

          </div>

        </section>

      )}


      {/* ================= EDUCATION ================= */}

      {education.some(
        (item) =>
          item.degree ||
          item.institution ||
          item.duration ||
          item.grade
      ) && (

        <section className="mt-5">

          <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
            Education
          </h2>


          <div className="mt-3 space-y-4">

            {education.map(
              (item) => (

                (item.degree ||
                  item.institution ||
                  item.duration ||
                  item.grade) && (

                  <div key={item.id}>

                    <div className="flex justify-between gap-4">

                      <div>

                        <h3 className="font-bold text-base">
                          {item.degree}
                        </h3>

                        <p className="text-sm text-gray-700">
                          {item.institution}
                        </p>

                        {item.grade && (
                          <p className="text-sm text-gray-600">
                            {item.grade}
                          </p>
                        )}

                      </div>


                      <span className="text-sm text-gray-600 whitespace-nowrap">
                        {item.duration}
                      </span>

                    </div>

                  </div>

                )
              )
            )}

          </div>

        </section>

      )}


      {/* ================= SKILLS ================= */}

      {(skills.languages.length > 0 ||
        skills.frameworks.length > 0 ||
        skills.tools.length > 0) && (

        <section className="mt-5">

          <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
            Skills
          </h2>


          <div className="mt-3 space-y-2 text-sm">

            {skills.languages.filter(Boolean).length >
              0 && (

              <div>

                <span className="font-bold">
                  Languages:
                </span>{" "}

                {skills.languages
                  .filter(Boolean)
                  .join(", ")}

              </div>

            )}


            {skills.frameworks.filter(Boolean).length >
              0 && (

              <div>

                <span className="font-bold">
                  Frameworks / Libraries:
                </span>{" "}

                {skills.frameworks
                  .filter(Boolean)
                  .join(", ")}

              </div>

            )}


            {skills.tools.filter(Boolean).length >
              0 && (

              <div>

                <span className="font-bold">
                  Tools:
                </span>{" "}

                {skills.tools
                  .filter(Boolean)
                  .join(", ")}

              </div>

            )}

          </div>

        </section>

      )}

    </div>
  );
};

export default LiveResumePreview;