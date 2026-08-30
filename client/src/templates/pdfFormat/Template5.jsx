import React from "react";

const Template5 = ({ resume }) => {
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

  const hasValue = (value) => {
    return (
      typeof value === "string" &&
      value.trim().length > 0
    );
  };

  const cleanSkills = (items) => {
    return items.filter((item) => hasValue(item));
  };


  const hasExperienceData = (item) => {
    return (
      hasValue(item?.role) ||
      hasValue(item?.company) ||
      hasValue(item?.duration) ||
      hasValue(item?.description)
    );
  };


  const hasEducationData = (item) => {
    return (
      hasValue(item?.degree) ||
      hasValue(item?.institution) ||
      hasValue(item?.duration) ||
      hasValue(item?.grade) ||
      Array.isArray(item?.details)
    );
  };


  const getProjectDescription = (project) => {
    if (Array.isArray(project?.description)) {
      return project.description;
    }

    if (hasValue(project?.description)) {
      return [project.description];
    }

    if (Array.isArray(project?.highlights)) {
      return project.highlights;
    }

    return [];
  };


  const getCertificateTitle = (certificate) => {
    return (
      certificate?.name ||
      certificate?.title ||
      certificate?.certificate ||
      ""
    );
  };


  const getCertificateIssuer = (certificate) => {
    return (
      certificate?.issuer ||
      certificate?.organization ||
      certificate?.institution ||
      ""
    );
  };


  const getCertificateDate = (certificate) => {
    return (
      certificate?.date ||
      certificate?.duration ||
      certificate?.year ||
      ""
    );
  };


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div
      id="resume-template-5"
      className="resume5-a4"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="resume5-header">

        <div className="resume5-name">
          {hasValue(personalDetails.fullName)
            ? personalDetails.fullName
            : "Your Name"}
        </div>

        <div className="resume5-title">
          {hasValue(personalDetails.title)
            ? personalDetails.title
            : "Professional Title"}
        </div>

      </header>


      {/* =================================================
          CONTACT
      ================================================= */}

      <section className="resume5-section resume5-contact-section">

        <div className="resume5-label">
          CONTACT
        </div>

        <div className="resume5-contact-content">

          <div className="resume5-contact-column">

            {hasValue(personalDetails.phone) && (
              <div className="resume5-contact-item">
                <strong>Phone:</strong>{" "}
                {personalDetails.phone}
              </div>
            )}

            {hasValue(personalDetails.email) && (
              <div className="resume5-contact-item">
                <strong>Email:</strong>{" "}
                {personalDetails.email}
              </div>
            )}

          </div>


          <div className="resume5-contact-column">

            {hasValue(personalDetails.address) && (
              <div className="resume5-contact-item">
                <strong>Address:</strong>{" "}
                {personalDetails.address}
              </div>
            )}

            {hasValue(personalDetails.linkedin) && (
              <div className="resume5-contact-item">
                <strong>LinkedIn:</strong>{" "}
                {personalDetails.linkedin}
              </div>
            )}

            {hasValue(personalDetails.github) && (
              <div className="resume5-contact-item">
                <strong>GitHub:</strong>{" "}
                {personalDetails.github}
              </div>
            )}

            {hasValue(personalDetails.portfolio) && (
              <div className="resume5-contact-item">
                <strong>Portfolio:</strong>{" "}
                {personalDetails.portfolio}
              </div>
            )}

          </div>

        </div>

      </section>


      {/* =================================================
          PROFESSIONAL SUMMARY
      ================================================= */}

      {hasValue(professionalSummary) && (
        <section className="resume5-section">

          <div className="resume5-label">
            PROFILE
          </div>

          <div className="resume5-content">

            <p className="resume5-summary">
              {professionalSummary}
            </p>

          </div>

        </section>
      )}


      {/* =================================================
          PROFESSIONAL EXPERIENCE
      ================================================= */}

      {(experience.length > 0) && (

        <section className="resume5-section">

          <div className="resume5-label">
            PROFESSIONAL
            <br />
            EXPERIENCE
          </div>


          <div className="resume5-content">

            {experience.map((item, index) => {

              const description =
                getProjectDescription(item);

              const hasData =
                hasExperienceData(item);

              if (!hasData && index !== 0) {
                return null;
              }

              return (
                <div
                  className="resume5-experience"
                  key={item.id || index}
                >

                  <div className="resume5-experience-title">

                    {hasValue(item.role)
                      ? item.role
                      : "Job Role"}

                    {hasValue(item.duration) && (
                      <>
                        {" | "}
                        {item.duration}
                      </>
                    )}

                  </div>


                  {hasValue(item.company) && (
                    <div className="resume5-company">
                      {item.company}
                    </div>
                  )}


                  {description.length > 0 && (
                    <ul className="resume5-bullets">

                      {description.map(
                        (descriptionItem, bulletIndex) => {

                          if (
                            !hasValue(descriptionItem)
                          ) {
                            return null;
                          }

                          return (
                            <li
                              key={bulletIndex}
                            >
                              {descriptionItem}
                            </li>
                          );
                        }
                      )}

                    </ul>
                  )}

                </div>
              );
            })}

          </div>

        </section>

      )}


      {/* =================================================
          EDUCATION
      ================================================= */}

      {education.length > 0 && (

        <section className="resume5-section">

          <div className="resume5-label">
            EDUCATION
          </div>


          <div className="resume5-content">

            {education.map((item, index) => {

              const hasData =
                hasEducationData(item);

              if (!hasData && index !== 0) {
                return null;
              }

              const details =
                Array.isArray(item.details)
                  ? item.details
                  : [];

              return (
                <div
                  className="resume5-education"
                  key={item.id || index}
                >

                  <div className="resume5-education-title">

                    {hasValue(item.institution)
                      ? item.institution
                      : "Institution Name"}

                    {hasValue(item.duration) && (
                      <>
                        {" | "}
                        {item.duration}
                      </>
                    )}

                  </div>


                  {hasValue(item.degree) && (
                    <div className="resume5-degree">
                      {item.degree}
                    </div>
                  )}


                  {hasValue(item.grade) && (
                    <ul className="resume5-bullets">

                      <li>
                        {item.grade}
                      </li>

                    </ul>
                  )}


                  {details.length > 0 && (
                    <ul className="resume5-bullets">

                      {details.map(
                        (detail, detailIndex) => {

                          if (!hasValue(detail)) {
                            return null;
                          }

                          return (
                            <li
                              key={detailIndex}
                            >
                              {detail}
                            </li>
                          );
                        }
                      )}

                    </ul>
                  )}

                </div>
              );
            })}

          </div>

        </section>

      )}


      {/* =================================================
          PROJECTS
      ================================================= */}

      {projects.length > 0 && (

        <section className="resume5-section">

          <div className="resume5-label">
            PROJECTS
          </div>


          <div className="resume5-content">

            {projects.map((project, index) => {

              const description =
                getProjectDescription(project);

              return (
                <div
                  className="resume5-project"
                  key={project.id || index}
                >

                  <div className="resume5-project-title">

                    {hasValue(project.name)
                      ? project.name
                      : hasValue(project.title)
                      ? project.title
                      : "Project"}

                    {hasValue(project.duration) && (
                      <>
                        {" | "}
                        {project.duration}
                      </>
                    )}

                  </div>


                  {hasValue(project.technologies) && (
                    <div className="resume5-project-tech">
                      {project.technologies}
                    </div>
                  )}


                  {description.length > 0 && (
                    <ul className="resume5-bullets">

                      {description.map(
                        (item, itemIndex) => {

                          if (!hasValue(item)) {
                            return null;
                          }

                          return (
                            <li key={itemIndex}>
                              {item}
                            </li>
                          );
                        }
                      )}

                    </ul>
                  )}

                </div>
              );
            })}

          </div>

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
        cleanSkills(otherSkills).length > 0
      ) && (

        <section className="resume5-section">

          <div className="resume5-label">
            SKILLS
          </div>


          <div className="resume5-content">

            {cleanSkills(languages).length > 0 && (
              <div className="resume5-skill-row">

                <strong>
                  Languages:
                </strong>

                <span>
                  {cleanSkills(languages).join(", ")}
                </span>

              </div>
            )}


            {cleanSkills(frameworks).length > 0 && (
              <div className="resume5-skill-row">

                <strong>
                  Frameworks / Libraries:
                </strong>

                <span>
                  {cleanSkills(frameworks).join(", ")}
                </span>

              </div>
            )}


            {cleanSkills(tools).length > 0 && (
              <div className="resume5-skill-row">

                <strong>
                  Tools:
                </strong>

                <span>
                  {cleanSkills(tools).join(", ")}
                </span>

              </div>
            )}


            {cleanSkills(softSkills).length > 0 && (
              <div className="resume5-skill-row">

                <strong>
                  Soft Skills:
                </strong>

                <span>
                  {cleanSkills(softSkills).join(", ")}
                </span>

              </div>
            )}


            {cleanSkills(otherSkills).length > 0 && (
              <div className="resume5-skill-row">

                <strong>
                  Other:
                </strong>

                <span>
                  {cleanSkills(otherSkills).join(", ")}
                </span>

              </div>
            )}

          </div>

        </section>

      )}


      {/* =================================================
          CERTIFICATES
      ================================================= */}

      {certificates.length > 0 && (

        <section className="resume5-section resume5-certificates-section">

          <div className="resume5-label">
            CERTIFICATES
          </div>


          <div className="resume5-certificate-grid">

            {certificates.map(
              (certificate, index) => {

                const title =
                  getCertificateTitle(
                    certificate
                  );

                const issuer =
                  getCertificateIssuer(
                    certificate
                  );

                const date =
                  getCertificateDate(
                    certificate
                  );

                if (
                  !hasValue(title) &&
                  !hasValue(issuer) &&
                  !hasValue(date)
                ) {
                  return null;
                }

                return (
                  <div
                    className="resume5-certificate"
                    key={
                      certificate.id ||
                      index
                    }
                  >

                    <div className="resume5-certificate-title">

                      {hasValue(title)
                        ? title
                        : "Certificate"}

                      {hasValue(date) && (
                        <>
                          {" | "}
                          {date}
                        </>
                      )}

                    </div>


                    {hasValue(issuer) && (
                      <div className="resume5-certificate-issuer">
                        {issuer}
                      </div>
                    )}

                  </div>
                );
              }
            )}

          </div>

        </section>

      )}


      {/* =================================================
          TEMPLATE CSS
      ================================================= */}

      <style>{`

        /* =================================================
           A4 PAGE
        ================================================= */

        #resume-template-5.resume5-a4 {

          width: 210mm;
          min-width: 210mm;

          height: 297mm;
          min-height: 297mm;
          max-height: 297mm;

          box-sizing: border-box;

          background: #ffffff;

          color: #111111;

          padding: 16mm 12mm 13mm 12mm;

          margin: 0 auto;

          overflow: hidden;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 10.5px;

          line-height: 1.42;

        }


        /* =================================================
           HEADER
        ================================================= */

        #resume-template-5 .resume5-header {

          display: grid;

          grid-template-columns:
            1fr
            1fr;

          align-items: start;

          column-gap: 20mm;

          margin-bottom: 13mm;

        }


        #resume-template-5 .resume5-name {

          font-size: 28px;

          line-height: 1.05;

          font-weight: 800;

          letter-spacing: -0.7px;

          color: #080808;

        }


        #resume-template-5 .resume5-title {

          font-size: 20px;

          line-height: 1.1;

          font-weight: 400;

          text-align: right;

          color: #111111;

          padding-top: 1px;

        }


        /* =================================================
           GENERAL SECTION
        ================================================= */

        #resume-template-5 .resume5-section {

          display: grid;

          grid-template-columns:
            37mm
            1fr;

          column-gap: 8mm;

          padding-bottom: 8mm;

          margin-bottom: 0;

          border-bottom: 1px solid #222222;

          break-inside: avoid;

        }


        #resume-template-5
        .resume5-section
        + .resume5-section {

          padding-top: 7mm;

        }


        /* =================================================
           SECTION LABEL
        ================================================= */

        #resume-template-5 .resume5-label {

          font-size: 11px;

          line-height: 1.25;

          font-weight: 800;

          color: #111111;

          letter-spacing: 0.05px;

          text-transform: uppercase;

        }


        /* =================================================
           CONTENT
        ================================================= */

        #resume-template-5 .resume5-content {

          min-width: 0;

        }


        /* =================================================
           CONTACT
        ================================================= */

        #resume-template-5
        .resume5-contact-section {

          padding-top: 0;

        }


        #resume-template-5
        .resume5-contact-content {

          display: grid;

          grid-template-columns:
            1fr
            1.15fr;

          column-gap: 10mm;

          min-width: 0;

        }


        #resume-template-5
        .resume5-contact-column {

          min-width: 0;

        }


        #resume-template-5
        .resume5-contact-item {

          font-size: 10.5px;

          line-height: 1.55;

          margin-bottom: 1px;

          overflow-wrap: anywhere;

        }


        #resume-template-5
        .resume5-contact-item strong {

          font-weight: 800;

        }


        /* =================================================
           SUMMARY
        ================================================= */

        #resume-template-5 .resume5-summary {

          margin: 0;

          padding: 0;

          font-size: 10.5px;

          line-height: 1.5;

        }


        /* =================================================
           EXPERIENCE
        ================================================= */

        #resume-template-5 .resume5-experience {

          margin-bottom: 8mm;

          break-inside: avoid;

        }


        #resume-template-5
        .resume5-experience:last-child {

          margin-bottom: 0;

        }


        #resume-template-5
        .resume5-experience-title {

          font-size: 11px;

          line-height: 1.35;

          font-weight: 800;

          margin-bottom: 2px;

        }


        #resume-template-5
        .resume5-company {

          font-size: 10.5px;

          line-height: 1.35;

          margin-bottom: 4px;

        }


        /* =================================================
           BULLETS
        ================================================= */

        #resume-template-5 .resume5-bullets {

          margin: 4px 0 0;

          padding-left: 6mm;

        }


        #resume-template-5
        .resume5-bullets li {

          padding-left: 1mm;

          margin-bottom: 2px;

          font-size: 10.5px;

          line-height: 1.45;

        }


        /* =================================================
           EDUCATION
        ================================================= */

        #resume-template-5 .resume5-education {

          margin-bottom: 7mm;

          break-inside: avoid;

        }


        #resume-template-5
        .resume5-education:last-child {

          margin-bottom: 0;

        }


        #resume-template-5
        .resume5-education-title {

          font-size: 11px;

          line-height: 1.35;

          font-weight: 800;

          margin-bottom: 2px;

        }


        #resume-template-5
        .resume5-degree {

          font-size: 10.5px;

          line-height: 1.4;

          margin-bottom: 3px;

        }


        /* =================================================
           PROJECTS
        ================================================= */

        #resume-template-5 .resume5-project {

          margin-bottom: 6mm;

          break-inside: avoid;

        }


        #resume-template-5
        .resume5-project:last-child {

          margin-bottom: 0;

        }


        #resume-template-5
        .resume5-project-title {

          font-size: 11px;

          font-weight: 800;

          line-height: 1.35;

        }


        #resume-template-5
        .resume5-project-tech {

          font-size: 10px;

          color: #333333;

          margin-top: 2px;

        }


        /* =================================================
           SKILLS
        ================================================= */

        #resume-template-5
        .resume5-skill-row {

          display: flex;

          align-items: flex-start;

          gap: 4px;

          margin-bottom: 3px;

          font-size: 10.5px;

          line-height: 1.45;

        }


        #resume-template-5
        .resume5-skill-row strong {

          flex-shrink: 0;

          font-weight: 800;

        }


        #resume-template-5
        .resume5-skill-row span {

          min-width: 0;

        }


        /* =================================================
           CERTIFICATES
        ================================================= */

        #resume-template-5
        .resume5-certificates-section {

          border-bottom: none;

          padding-bottom: 0;

        }


        #resume-template-5
        .resume5-certificate-grid {

          display: grid;

          grid-template-columns:
            1fr
            1fr;

          column-gap: 12mm;

          row-gap: 7mm;

        }


        #resume-template-5
        .resume5-certificate {

          min-width: 0;

          break-inside: avoid;

        }


        #resume-template-5
        .resume5-certificate-title {

          font-size: 10.8px;

          line-height: 1.35;

          font-weight: 800;

        }


        #resume-template-5
        .resume5-certificate-issuer {

          font-size: 10.5px;

          line-height: 1.4;

          margin-top: 2px;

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

            background: #ffffff;

          }


          #resume-template-5.resume5-a4 {

            width: 210mm;

            min-width: 210mm;

            height: 297mm;

            min-height: 297mm;

            max-height: 297mm;

            margin: 0;

            padding: 16mm 12mm 13mm 12mm;

            overflow: hidden;

          }

        }

      `}</style>

    </div>
  );
};


export default Template5;