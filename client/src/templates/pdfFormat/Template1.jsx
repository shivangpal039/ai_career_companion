import React from "react";

const Template1 = ({ resume }) => {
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

  const other = Array.isArray(skills.other)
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


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div
      id="resume-template-1"
      className="resume-a4"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="resume-header">

        <h1>
          {hasValue(personalDetails.fullName)
            ? personalDetails.fullName
            : "Your Name"}
        </h1>

        <h2>
          {hasValue(personalDetails.title)
            ? personalDetails.title
            : "Professional Title"}
        </h2>

        <div className="contact-info">

          {hasValue(personalDetails.email) && (
            <span>
              {personalDetails.email}
            </span>
          )}

          {hasValue(personalDetails.phone) && (
            <span>
              {personalDetails.phone}
            </span>
          )}

          {hasValue(personalDetails.linkedin) && (
            <span>
              {personalDetails.linkedin}
            </span>
          )}

          {hasValue(personalDetails.github) && (
            <span>
              {personalDetails.github}
            </span>
          )}

        </div>

      </header>


      {/* =================================================
          PROFESSIONAL SUMMARY
      ================================================= */}

      {hasValue(professionalSummary) && (
        <section className="resume-section">

          <h3>
            PROFESSIONAL SUMMARY
          </h3>

          <p className="summary">
            {professionalSummary}
          </p>

        </section>
      )}


      {/* =================================================
          EXPERIENCE
      ================================================= */}

      {experience.some(
        (item) =>
          hasValue(item.role) ||
          hasValue(item.company) ||
          hasValue(item.duration) ||
          hasValue(item.description)
      ) && (

        <section className="resume-section">

          <h3>
            EXPERIENCE
          </h3>

          {experience.map((item, index) => {

            const hasExperience =
              hasValue(item.role) ||
              hasValue(item.company) ||
              hasValue(item.duration) ||
              hasValue(item.description);

            if (!hasExperience) {
              return null;
            }

            return (
              <div
                className="experience-item"
                key={item.id || index}
              >

                <div className="experience-top">

                  <div className="experience-main">

                    {hasValue(item.role) && (
                      <h4>
                        {item.role}
                      </h4>
                    )}

                    {hasValue(item.company) && (
                      <div className="company">
                        {item.company}
                      </div>
                    )}

                  </div>

                  {hasValue(item.duration) && (
                    <span className="duration">
                      {item.duration}
                    </span>
                  )}

                </div>

                {hasValue(item.description) && (
                  <p className="item-description">
                    {item.description}
                  </p>
                )}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          EDUCATION
      ================================================= */}

      {education.some(
        (item) =>
          hasValue(item.degree) ||
          hasValue(item.institution) ||
          hasValue(item.duration) ||
          hasValue(item.grade)
      ) && (

        <section className="resume-section">

          <h3>
            EDUCATION
          </h3>

          {education.map((item, index) => {

            const hasEducation =
              hasValue(item.degree) ||
              hasValue(item.institution) ||
              hasValue(item.duration) ||
              hasValue(item.grade);

            if (!hasEducation) {
              return null;
            }

            return (
              <div
                className="education-item"
                key={item.id || index}
              >

                <div className="education-top">

                  <div>

                    {hasValue(item.degree) && (
                      <h4>
                        {item.degree}
                      </h4>
                    )}

                    {hasValue(item.institution) && (
                      <div className="institution">
                        {item.institution}
                      </div>
                    )}

                  </div>

                  {hasValue(item.duration) && (
                    <span className="duration">
                      {item.duration}
                    </span>
                  )}

                </div>

                {hasValue(item.grade) && (
                  <div className="grade">
                    {item.grade}
                  </div>
                )}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          PROJECTS
      ================================================= */}

      {projects.some(
        (item) =>
          hasValue(item.name) ||
          hasValue(item.title) ||
          hasValue(item.description) ||
          hasValue(item.technologies) ||
          hasValue(item.link) ||
          hasValue(item.github)
      ) && (

        <section className="resume-section">

          <h3>
            PROJECTS
          </h3>

          {projects.map((item, index) => {

            const projectName =
              hasValue(item.name)
                ? item.name
                : item.title;

            const hasProject =
              hasValue(projectName) ||
              hasValue(item.description) ||
              hasValue(item.technologies) ||
              hasValue(item.link) ||
              hasValue(item.github);

            if (!hasProject) {
              return null;
            }

            return (
              <div
                className="project-item"
                key={item.id || index}
              >

                <div className="project-top">

                  <div className="project-main">

                    {hasValue(projectName) && (
                      <h4>
                        {projectName}
                      </h4>
                    )}

                    {hasValue(item.technologies) && (
                      <div className="project-technologies">
                        {item.technologies}
                      </div>
                    )}

                  </div>

                  {hasValue(item.link) && (
                    <span className="project-link">
                      {item.link}
                    </span>
                  )}

                </div>

                {hasValue(item.github) && (
                  <div className="project-github">
                    {item.github}
                  </div>
                )}

                {hasValue(item.description) && (
                  <p className="item-description">
                    {item.description}
                  </p>
                )}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          CERTIFICATIONS
      ================================================= */}

      {certificates.some(
        (item) =>
          hasValue(item.name) ||
          hasValue(item.title) ||
          hasValue(item.issuer) ||
          hasValue(item.organization) ||
          hasValue(item.date) ||
          hasValue(item.duration) ||
          hasValue(item.link)
      ) && (

        <section className="resume-section">

          <h3>
            CERTIFICATIONS
          </h3>

          {certificates.map((item, index) => {

            const certificateName =
              hasValue(item.name)
                ? item.name
                : item.title;

            const issuer =
              hasValue(item.issuer)
                ? item.issuer
                : item.organization;

            const certificateDate =
              hasValue(item.date)
                ? item.date
                : item.duration;

            const hasCertificate =
              hasValue(certificateName) ||
              hasValue(issuer) ||
              hasValue(certificateDate) ||
              hasValue(item.link);

            if (!hasCertificate) {
              return null;
            }

            return (
              <div
                className="certificate-item"
                key={item.id || index}
              >

                <div className="certificate-top">

                  <div>

                    {hasValue(certificateName) && (
                      <h4>
                        {certificateName}
                      </h4>
                    )}

                    {hasValue(issuer) && (
                      <div className="certificate-issuer">
                        {issuer}
                      </div>
                    )}

                  </div>

                  {hasValue(certificateDate) && (
                    <span className="duration">
                      {certificateDate}
                    </span>
                  )}

                </div>

                {hasValue(item.link) && (
                  <div className="certificate-link">
                    {item.link}
                  </div>
                )}

              </div>
            );
          })}

        </section>
      )}


      {/* =================================================
          SKILLS
      ================================================= */}

      {(
        cleanSkills(languages).length > 0 ||
        cleanSkills(frameworks).length > 0 ||
        cleanSkills(tools).length > 0 ||
        cleanSkills(softSkills).length > 0 ||
        cleanSkills(other).length > 0
      ) && (

        <section className="resume-section">

          <h3>
            SKILLS
          </h3>

          <div className="skills-container">

            {/* LANGUAGES */}

            {cleanSkills(languages).length > 0 && (
              <div className="skill-row">

                <strong>
                  Languages:
                </strong>

                <span>
                  {cleanSkills(languages).join(", ")}
                </span>

              </div>
            )}


            {/* FRAMEWORKS */}

            {cleanSkills(frameworks).length > 0 && (
              <div className="skill-row">

                <strong>
                  Frameworks / Libraries:
                </strong>

                <span>
                  {cleanSkills(frameworks).join(", ")}
                </span>

              </div>
            )}


            {/* TOOLS */}

            {cleanSkills(tools).length > 0 && (
              <div className="skill-row">

                <strong>
                  Tools:
                </strong>

                <span>
                  {cleanSkills(tools).join(", ")}
                </span>

              </div>
            )}


            {/* SOFT SKILLS */}

            {cleanSkills(softSkills).length > 0 && (
              <div className="skill-row">

                <strong>
                  Soft Skills:
                </strong>

                <span>
                  {cleanSkills(softSkills).join(", ")}
                </span>

              </div>
            )}


            {/* OTHER */}

            {cleanSkills(other).length > 0 && (
              <div className="skill-row">

                <strong>
                  Other:
                </strong>

                <span>
                  {cleanSkills(other).join(", ")}
                </span>

              </div>
            )}

          </div>

        </section>
      )}


      {/* =================================================
          TEMPLATE CSS
      ================================================= */}

      <style>{`

        /* ================================================
           A4 PAGE
        ================================================ */

        #resume-template-1.resume-a4 {

          width: 210mm;

          min-width: 210mm;

          height: 297mm;

          min-height: 297mm;

          max-height: 297mm;

          background: #ffffff;

          color: #111827;

          padding: 16mm 17mm;

          margin: 0;

          box-sizing: border-box;

          overflow: hidden;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 11px;

          line-height: 1.45;

        }


        /* ================================================
           HEADER
        ================================================ */

        #resume-template-1 .resume-header {

          text-align: center;

          border-bottom:
            2px solid #111827;

          padding-bottom: 10px;

          margin-bottom: 16px;

        }


        #resume-template-1 .resume-header h1 {

          margin: 0;

          padding: 0;

          font-size: 27px;

          line-height: 1.15;

          font-weight: 700;

          color: #111827;

          letter-spacing: 0.5px;

          text-transform: uppercase;

        }


        #resume-template-1 .resume-header h2 {

          margin: 5px 0 8px;

          padding: 0;

          font-size: 14px;

          line-height: 1.2;

          font-weight: 500;

          color: #4b5563;

        }


        #resume-template-1 .contact-info {

          display: flex;

          justify-content: center;

          align-items: center;

          flex-wrap: wrap;

          gap: 5px 12px;

          font-size: 9.5px;

          line-height: 1.3;

          color: #374151;

        }


        #resume-template-1 .contact-info span {

          white-space: nowrap;

        }


        /* ================================================
           SECTIONS
        ================================================ */

        #resume-template-1 .resume-section {

          margin-bottom: 14px;

          break-inside: avoid;

          page-break-inside: avoid;

        }


        #resume-template-1 .resume-section h3 {

          margin: 0 0 7px;

          padding: 0 0 4px;

          border-bottom:
            1px solid #9ca3af;

          font-size: 12px;

          line-height: 1.2;

          font-weight: 700;

          letter-spacing: 0.8px;

          color: #111827;

        }


        /* ================================================
           SUMMARY
        ================================================ */

        #resume-template-1 .summary {

          margin: 0;

          padding: 0;

          font-size: 10.5px;

          line-height: 1.5;

          color: #1f2937;

          text-align: justify;

        }


        /* ================================================
           EXPERIENCE
        ================================================ */

        #resume-template-1 .experience-item {

          margin-bottom: 9px;

          break-inside: avoid;

          page-break-inside: avoid;

        }


        #resume-template-1 .experience-top {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

        }


        #resume-template-1 .experience-main {

          flex: 1;

          min-width: 0;

        }


        #resume-template-1 .experience-item h4 {

          margin: 0;

          padding: 0;

          font-size: 11px;

          line-height: 1.3;

          font-weight: 700;

          color: #111827;

        }


        #resume-template-1 .company {

          margin-top: 2px;

          font-size: 10px;

          line-height: 1.3;

          color: #4b5563;

        }


        /* ================================================
           EDUCATION
        ================================================ */

        #resume-template-1 .education-item {

          margin-bottom: 9px;

          break-inside: avoid;

          page-break-inside: avoid;

        }


        #resume-template-1 .education-top {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

        }


        #resume-template-1 .education-item h4 {

          margin: 0;

          padding: 0;

          font-size: 11px;

          line-height: 1.3;

          font-weight: 700;

          color: #111827;

        }


        #resume-template-1 .institution {

          margin-top: 2px;

          font-size: 10px;

          line-height: 1.3;

          color: #4b5563;

        }


        #resume-template-1 .grade {

          margin-top: 3px;

          font-size: 9.5px;

          line-height: 1.3;

          color: #4b5563;

        }


        /* ================================================
           PROJECTS
        ================================================ */

        #resume-template-1 .project-item {

          margin-bottom: 9px;

          break-inside: avoid;

          page-break-inside: avoid;

        }


        #resume-template-1 .project-top {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

        }


        #resume-template-1 .project-main {

          flex: 1;

          min-width: 0;

        }


        #resume-template-1 .project-item h4 {

          margin: 0;

          padding: 0;

          font-size: 11px;

          line-height: 1.3;

          font-weight: 700;

          color: #111827;

        }


        #resume-template-1 .project-technologies {

          margin-top: 2px;

          font-size: 9.5px;

          line-height: 1.3;

          color: #4b5563;

        }


        #resume-template-1 .project-link,

        #resume-template-1 .project-github {

          font-size: 9px;

          color: #4b5563;

          overflow-wrap: anywhere;

        }


        #resume-template-1 .project-github {

          margin-top: 2px;

        }


        /* ================================================
           CERTIFICATIONS
        ================================================ */

        #resume-template-1 .certificate-item {

          margin-bottom: 9px;

          break-inside: avoid;

          page-break-inside: avoid;

        }


        #resume-template-1 .certificate-top {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

        }


        #resume-template-1 .certificate-item h4 {

          margin: 0;

          padding: 0;

          font-size: 11px;

          line-height: 1.3;

          font-weight: 700;

          color: #111827;

        }


        #resume-template-1 .certificate-issuer {

          margin-top: 2px;

          font-size: 10px;

          line-height: 1.3;

          color: #4b5563;

        }


        #resume-template-1 .certificate-link {

          margin-top: 2px;

          font-size: 9px;

          line-height: 1.3;

          color: #4b5563;

          overflow-wrap: anywhere;

        }


        /* ================================================
           DESCRIPTION
        ================================================ */

        #resume-template-1 .item-description {

          margin: 4px 0 0;

          padding: 0;

          font-size: 9.8px;

          line-height: 1.4;

          color: #374151;

        }


        /* ================================================
           DURATION
        ================================================ */

        #resume-template-1 .duration {

          flex-shrink: 0;

          min-width: 80px;

          font-size: 9.5px;

          line-height: 1.3;

          color: #4b5563;

          text-align: right;

        }


        /* ================================================
           SKILLS
        ================================================ */

        #resume-template-1 .skills-container {

          display: flex;

          flex-direction: column;

          gap: 4px;

        }


        #resume-template-1 .skill-row {

          display: flex;

          align-items: flex-start;

          gap: 5px;

          font-size: 10px;

          line-height: 1.4;

          color: #1f2937;

        }


        #resume-template-1 .skill-row strong {

          flex-shrink: 0;

          font-weight: 700;

          color: #111827;

        }


        #resume-template-1 .skill-row span {

          flex: 1;

          min-width: 0;

        }


        /* ================================================
           EMPTY
        ================================================ */

        #resume-template-1 .empty-text {

          margin: 0;

          font-size: 10px;

          color: #9ca3af;

          font-style: italic;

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

            width: 210mm;

            height: 297mm;

            background: #ffffff;

          }


          #resume-template-1.resume-a4 {

            width: 210mm;

            min-width: 210mm;

            height: 297mm;

            min-height: 297mm;

            max-height: 297mm;

            margin: 0;

            padding: 16mm 17mm;

            box-shadow: none;

            overflow: hidden;

          }

        }

      `}</style>

    </div>
  );
};

export default Template1;