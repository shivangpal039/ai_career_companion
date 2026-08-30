import React, { useMemo, useState } from "react";

import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Target,
  FileText,
  Search,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Lightbulb,
  Briefcase,
  GraduationCap,
  Code2,
} from "lucide-react";


// ============================================================
// MANUAL ATS DATA
// Later replace this with API response
// ============================================================

const MANUAL_ATS_DATA = {
  overallScore: 78,

  scoreLabel: "Good",

  summary:
    "Your resume has a strong technical foundation and good ATS compatibility. A few important keywords and measurable achievements are missing.",

  scoreBreakdown: {
    keywordMatch: 82,
    skillsMatch: 88,
    experienceRelevance: 74,
    education: 92,
    formatting: 86,
    impact: 61,
  },

  keywordAnalysis: {
    matched: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
      "REST API",
      "Python",
      "Machine Learning",
    ],

    missing: [
      "TypeScript",
      "Next.js",
      "Docker",
      "AWS",
      "CI/CD",
      "Unit Testing",
    ],

    recommended: [
      "TypeScript",
      "Next.js",
      "Docker",
      "AWS",
      "Jest",
      "GitHub Actions",
    ],
  },

  sectionAnalysis: [
    {
      section: "Personal Details",
      score: 95,
      status: "excellent",
      message:
        "Contact information is complete and easy for ATS systems to identify.",
    },

    {
      section: "Professional Summary",
      score: 72,
      status: "good",
      message:
        "Summary is relevant but could include more role-specific keywords and measurable impact.",
    },

    {
      section: "Experience",
      score: 68,
      status: "warning",
      message:
        "Experience section needs stronger action verbs and measurable achievements.",
    },

    {
      section: "Education",
      score: 92,
      status: "excellent",
      message:
        "Education information is structured clearly and contains relevant details.",
    },

    {
      section: "Skills",
      score: 88,
      status: "excellent",
      message:
        "Technical skills are well organized and contain several relevant keywords.",
    },

    {
      section: "Projects",
      score: 75,
      status: "good",
      message:
        "Projects demonstrate relevant technical ability but should include measurable outcomes.",
    },

    {
      section: "Certifications",
      score: 60,
      status: "warning",
      message:
        "Adding relevant certifications could improve credibility for the target role.",
    },
  ],

  strengths: [
    "Strong technical skill coverage",
    "Good use of relevant programming technologies",
    "Clear education section",
    "Resume structure is ATS-friendly",
    "Contact information is easy to parse",
    "Projects demonstrate practical development experience",
  ],

  improvements: [
    "Add more job-specific keywords from the job description",
    "Use measurable results in experience and project descriptions",
    "Add TypeScript and Next.js if you have relevant experience",
    "Mention testing technologies such as Jest where applicable",
    "Add cloud technologies such as AWS if relevant to your experience",
    "Strengthen the professional summary with role-specific terminology",
  ],

  atsChecks: [
    {
      name: "Standard section headings",
      status: "pass",
      description:
        "Standard headings such as Education, Experience and Skills are present.",
    },

    {
      name: "Contact information",
      status: "pass",
      description:
        "Email and phone information can be detected by ATS systems.",
    },

    {
      name: "Keyword optimization",
      status: "warning",
      description:
        "Some important keywords from the target role are missing.",
    },

    {
      name: "Formatting compatibility",
      status: "pass",
      description:
        "The resume uses a clean and readable structure.",
    },

    {
      name: "Quantifiable achievements",
      status: "warning",
      description:
        "Several experience/project descriptions could include measurable results.",
    },

    {
      name: "Technical skills",
      status: "pass",
      description:
        "Technical skills are clearly grouped into categories.",
    },
  ],
};


// ============================================================
// MAIN COMPONENT
// ============================================================

const ATSAnalyzer = ({
  resume,
  jobDescription = "",
}) => {

  const [activeTab, setActiveTab] =
    useState("overview");

  const [expandedSection, setExpandedSection] =
    useState(null);


  // ==========================================================
  // ATS DATA
  // ==========================================================

  const atsData = useMemo(() => {

    /*
      For now we use manual data.

      Later:

      const response =
        await fetch(
          "http://localhost:8001/ats/predict"
        );

      const data = await response.json();

      return data;
    */

    return MANUAL_ATS_DATA;

  }, [resume, jobDescription]);


  // ==========================================================
  // SCORE COLOR
  // ==========================================================

  const getScoreColor = (score) => {

    if (score >= 85) {
      return "text-green-400";
    }

    if (score >= 70) {
      return "text-yellow-400";
    }

    return "text-red-400";
  };


  const getScoreBarColor = (score) => {

    if (score >= 85) {
      return "bg-green-400";
    }

    if (score >= 70) {
      return "bg-yellow-400";
    }

    return "bg-red-400";
  };


  // ==========================================================
  // STATUS
  // ==========================================================

  const getStatusIcon = (status) => {

    if (status === "excellent") {

      return (
        <CheckCircle2
          size={18}
          className="text-green-400"
        />
      );

    }

    if (status === "good") {

      return (
        <CheckCircle2
          size={18}
          className="text-blue-400"
        />
      );

    }

    return (
      <AlertTriangle
        size={18}
        className="text-yellow-400"
      />
    );
  };


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <div
      className="
        w-full
        min-h-screen

        bg-[#0b0f1c]

        text-white

        px-4
        sm:px-6
        lg:px-8

        py-6
      "
    >

      {/* ======================================================
          HEADER
      ====================================================== */}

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

          <div
            className="
              flex
              items-center
              gap-3
              mb-2
            "
          >

            <div
              className="
                w-10
                h-10

                rounded-xl

                bg-green-400/10

                flex
                items-center
                justify-center
              "
            >

              <Target
                size={22}
                className="text-green-400"
              />

            </div>


            <h1
              className="
                text-2xl
                sm:text-3xl

                font-bold
              "
            >
              ATS Analyzer
            </h1>

          </div>


          <p
            className="
              text-gray-400
              text-sm
              sm:text-base
            "
          >
            Analyze your resume for ATS compatibility,
            keyword matching and job relevance.
          </p>

        </div>


        {/* STATUS */}

        <div
          className="
            flex
            items-center
            gap-2

            w-fit

            px-4
            py-2

            rounded-xl

            bg-green-400/10

            border
            border-green-400/20
          "
        >

          <ShieldCheck
            size={18}
            className="text-green-400"
          />

          <span
            className="
              text-sm
              text-green-400
              font-medium
            "
          >
            ATS Analysis Complete
          </span>

        </div>

      </div>


      {/* ======================================================
          MAIN SCORE CARD
      ====================================================== */}

      <div
        className="
          grid

          grid-cols-1
          xl:grid-cols-[300px_1fr]

          gap-5

          mb-6
        "
      >

        {/* SCORE */}

        <div
          className="
            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]

            p-6

            flex
            flex-col
            items-center
            justify-center
          "
        >

          <p
            className="
              text-sm
              text-gray-400
              mb-4
            "
          >
            Overall ATS Score
          </p>


          <div
            className="
              relative

              w-40
              h-40

              flex
              items-center
              justify-center
            "
          >

            {/* CIRCLE */}

            <div
              className="
                absolute
                inset-0

                rounded-full

                border-[12px]
                border-gray-700
              "
            />


            <div
              className="
                absolute
                inset-0

                rounded-full

                border-[12px]
                border-green-400

                border-r-transparent
                border-b-transparent

                rotate-[-40deg]
              "
            />


            <div
              className="
                relative

                text-center
              "
            >

              <div
                className={`
                  text-4xl
                  font-bold

                  ${getScoreColor(
                    atsData.overallScore
                  )}
                `}
              >
                {atsData.overallScore}
              </div>


              <div
                className="
                  text-xs
                  text-gray-500
                "
              >
                / 100
              </div>

            </div>

          </div>


          <div
            className="
              mt-4

              px-4
              py-1.5

              rounded-full

              bg-yellow-400/10

              text-yellow-400

              text-sm
              font-semibold
            "
          >
            {atsData.scoreLabel}
          </div>

        </div>


        {/* SUMMARY */}

        <div
          className="
            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]

            p-6
          "
        >

          <div
            className="
              flex
              items-center
              gap-2

              mb-4
            "
          >

            <Sparkles
              size={20}
              className="text-green-400"
            />

            <h2
              className="
                text-lg
                font-bold
              "
            >
              AI Resume Assessment
            </h2>

          </div>


          <p
            className="
              text-gray-300
              leading-7
              text-sm
            "
          >
            {atsData.summary}
          </p>


          {/* QUICK STATS */}

          <div
            className="
              grid

              grid-cols-2
              sm:grid-cols-3

              gap-4

              mt-6
            "
          >

            <QuickStat
              label="Matched Keywords"
              value={
                atsData.keywordAnalysis
                  .matched.length
              }
              icon={
                <CheckCircle2
                  size={17}
                />
              }
              color="green"
            />


            <QuickStat
              label="Missing Keywords"
              value={
                atsData.keywordAnalysis
                  .missing.length
              }
              icon={
                <XCircle
                  size={17}
                />
              }
              color="red"
            />


            <QuickStat
              label="Sections Analyzed"
              value={
                atsData.sectionAnalysis
                  .length
              }
              icon={
                <FileText
                  size={17}
                />
              }
              color="blue"
            />

          </div>

        </div>

      </div>


      {/* ======================================================
          TABS
      ====================================================== */}

      <div
        className="
          flex
          overflow-x-auto

          gap-2

          border-b
          border-gray-700

          mb-6
        "
      >

        <TabButton
          active={
            activeTab === "overview"
          }
          onClick={() =>
            setActiveTab("overview")
          }
        >
          Overview
        </TabButton>


        <TabButton
          active={
            activeTab === "keywords"
          }
          onClick={() =>
            setActiveTab("keywords")
          }
        >
          Keywords
        </TabButton>


        <TabButton
          active={
            activeTab === "sections"
          }
          onClick={() =>
            setActiveTab("sections")
          }
        >
          Section Analysis
        </TabButton>


        <TabButton
          active={
            activeTab === "suggestions"
          }
          onClick={() =>
            setActiveTab("suggestions")
          }
        >
          Suggestions
        </TabButton>


        <TabButton
          active={
            activeTab === "checks"
          }
          onClick={() =>
            setActiveTab("checks")
          }
        >
          ATS Checks
        </TabButton>

      </div>


      {/* ======================================================
          OVERVIEW
      ====================================================== */}

      {activeTab === "overview" && (

        <div
          className="
            grid

            grid-cols-1
            xl:grid-cols-2

            gap-5
          "
        >

          <div
            className="
              rounded-2xl
              border
              border-gray-700

              bg-[#151a2b]

              p-6
            "
          >

            <SectionTitle
              icon={
                <TrendingUp
                  size={19}
                />
              }
              title="Score Breakdown"
            />


            <div
              className="
                space-y-5
              "
            >

              {Object.entries(
                atsData.scoreBreakdown
              ).map(
                ([key, value]) => (

                  <ScoreBar
                    key={key}
                    label={formatLabel(key)}
                    score={value}
                  />

                )
              )}

            </div>

          </div>


          <div
            className="
              rounded-2xl
              border
              border-gray-700

              bg-[#151a2b]

              p-6
            "
          >

            <SectionTitle
              icon={
                <Lightbulb
                  size={19}
                />
              }
              title="Resume Strengths"
            />


            <div
              className="
                space-y-3
              "
            >

              {atsData.strengths.map(
                (strength, index) => (

                  <div
                    key={index}

                    className="
                      flex
                      items-start
                      gap-3

                      p-3

                      rounded-xl

                      bg-green-400/5

                      border
                      border-green-400/10
                    "
                  >

                    <CheckCircle2
                      size={18}
                      className="
                        text-green-400
                        shrink-0
                        mt-0.5
                      "
                    />

                    <span
                      className="
                        text-sm
                        text-gray-300
                      "
                    >
                      {strength}
                    </span>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      )}


      {/* ======================================================
          KEYWORDS
      ====================================================== */}

      {activeTab === "keywords" && (

        <div
          className="
            grid

            grid-cols-1
            lg:grid-cols-3

            gap-5
          "
        >

          <KeywordCard
            title="Matched Keywords"
            icon={
              <CheckCircle2
                size={20}
              />
            }
            color="green"
            items={
              atsData.keywordAnalysis
                .matched
            }
          />


          <KeywordCard
            title="Missing Keywords"
            icon={
              <XCircle
                size={20}
              />
            }
            color="red"
            items={
              atsData.keywordAnalysis
                .missing
            }
          />


          <KeywordCard
            title="Recommended Keywords"
            icon={
              <Target
                size={20}
              />
            }
            color="blue"
            items={
              atsData.keywordAnalysis
                .recommended
            }
          />

        </div>

      )}


      {/* ======================================================
          SECTION ANALYSIS
      ====================================================== */}

      {activeTab === "sections" && (

        <div
          className="
            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]

            overflow-hidden
          "
        >

          <div
            className="
              p-5

              border-b
              border-gray-700
            "
          >

            <SectionTitle
              icon={
                <FileText
                  size={19}
                />
              }
              title="Resume Section Analysis"
            />

          </div>


          <div>

            {atsData.sectionAnalysis.map(
              (section, index) => {

                const isOpen =
                  expandedSection === index;

                return (

                  <div
                    key={index}

                    className="
                      border-b
                      border-gray-700
                      last:border-b-0
                    "
                  >

                    <button
                      type="button"

                      onClick={() =>
                        setExpandedSection(
                          isOpen
                            ? null
                            : index
                        )
                      }

                      className="
                        w-full

                        flex
                        items-center
                        justify-between

                        gap-4

                        p-5

                        hover:bg-white/[0.02]

                        transition

                        cursor-pointer
                      "
                    >

                      <div
                        className="
                          flex
                          items-center
                          gap-3
                        "
                      >

                        {getStatusIcon(
                          section.status
                        )}

                        <span
                          className="
                            text-sm
                            font-semibold
                          "
                        >
                          {section.section}
                        </span>

                      </div>


                      <div
                        className="
                          flex
                          items-center
                          gap-4
                        "
                      >

                        <span
                          className={`
                            text-sm
                            font-bold

                            ${getScoreColor(
                              section.score
                            )}
                          `}
                        >
                          {section.score}/100
                        </span>


                        {isOpen
                          ? (
                            <ChevronUp
                              size={18}
                              className="text-gray-500"
                            />
                          )
                          : (
                            <ChevronDown
                              size={18}
                              className="text-gray-500"
                            />
                          )}

                      </div>

                    </button>


                    {isOpen && (

                      <div
                        className="
                          px-5
                          pb-5
                          pt-0

                          ml-9
                        "
                      >

                        <div
                          className="
                            h-2

                            rounded-full

                            bg-gray-700

                            overflow-hidden

                            mb-3
                          "
                        >

                          <div
                            className={`
                              h-full
                              rounded-full

                              ${getScoreBarColor(
                                section.score
                              )}
                            `}
                            style={{
                              width:
                                `${section.score}%`,
                            }}
                          />

                        </div>


                        <p
                          className="
                            text-sm
                            text-gray-400
                            leading-6
                          "
                        >
                          {section.message}
                        </p>

                      </div>

                    )}

                  </div>

                );

              }
            )}

          </div>

        </div>

      )}


      {/* ======================================================
          SUGGESTIONS
      ====================================================== */}

      {activeTab === "suggestions" && (

        <div
          className="
            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]

            p-6
          "
        >

          <SectionTitle
            icon={
              <Sparkles
                size={19}
              />
            }
            title="AI Improvement Suggestions"
          />


          <div
            className="
              space-y-4
            "
          >

            {atsData.improvements.map(
              (suggestion, index) => (

                <div
                  key={index}

                  className="
                    flex
                    items-start
                    gap-4

                    p-4

                    rounded-xl

                    border
                    border-gray-700

                    bg-[#101522]
                  "
                >

                  <div
                    className="
                      w-8
                      h-8

                      shrink-0

                      rounded-lg

                      bg-yellow-400/10

                      flex
                      items-center
                      justify-center
                    "
                  >

                    <Lightbulb
                      size={17}
                      className="
                        text-yellow-400
                      "
                    />

                  </div>


                  <div>

                    <div
                      className="
                        text-sm
                        font-semibold

                        mb-1
                      "
                    >
                      Improvement {index + 1}
                    </div>


                    <p
                      className="
                        text-sm
                        text-gray-400
                        leading-6
                      "
                    >
                      {suggestion}
                    </p>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      )}


      {/* ======================================================
          ATS CHECKS
      ====================================================== */}

      {activeTab === "checks" && (

        <div
          className="
            grid

            grid-cols-1
            md:grid-cols-2

            gap-4
          "
        >

          {atsData.atsChecks.map(
            (check, index) => (

              <div
                key={index}

                className="
                  rounded-2xl

                  border
                  border-gray-700

                  bg-[#151a2b]

                  p-5
                "
              >

                <div
                  className="
                    flex
                    items-start
                    justify-between

                    gap-4
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >

                    {check.status ===
                    "pass"
                      ? (
                        <CheckCircle2
                          size={20}
                          className="
                            text-green-400
                          "
                        />
                      )
                      : (
                        <AlertTriangle
                          size={20}
                          className="
                            text-yellow-400
                          "
                        />
                      )}


                    <h3
                      className="
                        text-sm
                        font-semibold
                      "
                    >
                      {check.name}
                    </h3>

                  </div>


                  <span
                    className={`
                      text-xs
                      font-semibold

                      px-2.5
                      py-1

                      rounded-full

                      ${
                        check.status ===
                        "pass"
                          ? `
                            bg-green-400/10
                            text-green-400
                          `
                          : `
                            bg-yellow-400/10
                            text-yellow-400
                          `
                      }
                    `}
                  >
                    {check.status ===
                    "pass"
                      ? "PASS"
                      : "REVIEW"}
                  </span>

                </div>


                <p
                  className="
                    text-sm
                    text-gray-400

                    leading-6

                    mt-4
                  "
                >
                  {check.description}
                </p>

              </div>

            )
          )}

        </div>

      )}


      {/* ======================================================
          TARGET ROLE CARD
      ====================================================== */}

      <div
        className="
          mt-6

          rounded-2xl

          border
          border-blue-400/20

          bg-blue-400/5

          p-5
        "
      >

        <div
          className="
            flex
            items-start
            gap-4
          "
        >

          <div
            className="
              w-10
              h-10

              shrink-0

              rounded-xl

              bg-blue-400/10

              flex
              items-center
              justify-center
            "
          >

            <Briefcase
              size={20}
              className="
                text-blue-400
              "
            />

          </div>


          <div>

            <h3
              className="
                font-semibold
                text-sm
                mb-1
              "
            >
              Target Role Matching
            </h3>


            <p
              className="
                text-sm
                text-gray-400
                leading-6
              "
            >
              This ATS analysis is currently using
              manual sample data. Once you connect
              your job description and ATS API, this
              section can calculate role-specific
              keyword matching automatically.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
};


// ============================================================
// QUICK STAT
// ============================================================

const QuickStat = ({
  label,
  value,
  icon,
  color,
}) => {

  const colors = {

    green: {
      box:
        "bg-green-400/5 border-green-400/10",
      text:
        "text-green-400",
    },

    red: {
      box:
        "bg-red-400/5 border-red-400/10",
      text:
        "text-red-400",
    },

    blue: {
      box:
        "bg-blue-400/5 border-blue-400/10",
      text:
        "text-blue-400",
    },

  };


  return (

    <div
      className={`
        p-4

        rounded-xl

        border

        ${colors[color].box}
      `}
    >

      <div
        className={`
          flex
          items-center
          gap-2

          mb-2

          ${colors[color].text}
        `}
      >

        {icon}

        <span
          className="
            text-xs
          "
        >
          {label}
        </span>

      </div>


      <div
        className="
          text-2xl
          font-bold
        "
      >
        {value}
      </div>

    </div>

  );

};


// ============================================================
// SCORE BAR
// ============================================================

const ScoreBar = ({
  label,
  score,
}) => {

  const getBarColor = () => {

    if (score >= 85) {
      return "bg-green-400";
    }

    if (score >= 70) {
      return "bg-yellow-400";
    }

    return "bg-red-400";

  };


  return (

    <div>

      <div
        className="
          flex
          justify-between

          mb-2
        "
      >

        <span
          className="
            text-sm
            text-gray-300
          "
        >
          {label}
        </span>


        <span
          className="
            text-sm
            font-semibold
          "
        >
          {score}%
        </span>

      </div>


      <div
        className="
          h-2

          rounded-full

          bg-gray-700

          overflow-hidden
        "
      >

        <div
          className={`
            h-full
            rounded-full

            ${getBarColor()}
          `}

          style={{
            width: `${score}%`,
          }}
        />

      </div>

    </div>

  );

};


// ============================================================
// KEYWORD CARD
// ============================================================

const KeywordCard = ({
  title,
  icon,
  color,
  items,
}) => {

  const colorMap = {

    green: {
      border:
        "border-green-400/20",
      bg:
        "bg-green-400/5",
      text:
        "text-green-400",
      badge:
        "bg-green-400/10",
    },

    red: {
      border:
        "border-red-400/20",
      bg:
        "bg-red-400/5",
      text:
        "text-red-400",
      badge:
        "bg-red-400/10",
    },

    blue: {
      border:
        "border-blue-400/20",
      bg:
        "bg-blue-400/5",
      text:
        "text-blue-400",
      badge:
        "bg-blue-400/10",
    },

  };


  const theme =
    colorMap[color];


  return (

    <div
      className={`
        rounded-2xl

        border

        ${theme.border}

        ${theme.bg}

        p-5
      `}
    >

      <div
        className={`
          flex
          items-center
          gap-2

          mb-5

          ${theme.text}
        `}
      >

        {icon}

        <h3
          className="
            font-semibold
            text-sm
          "
        >
          {title}
        </h3>

      </div>


      <div
        className="
          flex
          flex-wrap
          gap-2
        "
      >

        {items.length > 0
          ? items.map(
              (item, index) => (

                <span
                  key={index}

                  className={`
                    px-3
                    py-1.5

                    rounded-lg

                    text-xs

                    ${theme.badge}

                    ${theme.text}
                  `}
                >
                  {item}
                </span>

              )
            )
          : (

            <span
              className="
                text-sm
                text-gray-500
              "
            >
              No keywords found.
            </span>

          )}

      </div>

    </div>

  );

};


// ============================================================
// SECTION TITLE
// ============================================================

const SectionTitle = ({
  icon,
  title,
}) => {

  return (

    <div
      className="
        flex
        items-center
        gap-2

        mb-5
      "
    >

      <span
        className="
          text-green-400
        "
      >
        {icon}
      </span>


      <h2
        className="
          text-lg
          font-bold
        "
      >
        {title}
      </h2>

    </div>

  );

};


// ============================================================
// TAB BUTTON
// ============================================================

const TabButton = ({
  active,
  onClick,
  children,
}) => {

  return (

    <button
      type="button"

      onClick={onClick}

      className={`
        shrink-0

        px-4
        py-3

        text-sm
        font-medium

        border-b-2

        transition

        cursor-pointer

        ${
          active
            ? `
              text-green-400
              border-green-400
            `
            : `
              text-gray-500
              border-transparent
              hover:text-gray-300
            `
        }
      `}
    >
      {children}
    </button>

  );

};


// ============================================================
// LABEL FORMATTER
// ============================================================

const formatLabel = (
  text
) => {

  return text
    .replace(
      /([A-Z])/g,
      " $1"
    )
    .replace(
      /^./,
      (char) =>
        char.toUpperCase()
    );

};


export default ATSAnalyzer;