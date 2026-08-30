import React from "react";

const Template3 = ({ resume }) => {
  if (!resume) return null;

  // =====================================================
  // SAFE DATA
  // =====================================================

  const personalDetails = resume.personalDetails || {};

  const professionalSummary =
    resume.professionalSummary || "";

  const experience = Array.isArray(resume.experience)
    ? resume.experience
    : [];

  const education = Array.isArray(resume.education)
    ? resume.education
    : [];

  const projects = Array.isArray(resume.projects)
    ? resume.projects
    : [];

  const certificates = Array.isArray(resume.certificates)
    ? resume.certificates
    : [];

  const skills = resume.skills || {};

  const languages = Array.isArray(skills.languages)
    ? skills.languages
    : [];

  const frameworks = Array.isArray(skills.frameworks)
    ? skills.frameworks
    : [];

  const tools = Array.isArray(skills.tools)
    ? skills.tools
    : [];

  const softSkills = Array.isArray(skills.softSkills)
    ? skills.softSkills
    : [];

  const otherSkills = Array.isArray(skills.other)
    ? skills.other
    : [];


  // =====================================================
  // HELPERS
  // =====================================================

  const hasValue = (value) =>
    typeof value === "string" &&
    value.trim().length > 0;


  const cleanArray = (items) =>
    items.filter((item) => hasValue(item));


  const getProjectDescription = (project) => {
    if (hasValue(project.description)) {
      return project.description;
    }

    if (Array.isArray(project.description)) {
      return project.description.join(" ");
    }

    return "";
  };


  const getCertificateName = (certificate) => {
    return (
      certificate.name ||
      certificate.title ||
      certificate.certificate ||
      ""
    );
  };


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div
      id="resume-template-2"
      className="template-2-a4"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="template-2-header">

        <h1>
          {hasValue(personalDetails.fullName)
            ? personalDetails.fullName
            : "DANIEL GALLEGO"}
        </h1>


        <h2>
          {hasValue(personalDetails.title)
            ? personalDetails.title
            : "UX DESIGNER"}
        </h2>


        <div className="template-2-contact">

          {hasValue(personalDetails.phone) && (
            <span>
              <span className="contact-icon">
                ☎
              </span>

              {personalDetails.phone}
            </span>
          )}


          {hasValue(personalDetails.email) && (
            <span>
              <span className="contact-icon">
                ✉
              </span>

              {personalDetails.email}
            </span>
          )}


          {hasValue(personalDetails.linkedin) && (
            <span>
              <span className="contact-icon">
                ●
              </span>

              {personalDetails.linkedin}
            </span>
          )}


          {hasValue(personalDetails.github) && (
            <span>
              <span className="contact-icon">
                ●
              </span>

              {personalDetails.github}
            </span>
          )}

        </div>

      </header>


      {/* =================================================
          ABOUT ME
      ================================================= */}

      <section className="template-2-section">

        <h3>
          ABOUT ME
        </h3>


        <p className="template-2-summary">

          {hasValue(professionalSummary)
            ? professionalSummary
            : "Your professional summary will appear here."}

        </p>

      </section>


      {/* =================================================
          EDUCATION
      ================================================= */}

      {education.length > 0 && (
        <section className="template-2-section">

          <h3>
            EDUCATION
          </h3>


          {education.map((item, index) => {

            const validEducation =
              hasValue(item.degree) ||
              hasValue(item.institution) ||
              hasValue(item.duration) ||
              hasValue(item.grade);


            if (!validEducation) {
              return null;
            }


            return (
              <div
                className="template-2-education"
                key={item.id || index}
              >

                <div className="template-2-item-top">

                  <div className="template-2-item-main">

                    <h4>
                      {hasValue(item.degree)
                        ? item.degree
                        : "Degree / Course"}
                    </h4>


                    {hasValue(item.institution) && (
                      <div className="template-2-institution">
                        {item.institution}
                      </div>
                    )}

                  </div>


                  {hasValue(item.duration) && (
                    <strong className="template-2-duration">
                      {item.duration}
                    </strong>
                  )}

                </div>


                {hasValue(item.grade) && (
                  <div className="template-2-bullet">
                    {item.grade}
                  </div>
                )}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          PROFESSIONAL EXPERIENCE
      ================================================= */}

      {experience.length > 0 && (
        <section className="template-2-section">

          <h3>
            PROFESSIONAL EXPERIENCE
          </h3>


          {experience.map((item, index) => {

            const validExperience =
              hasValue(item.role) ||
              hasValue(item.company) ||
              hasValue(item.duration) ||
              hasValue(item.description);


            if (!validExperience) {
              return null;
            }


            return (
              <div
                className="template-2-experience"
                key={item.id || index}
              >

                <div className="template-2-item-top">

                  <div className="template-2-item-main">

                    <h4>

                      {hasValue(item.role)
                        ? item.role
                        : "Job Role"}

                      {hasValue(item.company) &&
                        `, ${item.company}`}

                    </h4>

                  </div>


                  {hasValue(item.duration) && (
                    <strong className="template-2-duration">
                      {item.duration}
                    </strong>
                  )}

                </div>


                {Array.isArray(item.description) ? (

                  <ul className="template-2-bullets">

                    {item.description
                      .filter(hasValue)
                      .map((description, i) => (
                        <li key={i}>
                          {description}
                        </li>
                      ))}

                  </ul>

                ) : hasValue(item.description) ? (

                  <ul className="template-2-bullets">

                    <li>
                      {item.description}
                    </li>

                  </ul>

                ) : null}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          PROJECTS
      ================================================= */}

      {projects.length > 0 && (
        <section className="template-2-section">

          <h3>
            PROJECTS
          </h3>


          {projects.map((project, index) => {

            const projectName =
              project.name ||
              project.title ||
              project.projectName ||
              "";

            const description =
              getProjectDescription(project);


            const technologies =
              Array.isArray(project.technologies)
                ? project.technologies
                : Array.isArray(project.techStack)
                  ? project.techStack
                  : [];


            if (
              !hasValue(projectName) &&
              !hasValue(description) &&
              technologies.length === 0
            ) {
              return null;
            }


            return (
              <div
                className="template-2-project"
                key={project.id || index}
              >

                <h4>
                  {hasValue(projectName)
                    ? projectName
                    : "Project"}
                </h4>


                {hasValue(description) && (
                  <ul className="template-2-bullets">

                    <li>
                      {description}
                    </li>

                  </ul>
                )}


                {technologies.length > 0 && (
                  <div className="template-2-project-tech">

                    <strong>
                      Technologies:
                    </strong>{" "}

                    {technologies
                      .filter(hasValue)
                      .join(", ")}

                  </div>
                )}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          TECHNICAL SKILLS
      ================================================= */}

      <section className="template-2-section">

        <h3>
          TECHNICAL SKILLS
        </h3>


        <div className="template-2-skills-grid">

          {/* COLUMN 1 */}

          <div>

            {cleanArray(languages).map(
              (skill, index) => (
                <div
                  className="template-2-skill"
                  key={`language-${index}`}
                >
                  {skill}
                </div>
              )
            )}

            {cleanArray(softSkills).map(
              (skill, index) => (
                <div
                  className="template-2-skill"
                  key={`soft-${index}`}
                >
                  {skill}
                </div>
              )
            )}

          </div>


          {/* COLUMN 2 */}

          <div>

            {cleanArray(frameworks).map(
              (skill, index) => (
                <div
                  className="template-2-skill"
                  key={`framework-${index}`}
                >
                  {skill}
                </div>
              )
            )}

          </div>


          {/* COLUMN 3 */}

          <div>

            {cleanArray(tools).map(
              (skill, index) => (
                <div
                  className="template-2-skill"
                  key={`tool-${index}`}
                >
                  {skill}
                </div>
              )
            )}

            {cleanArray(otherSkills).map(
              (skill, index) => (
                <div
                  className="template-2-skill"
                  key={`other-${index}`}
                >
                  {skill}
                </div>
              )
            )}

          </div>

        </div>

      </section>


      {/* =================================================
          CERTIFICATES
      ================================================= */}

      {certificates.length > 0 && (
        <section className="template-2-section">

          <h3>
            CERTIFICATIONS
          </h3>


          <ul className="template-2-bullets">

            {certificates.map(
              (certificate, index) => {

                const name =
                  getCertificateName(
                    certificate
                  );

                const issuer =
                  certificate.issuer ||
                  certificate.organization ||
                  certificate.company ||
                  "";

                const date =
                  certificate.date ||
                  certificate.duration ||
                  certificate.year ||
                  "";


                if (
                  !hasValue(name) &&
                  !hasValue(issuer)
                ) {
                  return null;
                }


                return (
                  <li
                    key={
                      certificate.id ||
                      index
                    }
                  >

                    <strong>
                      {name}
                    </strong>

                    {hasValue(issuer) &&
                      ` — ${issuer}`}

                    {hasValue(date) &&
                      ` (${date})`}

                  </li>
                );
              }
            )}

          </ul>

        </section>
      )}


      {/* =================================================
          ADDITIONAL INFORMATION
      ================================================= */}

      {(languages.length > 0 ||
        certificates.length > 0 ||
        softSkills.length > 0 ||
        otherSkills.length > 0) && (

        <section className="template-2-section">

          <h3>
            ADDITIONAL INFORMATION
          </h3>


          <ul className="template-2-additional">

            {cleanArray(languages).length > 0 && (
              <li>

                <strong>
                  Languages:
                </strong>{" "}

                {cleanArray(languages).join(", ")}

              </li>
            )}


            {cleanArray(softSkills).length > 0 && (
              <li>

                <strong>
                  Soft Skills:
                </strong>{" "}

                {cleanArray(softSkills).join(", ")}

              </li>
            )}


            {cleanArray(otherSkills).length > 0 && (
              <li>

                <strong>
                  Other Skills:
                </strong>{" "}

                {cleanArray(otherSkills).join(", ")}

              </li>
            )}

          </ul>

        </section>

      )}


      {/* =================================================
          TEMPLATE 2 CSS
      ================================================= */}

      <style>{`

        /* =================================================
           A4
        ================================================= */

        #resume-template-2.template-2-a4 {

          width: 210mm;
          min-width: 210mm;

          height: 297mm;
          min-height: 297mm;
          max-height: 297mm;

          box-sizing: border-box;

          background: #ffffff;
          color: #111111;

          margin: 0 auto;

          padding: 13mm 12.5mm;

          overflow: hidden;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 10.5px;

          line-height: 1.45;

        }


        /* =================================================
           HEADER
        ================================================= */

        #resume-template-2 .template-2-header {

          text-align: center;

          margin-bottom: 20px;

          padding-bottom: 14px;

          border-bottom:
            1px solid #555555;

        }


        #resume-template-2 .template-2-header h1 {

          margin: 0;

          font-size: 27px;

          line-height: 1.1;

          font-weight: 800;

          letter-spacing: 0.2px;

          color: #080808;

        }


        #resume-template-2 .template-2-header h2 {

          margin: 5px 0 15px;

          font-size: 15px;

          line-height: 1.15;

          font-weight: 700;

          color: #111111;

        }


        /* =================================================
           CONTACT
        ================================================= */

        #resume-template-2 .template-2-contact {

          display: flex;

          justify-content:
            space-between;

          align-items: center;

          gap: 20px;

          width: 100%;

          font-size: 9.8px;

          color: #111111;

        }


        #resume-template-2
        .template-2-contact span {

          display: flex;

          align-items: center;

          gap: 5px;

          white-space: nowrap;

        }


        #resume-template-2
        .template-2-contact .contact-icon {

          font-size: 11px;

          font-weight: 700;

          display: inline;

        }


        /* =================================================
           SECTIONS
        ================================================= */

        #resume-template-2 .template-2-section {

          margin-bottom: 17px;

          break-inside: avoid;

        }


        #resume-template-2
        .template-2-section h3 {

          margin: 0 0 9px;

          padding: 0;

          font-size: 12.5px;

          line-height: 1.15;

          font-weight: 800;

          letter-spacing: 1.2px;

          color: #111111;

        }


        /* =================================================
           ABOUT
        ================================================= */

        #resume-template-2
        .template-2-summary {

          margin: 0;

          font-size: 10.4px;

          line-height: 1.5;

          text-align: justify;

          color: #222222;

        }


        /* =================================================
           ITEM TOP
        ================================================= */

        #resume-template-2
        .template-2-item-top {

          display: flex;

          align-items: flex-start;

          justify-content:
            space-between;

          gap: 20px;

        }


        #resume-template-2
        .template-2-item-main {

          flex: 1;

          min-width: 0;

        }


        #resume-template-2
        .template-2-item-main h4 {

          margin: 0;

          padding: 0;

          font-size: 10.7px;

          line-height: 1.35;

          font-weight: 700;

          color: #111111;

        }


        #resume-template-2
        .template-2-duration {

          flex-shrink: 0;

          min-width: 125px;

          text-align: left;

          font-size: 10.5px;

          line-height: 1.35;

          font-weight: 700;

          color: #111111;

        }


        /* =================================================
           EDUCATION
        ================================================= */

        #resume-template-2
        .template-2-education {

          margin-bottom: 13px;

          break-inside: avoid;

        }


        #resume-template-2
        .template-2-institution {

          margin-top: 3px;

          font-size: 10.2px;

          color: #333333;

        }


        #resume-template-2
        .template-2-bullet {

          position: relative;

          margin-top: 3px;

          margin-left: 11px;

          font-size: 10.2px;

          color: #222222;

        }


        #resume-template-2
        .template-2-bullet::before {

          content: "•";

          position: absolute;

          left: -10px;

          top: 0;

        }


        /* =================================================
           EXPERIENCE
        ================================================= */

        #resume-template-2
        .template-2-experience {

          margin-bottom: 13px;

          break-inside: avoid;

        }


        #resume-template-2
        .template-2-bullets {

          margin: 4px 0 0 0;

          padding-left: 20px;

          color: #222222;

        }


        #resume-template-2
        .template-2-bullets li {

          margin: 2px 0;

          padding-left: 1px;

          font-size: 10.2px;

          line-height: 1.42;

        }


        /* =================================================
           PROJECTS
        ================================================= */

        #resume-template-2
        .template-2-project {

          margin-bottom: 11px;

          break-inside: avoid;

        }


        #resume-template-2
        .template-2-project h4 {

          margin: 0;

          font-size: 10.7px;

          font-weight: 700;

        }


        #resume-template-2
        .template-2-project-tech {

          margin-top: 3px;

          font-size: 9.8px;

          color: #333333;

        }


        /* =================================================
           TECHNICAL SKILLS
        ================================================= */

        #resume-template-2
        .template-2-skills-grid {

          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          column-gap: 30px;

          row-gap: 2px;

        }


        #resume-template-2
        .template-2-skill {

          font-size: 10.2px;

          line-height: 1.5;

          color: #222222;

        }


        /* =================================================
           CERTIFICATIONS
        ================================================= */

        #resume-template-2
        .template-2-section
        .template-2-additional {

          margin: 0;

          padding-left: 20px;

        }


        #resume-template-2
        .template-2-additional li {

          margin-bottom: 3px;

          font-size: 10.2px;

          line-height: 1.45;

        }


        /* =================================================
           PRINT
        ================================================= */

        @page {

          size: A4;

          margin: 0;

        }


        @media print {

          html,
          body {

            margin: 0;

            padding: 0;

            width: 210mm;

            height: 297mm;

            background:
              #ffffff;

          }


          #resume-template-2.template-2-a4 {

            width: 210mm;

            min-width: 210mm;

            height: 297mm;

            min-height: 297mm;

            max-height: 297mm;

            margin: 0;

            padding:
              13mm 12.5mm;

            overflow: hidden;

          }

        }

      `}</style>

    </div>
  );
};


export default Template3;