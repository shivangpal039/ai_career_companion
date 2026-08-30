import React from "react";

const Template4 = ({ resume }) => {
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
    : Array.isArray(resume.certifications)
      ? resume.certifications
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
    : Array.isArray(skills.softskills)
      ? skills.softskills
      : [];

  const otherSkills = Array.isArray(skills.other)
    ? skills.other
    : Array.isArray(skills.otherSkills)
      ? skills.otherSkills
      : [];

  const extracurricular = Array.isArray(
    resume.extracurricular
  )
    ? resume.extracurricular
    : Array.isArray(resume.activities)
      ? resume.activities
      : [];

  const otherInformation = Array.isArray(
    resume.otherInformation
  )
    ? resume.otherInformation
    : Array.isArray(resume.other)
      ? resume.other
      : [];


  // =====================================================
  // HELPERS
  // =====================================================

  const hasValue = (value) => {
    if (typeof value === "string") {
      return value.trim().length > 0;
    }

    if (
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      return true;
    }

    return false;
  };


  const cleanSkills = (items) => {
    return items.filter((item) => {
      if (typeof item === "string") {
        return hasValue(item);
      }

      if (item && typeof item === "object") {
        return (
          hasValue(item.name) ||
          hasValue(item.title) ||
          hasValue(item.skill)
        );
      }

      return false;
    });
  };


  const skillText = (item) => {
    if (typeof item === "string") {
      return item;
    }

    if (item && typeof item === "object") {
      return (
        item.name ||
        item.title ||
        item.skill ||
        ""
      );
    }

    return "";
  };


  const getProjectTitle = (item) => {
    return (
      item?.title ||
      item?.name ||
      item?.projectName ||
      "Project"
    );
  };


  const getProjectDescription = (item) => {
    return (
      item?.description ||
      item?.details ||
      item?.summary ||
      ""
    );
  };


  const getProjectDuration = (item) => {
    return (
      item?.duration ||
      item?.date ||
      item?.period ||
      ""
    );
  };


  const getCertificateName = (item) => {
    return (
      item?.name ||
      item?.title ||
      item?.certificateName ||
      "Certificate"
    );
  };


  const getCertificateIssuer = (item) => {
    return (
      item?.issuer ||
      item?.organization ||
      item?.institution ||
      ""
    );
  };


  const getCertificateDate = (item) => {
    return (
      item?.date ||
      item?.duration ||
      item?.year ||
      ""
    );
  };


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div
      id="resume-template-4"
      className="resume4-a4"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="resume4-header">

        <h1>
          {hasValue(personalDetails.fullName)
            ? personalDetails.fullName
            : "Your Name"}
        </h1>


        <div className="resume4-contact">

          {hasValue(personalDetails.phone) && (
            <span>
              {personalDetails.phone}
            </span>
          )}


          {hasValue(personalDetails.email) && (
            <span>
              {personalDetails.email}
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


        {(hasValue(personalDetails.address) ||
          hasValue(personalDetails.location)) && (

          <div className="resume4-address">

            {hasValue(personalDetails.address)
              ? personalDetails.address
              : personalDetails.location}

          </div>

        )}

      </header>


      {/* =================================================
          PROFESSIONAL SUMMARY
      ================================================= */}

      {(hasValue(professionalSummary) ||
        hasValue(personalDetails.title)) && (

        <section className="resume4-section">

          <h2>
            {hasValue(personalDetails.title)
              ? personalDetails.title
              : "PROFESSIONAL SUMMARY"}
          </h2>


          {hasValue(professionalSummary) && (

            <p className="resume4-summary">
              {professionalSummary}
            </p>

          )}

        </section>

      )}


      {/* =================================================
          KEY COMPETENCIES
      ================================================= */}

      {(cleanSkills(languages).length > 0 ||
        cleanSkills(frameworks).length > 0 ||
        cleanSkills(tools).length > 0 ||
        cleanSkills(softSkills).length > 0 ||
        cleanSkills(otherSkills).length > 0) && (

        <section className="resume4-section">

          <h2>
            KEY COMPETENCIES
          </h2>


          <div className="resume4-competencies">

            {/* COLUMN 1 */}

            <div className="resume4-competency-column">

              {cleanSkills(languages).map(
                (skill, index) => (

                  <div
                    key={`language-${index}`}
                    className="resume4-skill"
                  >
                    {skillText(skill)}
                  </div>

                )
              )}


              {cleanSkills(frameworks).map(
                (skill, index) => (

                  <div
                    key={`framework-${index}`}
                    className="resume4-skill"
                  >
                    {skillText(skill)}
                  </div>

                )
              )}

            </div>


            {/* COLUMN 2 */}

            <div className="resume4-competency-column">

              {cleanSkills(tools).map(
                (skill, index) => (

                  <div
                    key={`tool-${index}`}
                    className="resume4-skill"
                  >
                    {skillText(skill)}
                  </div>

                )
              )}


              {cleanSkills(softSkills).map(
                (skill, index) => (

                  <div
                    key={`soft-${index}`}
                    className="resume4-skill"
                  >
                    {skillText(skill)}
                  </div>

                )
              )}

            </div>


            {/* COLUMN 3 */}

            <div className="resume4-competency-column">

              {cleanSkills(otherSkills).map(
                (skill, index) => (

                  <div
                    key={`other-${index}`}
                    className="resume4-skill"
                  >
                    {skillText(skill)}
                  </div>

                )
              )}

            </div>

          </div>

        </section>

      )}


      {/* =================================================
          PROFESSIONAL EXPERIENCE
      ================================================= */}

      {experience.length > 0 && (

        <section className="resume4-section">

          <h2>
            PROFESSIONAL EXPERIENCE
          </h2>


          {experience.map(
            (item, index) => {

              const role =
                item.role ||
                item.position ||
                item.jobTitle ||
                "";

              const company =
                item.company ||
                item.organization ||
                "";

              const duration =
                item.duration ||
                item.period ||
                "";

              const description =
                item.description ||
                item.details ||
                item.responsibilities ||
                "";


              const hasExperience =
                hasValue(role) ||
                hasValue(company) ||
                hasValue(duration) ||
                hasValue(description);


              if (
                !hasExperience &&
                index !== 0
              ) {
                return null;
              }


              return (

                <div
                  className="resume4-experience"
                  key={item.id || index}
                >

                  <div className="resume4-experience-header">

                    <div className="resume4-experience-left">

                      <div className="resume4-company">

                        {hasValue(company)
                          ? company
                          : "Company Name"}

                      </div>


                      <div className="resume4-role">

                        {hasValue(role)
                          ? role
                          : "Job Role"}

                      </div>

                    </div>


                    <div className="resume4-duration">

                      {hasValue(duration)
                        ? duration
                        : "Duration"}

                    </div>

                  </div>


                  {hasValue(description) && (

                    <p className="resume4-description">
                      {description}
                    </p>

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

      {projects.length > 0 && (

        <section className="resume4-section">

          <h2>
            PROJECTS
          </h2>


          {projects.map(
            (project, index) => {

              const title =
                getProjectTitle(project);

              const description =
                getProjectDescription(project);

              const duration =
                getProjectDuration(project);

              const technologies =
                project?.technologies ||
                project?.techStack ||
                project?.skills ||
                "";


              return (

                <div
                  className="resume4-project"
                  key={project.id || index}
                >

                  <div className="resume4-project-header">

                    <div>

                      <div className="resume4-project-title">
                        {title}
                      </div>

                    </div>


                    {hasValue(duration) && (

                      <div className="resume4-duration">
                        {duration}
                      </div>

                    )}

                  </div>


                  {hasValue(description) && (

                    <p className="resume4-description">
                      {description}
                    </p>

                  )}


                  {hasValue(technologies) && (

                    <div className="resume4-project-tech">

                      <strong>
                        Technologies:
                      </strong>{" "}

                      {Array.isArray(technologies)
                        ? technologies.join(", ")
                        : technologies}

                    </div>

                  )}

                </div>

              );

            }
          )}

        </section>

      )}


      {/* =================================================
          EDUCATION + CERTIFICATIONS + ACTIVITIES
      ================================================= */}

      {(education.length > 0 ||
        certificates.length > 0 ||
        extracurricular.length > 0 ||
        otherInformation.length > 0) && (

        <section className="resume4-bottom-section">

          {/* =================================================
              EDUCATION & CERTIFICATIONS
          ================================================= */}

          <div className="resume4-bottom-left">

            <h2>
              EDUCATION & CERTIFICATIONS
            </h2>


            {/* EDUCATION */}

            {education.map(
              (item, index) => {

                const degree =
                  item.degree ||
                  item.course ||
                  item.program ||
                  "";

                const institution =
                  item.institution ||
                  item.university ||
                  item.school ||
                  "";

                const duration =
                  item.duration ||
                  item.period ||
                  "";

                const grade =
                  item.grade ||
                  item.cgpa ||
                  item.percentage ||
                  "";


                const hasEducation =
                  hasValue(degree) ||
                  hasValue(institution) ||
                  hasValue(duration) ||
                  hasValue(grade);


                if (
                  !hasEducation &&
                  index !== 0
                ) {
                  return null;
                }


                return (

                  <div
                    className="resume4-education"
                    key={item.id || index}
                  >

                    <div className="resume4-education-title">

                      {hasValue(degree)
                        ? degree
                        : "Degree / Course"}

                    </div>


                    {hasValue(institution) && (

                      <div className="resume4-education-sub">
                        {institution}
                      </div>

                    )}


                    {hasValue(duration) && (

                      <div className="resume4-education-sub">
                        {duration}
                      </div>

                    )}


                    {hasValue(grade) && (

                      <div className="resume4-education-sub">
                        {grade}
                      </div>

                    )}

                  </div>

                );
              }
            )}


            {/* CERTIFICATES */}

            {certificates.map(
              (certificate, index) => {

                const name =
                  getCertificateName(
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


                return (

                  <div
                    className="resume4-education"
                    key={
                      certificate.id ||
                      `certificate-${index}`
                    }
                  >

                    <div className="resume4-education-title">

                      {name}

                    </div>


                    {hasValue(issuer) && (

                      <div className="resume4-education-sub">
                        {issuer}
                      </div>

                    )}


                    {hasValue(date) && (

                      <div className="resume4-education-sub">
                        {date}
                      </div>

                    )}

                  </div>

                );

              }
            )}

          </div>


          {/* =================================================
              EXTRACURRICULAR ACTIVITIES
          ================================================= */}

          <div className="resume4-bottom-right">

            {(extracurricular.length > 0 ||
              otherInformation.length > 0) && (

              <h2>
                EXTRACURRICULAR ACTIVITIES
              </h2>

            )}


            {extracurricular.map(
              (activity, index) => {

                const title =
                  typeof activity === "string"
                    ? activity
                    : activity?.title ||
                      activity?.name ||
                      activity?.activity ||
                      "";

                const organization =
                  typeof activity === "object"
                    ? activity?.organization ||
                      activity?.institution ||
                      activity?.description ||
                      ""
                    : "";


                return (

                  <div
                    className="resume4-activity"
                    key={
                      activity?.id ||
                      `activity-${index}`
                    }
                  >

                    <div className="resume4-activity-title">
                      {title}
                    </div>


                    {hasValue(organization) && (

                      <div className="resume4-activity-sub">
                        {organization}
                      </div>

                    )}

                  </div>

                );

              }
            )}


            {otherInformation.map(
              (item, index) => {

                const title =
                  typeof item === "string"
                    ? item
                    : item?.title ||
                      item?.name ||
                      "";

                const description =
                  typeof item === "object"
                    ? item?.description ||
                      item?.details ||
                      ""
                    : "";


                return (

                  <div
                    className="resume4-activity"
                    key={
                      item?.id ||
                      `other-${index}`
                    }
                  >

                    {hasValue(title) && (

                      <div className="resume4-activity-title">
                        {title}
                      </div>

                    )}


                    {hasValue(description) && (

                      <div className="resume4-activity-sub">
                        {description}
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

        #resume-template-4.resume4-a4 {

          width: 210mm;

          min-width: 210mm;

          height: 297mm;

          min-height: 297mm;

          max-height: 297mm;

          box-sizing: border-box;

          background: #ffffff;

          color: #111111;

          margin: 0 auto;

          padding: 17mm 18mm;

          overflow: hidden;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 10px;

          line-height: 1.4;

        }


        /* =================================================
           HEADER
        ================================================= */

        #resume-template-4 .resume4-header {

          padding-bottom: 9px;

          border-bottom:
            1px solid #333333;

          margin-bottom: 13px;

        }


        #resume-template-4 .resume4-header h1 {

          margin: 0;

          padding: 0;

          font-size: 29px;

          line-height: 1.05;

          font-weight: 700;

          letter-spacing: -0.5px;

          color: #111111;

        }


        #resume-template-4 .resume4-contact {

          display: flex;

          flex-wrap: wrap;

          align-items: center;

          gap: 0;

          margin-top: 5px;

          font-size: 8.8px;

          line-height: 1.3;

          color: #222222;

        }


        #resume-template-4 .resume4-contact span {

          white-space: nowrap;

        }


        #resume-template-4 .resume4-contact span:not(:last-child)::after {

          content: " · ";

          margin: 0 4px;

        }


        #resume-template-4 .resume4-address {

          margin-top: 2px;

          font-size: 8.8px;

          line-height: 1.3;

          color: #222222;

        }


        /* =================================================
           GENERAL SECTION
        ================================================= */

        #resume-template-4 .resume4-section {

          margin-bottom: 12px;

          padding-bottom: 10px;

          border-bottom:
            1px solid #555555;

          break-inside: avoid;

        }


        #resume-template-4 .resume4-section h2,
        #resume-template-4 .resume4-bottom-section h2 {

          margin: 0 0 7px;

          padding: 0;

          font-size: 11px;

          line-height: 1.2;

          font-weight: 700;

          letter-spacing: 1px;

          color: #111111;

          text-transform: uppercase;

        }


        /* =================================================
           SUMMARY
        ================================================= */

        #resume-template-4 .resume4-summary {

          margin: 0;

          padding: 0;

          font-size: 9.4px;

          line-height: 1.45;

          color: #222222;

        }


        /* =================================================
           COMPETENCIES
        ================================================= */

        #resume-template-4 .resume4-competencies {

          display: grid;

          grid-template-columns:
            1fr 1fr 1fr;

          column-gap: 22px;

          align-items: start;

        }


        #resume-template-4 .resume4-competency-column {

          display: flex;

          flex-direction: column;

          gap: 2px;

          min-width: 0;

        }


        #resume-template-4 .resume4-skill {

          font-size: 9.3px;

          line-height: 1.35;

          color: #222222;

        }


        /* =================================================
           EXPERIENCE
        ================================================= */

        #resume-template-4 .resume4-experience {

          margin-bottom: 10px;

          break-inside: avoid;

        }


        #resume-template-4 .resume4-experience:last-child {

          margin-bottom: 0;

        }


        #resume-template-4 .resume4-experience-header {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

        }


        #resume-template-4 .resume4-experience-left {

          flex: 1;

          min-width: 0;

        }


        #resume-template-4 .resume4-company {

          font-size: 9.6px;

          line-height: 1.25;

          font-weight: 700;

          color: #111111;

        }


        #resume-template-4 .resume4-role {

          margin-top: 1px;

          font-size: 9.4px;

          line-height: 1.25;

          font-weight: 700;

          color: #222222;

        }


        #resume-template-4 .resume4-duration {

          flex-shrink: 0;

          min-width: 90px;

          text-align: right;

          font-size: 9px;

          line-height: 1.3;

          font-weight: 700;

          color: #222222;

          white-space: nowrap;

        }


        #resume-template-4 .resume4-description {

          margin: 3px 0 0;

          padding: 0;

          font-size: 9px;

          line-height: 1.4;

          color: #222222;

        }


        /* =================================================
           PROJECTS
        ================================================= */

        #resume-template-4 .resume4-project {

          margin-bottom: 9px;

          break-inside: avoid;

        }


        #resume-template-4 .resume4-project:last-child {

          margin-bottom: 0;

        }


        #resume-template-4 .resume4-project-header {

          display: flex;

          justify-content: space-between;

          align-items: flex-start;

          gap: 20px;

        }


        #resume-template-4 .resume4-project-title {

          font-size: 9.6px;

          line-height: 1.25;

          font-weight: 700;

          color: #111111;

        }


        #resume-template-4 .resume4-project-tech {

          margin-top: 3px;

          font-size: 8.8px;

          line-height: 1.35;

          color: #333333;

        }


        #resume-template-4 .resume4-project-tech strong {

          font-weight: 700;

        }


        /* =================================================
           BOTTOM TWO COLUMN AREA
        ================================================= */

        #resume-template-4 .resume4-bottom-section {

          display: grid;

          grid-template-columns:
            1fr 1fr;

          column-gap: 20px;

          margin-top: 0;

          break-inside: avoid;

        }


        #resume-template-4 .resume4-bottom-left {

          padding-right: 16px;

          border-right:
            1px solid #444444;

          min-width: 0;

        }


        #resume-template-4 .resume4-bottom-right {

          padding-left: 0;

          min-width: 0;

        }


        /* =================================================
           EDUCATION
        ================================================= */

        #resume-template-4 .resume4-education {

          margin-bottom: 9px;

          break-inside: avoid;

        }


        #resume-template-4 .resume4-education:last-child {

          margin-bottom: 0;

        }


        #resume-template-4 .resume4-education-title {

          font-size: 9.3px;

          line-height: 1.3;

          font-weight: 700;

          color: #111111;

        }


        #resume-template-4 .resume4-education-sub {

          margin-top: 1px;

          font-size: 8.7px;

          line-height: 1.3;

          color: #333333;

        }


        /* =================================================
           ACTIVITIES
        ================================================= */

        #resume-template-4 .resume4-activity {

          margin-bottom: 9px;

          break-inside: avoid;

        }


        #resume-template-4 .resume4-activity:last-child {

          margin-bottom: 0;

        }


        #resume-template-4 .resume4-activity-title {

          font-size: 9.3px;

          line-height: 1.3;

          font-weight: 700;

          color: #111111;

        }


        #resume-template-4 .resume4-activity-sub {

          margin-top: 1px;

          font-size: 8.7px;

          line-height: 1.3;

          color: #333333;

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


          #resume-template-4.resume4-a4 {

            width: 210mm;

            min-width: 210mm;

            height: 297mm;

            min-height: 297mm;

            max-height: 297mm;

            margin: 0;

            padding: 17mm 18mm;

            overflow: hidden;

          }

        }

      `}</style>

    </div>
  );
};


export default Template4;