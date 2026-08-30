import React from "react";

const Template2 = ({ resume }) => {
  if (!resume) return null;

  // =====================================================
  // SAFE DATA
  // =====================================================

  const personalDetails =
    resume.personalDetails || {};

  const professionalSummary =
    resume.professionalSummary || "";

  const experience =
    Array.isArray(resume.experience)
      ? resume.experience
      : [];

  const education =
    Array.isArray(resume.education)
      ? resume.education
      : [];

  const projects =
    Array.isArray(resume.projects)
      ? resume.projects
      : [];

  const certificates =
    Array.isArray(resume.certificates)
      ? resume.certificates
      : [];

  const skills =
    resume.skills || {};

  const languages =
    Array.isArray(skills.languages)
      ? skills.languages
      : [];

  const frameworks =
    Array.isArray(skills.frameworks)
      ? skills.frameworks
      : [];

  const tools =
    Array.isArray(skills.tools)
      ? skills.tools
      : [];

  const softSkills =
    Array.isArray(skills.softSkills)
      ? skills.softSkills
      : [];

  const otherSkills =
    Array.isArray(skills.other)
      ? skills.other
      : [];


  // =====================================================
  // HELPERS
  // =====================================================

  const hasValue = (value) => {
    return (
      typeof value === "string" &&
      value.trim().length > 0
    );
  };


  const cleanSkills = (items) => {
    return items.filter((item) =>
      hasValue(item)
    );
  };


  const hasExperienceContent = (item) => {
    return (
      hasValue(item?.role) ||
      hasValue(item?.company) ||
      hasValue(item?.duration) ||
      hasValue(item?.description)
    );
  };


  const hasEducationContent = (item) => {
    return (
      hasValue(item?.degree) ||
      hasValue(item?.institution) ||
      hasValue(item?.duration) ||
      hasValue(item?.grade) ||
      hasValue(item?.description)
    );
  };


  const hasProjectContent = (item) => {
    return (
      hasValue(item?.name) ||
      hasValue(item?.description) ||
      hasValue(item?.technologies) ||
      hasValue(item?.link)
    );
  };


  const hasCertificateContent = (item) => {
    return (
      hasValue(item?.name) ||
      hasValue(item?.issuer) ||
      hasValue(item?.date) ||
      hasValue(item?.link)
    );
  };


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div
      id="resume-template-2"
      className="resume2-a4"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="resume2-header">

        <h1>
          {hasValue(
            personalDetails.fullName
          )
            ? personalDetails.fullName
            : "DANIEL GALLEGO"}
        </h1>


        <h2>
          {hasValue(
            personalDetails.title
          )
            ? personalDetails.title
            : "UX DESIGNER"}
        </h2>


        <div className="resume2-contact">

          {hasValue(
            personalDetails.phone
          ) && (
            <span>
              {personalDetails.phone}
            </span>
          )}


          {hasValue(
            personalDetails.email
          ) && (
            <span>
              {personalDetails.email}
            </span>
          )}


          {hasValue(
            personalDetails.linkedin
          ) && (
            <span>
              {personalDetails.linkedin}
            </span>
          )}


          {hasValue(
            personalDetails.github
          ) && (
            <span>
              {personalDetails.github}
            </span>
          )}

        </div>

      </header>


      {/* =================================================
          SUMMARY
      ================================================= */}

      {hasValue(
        professionalSummary
      ) && (

        <section className="resume2-section">

          <SectionTitle>
            SUMMARY
          </SectionTitle>


          <p className="resume2-summary">

            {professionalSummary}

          </p>

        </section>

      )}


      {/* =================================================
          TECHNICAL SKILLS
      ================================================= */}

      {(cleanSkills(languages).length > 0 ||
        cleanSkills(frameworks).length > 0 ||
        cleanSkills(tools).length > 0 ||
        cleanSkills(softSkills).length > 0 ||
        cleanSkills(otherSkills).length > 0) && (

        <section className="resume2-section">

          <SectionTitle>
            TECHNICAL SKILLS
          </SectionTitle>


          <div className="resume2-skills-grid">

            {cleanSkills(
              languages
            ).map(
              (skill, index) => (
                <div
                  key={`language-${index}`}
                  className="resume2-skill"
                >
                  {skill}
                </div>
              )
            )}


            {cleanSkills(
              frameworks
            ).map(
              (skill, index) => (
                <div
                  key={`framework-${index}`}
                  className="resume2-skill"
                >
                  {skill}
                </div>
              )
            )}


            {cleanSkills(
              tools
            ).map(
              (skill, index) => (
                <div
                  key={`tool-${index}`}
                  className="resume2-skill"
                >
                  {skill}
                </div>
              )
            )}


            {cleanSkills(
              softSkills
            ).map(
              (skill, index) => (
                <div
                  key={`soft-${index}`}
                  className="resume2-skill"
                >
                  {skill}
                </div>
              )
            )}


            {cleanSkills(
              otherSkills
            ).map(
              (skill, index) => (
                <div
                  key={`other-${index}`}
                  className="resume2-skill"
                >
                  {skill}
                </div>
              )
            )}

          </div>

        </section>

      )}


      {/* =================================================
          PROFESSIONAL EXPERIENCE
      ================================================= */}

      {experience.some(
        hasExperienceContent
      ) && (

        <section className="resume2-section">

          <SectionTitle>
            PROFESSIONAL EXPERIENCE
          </SectionTitle>


          {experience.map(
            (item, index) => {

              if (
                !hasExperienceContent(
                  item
                )
              ) {
                return null;
              }


              return (
                <div
                  className="resume2-experience"
                  key={
                    item.id || index
                  }
                >

                  <div className="resume2-entry-header">

                    <div className="resume2-entry-title">

                      {hasValue(
                        item.role
                      ) && (
                        <strong>
                          {item.role}
                        </strong>
                      )}


                      {hasValue(
                        item.company
                      ) && (
                        <strong>
                          {hasValue(
                            item.role
                          )
                            ? `, ${item.company}`
                            : item.company}
                        </strong>
                      )}

                    </div>


                    {hasValue(
                      item.duration
                    ) && (
                      <strong className="resume2-duration">
                        {item.duration}
                      </strong>
                    )}

                  </div>


                  {hasValue(
                    item.description
                  ) && (

                    <div className="resume2-description">

                      {item.description
                        .split("\n")
                        .filter(
                          (line) =>
                            line.trim()
                        )
                        .map(
                          (
                            line,
                            bulletIndex
                          ) => (

                            <div
                              className="resume2-bullet"
                              key={
                                bulletIndex
                              }
                            >

                              <span>
                                •
                              </span>

                              <span>
                                {line.replace(
                                  /^[-•]\s*/,
                                  ""
                                )}
                              </span>

                            </div>

                          )
                        )}

                    </div>

                  )}

                </div>
              );

            }
          )}

        </section>

      )}


      {/* =================================================
          PROJECTS
      ================================================= */}

      {projects.some(
        hasProjectContent
      ) && (

        <section className="resume2-section">

          <SectionTitle>
            PROJECTS
          </SectionTitle>


          {projects.map(
            (project, index) => {

              if (
                !hasProjectContent(
                  project
                )
              ) {
                return null;
              }


              return (

                <div
                  className="resume2-project"
                  key={
                    project.id ||
                    index
                  }
                >

                  <div className="resume2-entry-header">

                    <div className="resume2-entry-title">

                      <strong>
                        {hasValue(
                          project.name
                        )
                          ? project.name
                          : "Project"}
                      </strong>

                    </div>


                    {hasValue(
                      project.link
                    ) && (

                      <span className="resume2-duration">

                        {project.link}

                      </span>

                    )}

                  </div>


                  {hasValue(
                    project.description
                  ) && (

                    <div className="resume2-project-description">

                      <div className="resume2-bullet">

                        <span>
                          •
                        </span>

                        <span>
                          {project.description}
                        </span>

                      </div>

                    </div>

                  )}


                  {hasValue(
                    project.technologies
                  ) && (

                    <div className="resume2-project-tech">

                      <strong>
                        Technologies:
                      </strong>

                      {" "}

                      {project.technologies}

                    </div>

                  )}

                </div>

              );

            }
          )}

        </section>

      )}


      {/* =================================================
          EDUCATION
      ================================================= */}

      {education.some(
        hasEducationContent
      ) && (

        <section className="resume2-section">

          <SectionTitle>
            EDUCATION
          </SectionTitle>


          {education.map(
            (item, index) => {

              if (
                !hasEducationContent(
                  item
                )
              ) {
                return null;
              }


              return (

                <div
                  className="resume2-education"
                  key={
                    item.id ||
                    index
                  }
                >

                  <div className="resume2-entry-header">

                    <div className="resume2-entry-title">

                      {hasValue(
                        item.degree
                      ) && (
                        <strong>
                          {item.degree}
                        </strong>
                      )}

                    </div>


                    {hasValue(
                      item.duration
                    ) && (

                      <strong className="resume2-duration">

                        {item.duration}

                      </strong>

                    )}

                  </div>


                  {hasValue(
                    item.institution
                  ) && (

                    <div className="resume2-institution">

                      {item.institution}

                    </div>

                  )}


                  {hasValue(
                    item.grade
                  ) && (

                    <div className="resume2-bullet">

                      <span>
                        •
                      </span>

                      <span>
                        {item.grade}
                      </span>

                    </div>

                  )}


                  {hasValue(
                    item.description
                  ) && (

                    <div className="resume2-bullet">

                      <span>
                        •
                      </span>

                      <span>
                        {item.description}
                      </span>

                    </div>

                  )}

                </div>

              );

            }
          )}

        </section>

      )}


      {/* =================================================
          CERTIFICATIONS
      ================================================= */}

      {certificates.some(
        hasCertificateContent
      ) && (

        <section className="resume2-section">

          <SectionTitle>
            CERTIFICATIONS
          </SectionTitle>


          {certificates.map(
            (certificate, index) => {

              if (
                !hasCertificateContent(
                  certificate
                )
              ) {
                return null;
              }


              return (

                <div
                  className="resume2-certificate"
                  key={
                    certificate.id ||
                    index
                  }
                >

                  <div className="resume2-entry-header">

                    <div>

                      {hasValue(
                        certificate.name
                      ) && (

                        <strong>
                          {certificate.name}
                        </strong>

                      )}


                      {hasValue(
                        certificate.issuer
                      ) && (

                        <div className="resume2-institution">

                          {certificate.issuer}

                        </div>

                      )}

                    </div>


                    {hasValue(
                      certificate.date
                    ) && (

                      <strong className="resume2-duration">

                        {certificate.date}

                      </strong>

                    )}

                  </div>

                </div>

              );

            }
          )}

        </section>

      )}


      {/* =================================================
          ADDITIONAL INFORMATION
      ================================================= */}

      {(cleanSkills(
        languages
      ).length > 0 ||
        certificates.some(
          hasCertificateContent
        ) ||
        cleanSkills(
          softSkills
        ).length > 0 ||
        cleanSkills(
          otherSkills
        ).length > 0) && (

        <section className="resume2-section">

          <SectionTitle>
            ADDITIONAL INFORMATION
          </SectionTitle>


          <div className="resume2-additional">

            {cleanSkills(
              languages
            ).length > 0 && (

              <div className="resume2-additional-row">

                <strong>
                  Languages:
                </strong>

                <span>

                  {cleanSkills(
                    languages
                  ).join(", ")}

                </span>

              </div>

            )}


            {certificates.some(
              hasCertificateContent
            ) && (

              <div className="resume2-additional-row">

                <strong>
                  Certifications:
                </strong>

                <span>

                  {certificates
                    .filter(
                      hasCertificateContent
                    )
                    .map(
                      (certificate) =>
                        certificate.name
                    )
                    .filter(Boolean)
                    .join(", ")}

                </span>

              </div>

            )}


            {cleanSkills(
              softSkills
            ).length > 0 && (

              <div className="resume2-additional-row">

                <strong>
                  Soft Skills:
                </strong>

                <span>

                  {cleanSkills(
                    softSkills
                  ).join(", ")}

                </span>

              </div>

            )}


            {cleanSkills(
              otherSkills
            ).length > 0 && (

              <div className="resume2-additional-row">

                <strong>
                  Other:
                </strong>

                <span>

                  {cleanSkills(
                    otherSkills
                  ).join(", ")}

                </span>

              </div>

            )}

          </div>

        </section>

      )}


      {/* =================================================
          CSS
      ================================================= */}

      <style>{`

        /* ================================================
           A4
        ================================================ */

        #resume-template-2.resume2-a4 {

          width: 210mm;

          min-width: 210mm;

          min-height: 297mm;

          height: auto;

          box-sizing: border-box;

          background: #ffffff;

          color: #292929;

          padding:
            17mm
            12mm
            16mm
            12mm;

          margin: 0 auto;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 10.5px;

          line-height: 1.42;

          overflow: visible;

        }


        /* ================================================
           HEADER
        ================================================ */

        #resume-template-2 .resume2-header {

          margin-bottom: 15px;

        }


        #resume-template-2 .resume2-header h1 {

          margin: 0;

          font-size: 27px;

          line-height: 1.1;

          font-weight: 800;

          letter-spacing: 0.3px;

          color: #363640;

          text-transform: uppercase;

        }


        #resume-template-2 .resume2-header h2 {

          margin:
            5px
            0
            7px;

          font-size: 15px;

          line-height: 1.15;

          font-weight: 700;

          color: #222222;

          text-transform: uppercase;

        }


        #resume-template-2 .resume2-contact {

          display: flex;

          flex-wrap: wrap;

          gap: 0;

          font-size: 9.5px;

          line-height: 1.3;

          color: #282828;

        }


        #resume-template-2 .resume2-contact span:not(:last-child)::after {

          content: " | ";

          margin:
            0
            5px;

        }


        /* ================================================
           SECTION
        ================================================ */

        #resume-template-2 .resume2-section {

          margin-bottom: 15px;

          break-inside: avoid;

        }


        /* ================================================
           ROUNDED SECTION HEADER
        ================================================ */

        #resume-template-2 .resume2-section-title {

          width: 100%;

          box-sizing: border-box;

          background: #d9d9d9;

          color: #3f3f4a;

          border-radius: 20px;

          padding:
            6px
            14px
            5px;

          margin:
            0
            0
            7px;

          font-size: 12px;

          line-height: 1.1;

          font-weight: 700;

          font-style: italic;

          letter-spacing: 0.2px;

        }


        /* ================================================
           SUMMARY
        ================================================ */

        #resume-template-2 .resume2-summary {

          margin: 0;

          padding: 0 2px;

          font-size: 10.5px;

          line-height: 1.48;

          text-align: justify;

          color: #303030;

        }


        /* ================================================
           SKILLS
        ================================================ */

        #resume-template-2 .resume2-skills-grid {

          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          column-gap: 35px;

          row-gap: 4px;

          padding:
            0
            2px;

        }


        #resume-template-2 .resume2-skill {

          font-size: 10px;

          line-height: 1.35;

          color: #252525;

        }


        /* ================================================
           ENTRY HEADER
        ================================================ */

        #resume-template-2 .resume2-entry-header {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

          padding:
            0
            2px;

        }


        #resume-template-2 .resume2-entry-title {

          flex: 1;

          min-width: 0;

          font-size: 10.5px;

          line-height: 1.3;

        }


        #resume-template-2 .resume2-entry-title strong {

          font-weight: 700;

          color: #282828;

        }


        #resume-template-2 .resume2-duration {

          flex-shrink: 0;

          min-width: 100px;

          text-align: left;

          font-size: 10px;

          line-height: 1.3;

          color: #292929;

        }


        /* ================================================
           EXPERIENCE
        ================================================ */

        #resume-template-2 .resume2-experience {

          margin-bottom: 9px;

          break-inside: avoid;

        }


        #resume-template-2 .resume2-description {

          margin-top: 3px;

          padding-left: 5px;

        }


        #resume-template-2 .resume2-bullet {

          display: grid;

          grid-template-columns:
            10px
            1fr;

          column-gap: 1px;

          font-size: 10px;

          line-height: 1.4;

          color: #303030;

        }


        #resume-template-2 .resume2-bullet > span:first-child {

          font-weight: 700;

        }


        /* ================================================
           PROJECTS
        ================================================ */

        #resume-template-2 .resume2-project {

          margin-bottom: 9px;

          break-inside: avoid;

        }


        #resume-template-2 .resume2-project-description {

          margin-top: 3px;

        }


        #resume-template-2 .resume2-project-tech {

          margin:
            3px
            0
            0
            13px;

          font-size: 9.5px;

          color: #444444;

        }


        /* ================================================
           EDUCATION
        ================================================ */

        #resume-template-2 .resume2-education {

          margin-bottom: 9px;

          break-inside: avoid;

        }


        #resume-template-2 .resume2-institution {

          margin:
            2px
            0
            2px;

          padding-left: 2px;

          font-size: 10px;

          line-height: 1.35;

          color: #303030;

        }


        /* ================================================
           CERTIFICATES
        ================================================ */

        #resume-template-2 .resume2-certificate {

          margin-bottom: 8px;

          break-inside: avoid;

        }


        /* ================================================
           ADDITIONAL INFORMATION
        ================================================ */

        #resume-template-2 .resume2-additional {

          display: flex;

          flex-direction: column;

          gap: 3px;

          padding:
            0
            2px;

        }


        #resume-template-2 .resume2-additional-row {

          display: grid;

          grid-template-columns:
            auto
            1fr;

          column-gap: 4px;

          font-size: 10px;

          line-height: 1.4;

          color: #303030;

        }


        #resume-template-2 .resume2-additional-row strong {

          font-weight: 700;

          color: #222222;

        }


        /* ================================================
           PRINT
        ================================================ */

        @page {

          size: A4;

          margin: 0;

        }


        @media print {

          html,
          body {

            margin: 0;

            padding: 0;

            background: #ffffff;

          }


          #resume-template-2.resume2-a4 {

            width: 210mm;

            min-width: 210mm;

            min-height: 297mm;

            margin: 0;

            padding:
              17mm
              12mm
              16mm
              12mm;

          }

        }

      `}</style>

    </div>
  );
};


// =====================================================
// SECTION TITLE
// =====================================================

const SectionTitle = ({ children }) => {

  return (

    <h3 className="resume2-section-title">
      {children}
    </h3>

  );

};


export default Template2;