import React, { useState } from "react";
import {
  Brain,
  Sparkles,
  Target,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  TrendingUp,
  Clock3,
  ChevronRight,
  Plus,
  X,
} from "lucide-react";

const SkillGap = () => {
  // =====================================================
  // STATE
  // =====================================================

  const [role, setRole] = useState("Frontend Developer");

  const [analyzed, setAnalyzed] = useState(true);

  const [customSkill, setCustomSkill] = useState("");

  const [currentSkills, setCurrentSkills] = useState([
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
  ]);

  // =====================================================
  // ROLE DATA
  // =====================================================

  const roleData = {
    "Frontend Developer": {
      description:
        "Build modern, responsive and scalable web applications.",
      requiredSkills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Git",
        "TypeScript",
        "Next.js",
        "Testing",
        "Performance Optimization",
      ],
    },

    "Backend Developer": {
      description:
        "Build scalable APIs, services and backend systems.",
      requiredSkills: [
        "Node.js",
        "Express",
        "MongoDB",
        "REST API",
        "Authentication",
        "Git",
        "Docker",
        "Redis",
        "System Design",
      ],
    },

    "Full Stack Developer": {
      description:
        "Develop complete web applications from frontend to backend.",
      requiredSkills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "REST API",
        "Docker",
        "System Design",
      ],
    },

    "AI / ML Engineer": {
      description:
        "Build intelligent systems using machine learning and AI.",
      requiredSkills: [
        "Python",
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "TensorFlow",
        "PyTorch",
        "Deep Learning",
        "NLP",
        "LLMs",
      ],
    },
  };

  const selectedRole = roleData[role];

  // =====================================================
  // ADD CUSTOM SKILL
  // =====================================================

  const addSkill = () => {
    const skill = customSkill.trim();

    if (!skill) return;

    if (!currentSkills.includes(skill)) {
      setCurrentSkills((prev) => [...prev, skill]);
    }

    setCustomSkill("");
  };

  // =====================================================
  // REMOVE SKILL
  // =====================================================

  const removeSkill = (skill) => {
    setCurrentSkills((prev) =>
      prev.filter((item) => item !== skill)
    );
  };

  // =====================================================
  // ANALYZE
  // =====================================================

  const analyzeSkillGap = () => {
    setAnalyzed(true);
  };

  // =====================================================
  // SKILL ANALYSIS
  // =====================================================

  const matchedSkills =
    selectedRole.requiredSkills.filter((skill) =>
      currentSkills.some(
        (current) =>
          current.toLowerCase() === skill.toLowerCase()
      )
    );

  const missingSkills =
    selectedRole.requiredSkills.filter(
      (skill) =>
        !currentSkills.some(
          (current) =>
            current.toLowerCase() === skill.toLowerCase()
        )
    );

  const matchPercentage = Math.round(
    (matchedSkills.length /
      selectedRole.requiredSkills.length) *
      100
  );

  // =====================================================
  // SKILL LEVEL DATA
  // =====================================================

  const skillLevels = {
    HTML: 90,
    CSS: 85,
    JavaScript: 78,
    React: 72,
    Git: 70,
    TypeScript: 30,
    "Next.js": 20,
    Testing: 25,
    "Performance Optimization": 35,
    "Node.js": 60,
    Express: 55,
    MongoDB: 65,
    Python: 70,
    NumPy: 65,
    Pandas: 70,
    "Scikit-learn": 55,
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
                bg-blue-600/20
                border
                border-blue-500/30
                flex
                items-center
                justify-center
              "
            >
              <Brain
                size={22}
                className="text-blue-400"
              />
            </div>

            <h1
              className="
                text-2xl
                sm:text-3xl
                font-bold
              "
            >
              Skill Gap Analysis
            </h1>

          </div>

          <p
            className="
              text-sm
              sm:text-base
              text-gray-400
            "
          >
            Discover what skills you need to learn for
            your target career.
          </p>

        </div>

        <button
          onClick={analyzeSkillGap}
          className="
            flex
            items-center
            justify-center
            gap-2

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
          <Sparkles size={18} />
          Analyze Skill Gap
        </button>

      </div>


      {/* =================================================
          ROLE SELECTION
      ================================================= */}

      <div
        className="
          mt-8

          border
          border-gray-700

          rounded-2xl

          bg-[#151a2b]

          p-5
        "
      >

        <div
          className="
            flex
            flex-col
            lg:flex-row
            lg:items-end
            gap-5
          "
        >

          <div className="flex-1">

            <label
              className="
                block
                text-sm
                text-gray-400
                mb-2
              "
            >
              Target Career Role
            </label>

            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setAnalyzed(false);
              }}
              className="
                w-full

                h-11

                px-3

                rounded-lg

                border
                border-gray-700

                bg-[#0f1424]

                text-gray-200

                outline-none

                focus:border-green-400

                cursor-pointer
              "
            >

              {Object.keys(roleData).map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-[#0f1424]"
                  >
                    {item}
                  </option>
                )
              )}

            </select>

          </div>


          <div
            className="
              flex-1
              rounded-xl
              border
              border-gray-700
              bg-[#0f1424]
              p-4
            "
          >

            <div
              className="
                flex
                items-center
                gap-2
                text-green-400
                text-sm
                font-semibold
              "
            >
              <Target size={17} />
              Target
            </div>

            <p
              className="
                text-sm
                text-gray-400
                mt-1
              "
            >
              {selectedRole.description}
            </p>

          </div>

        </div>

      </div>


      {/* =================================================
          OVERVIEW CARDS
      ================================================= */}

      {analyzed && (
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-4
            mt-6
          "
        >

          {/* MATCH */}

          <StatCard
            icon={Target}
            title="Skill Match"
            value={`${matchPercentage}%`}
            description="Role compatibility"
            iconClass="text-green-400"
          />

          {/* MATCHED */}

          <StatCard
            icon={CheckCircle2}
            title="Matched Skills"
            value={matchedSkills.length}
            description="Skills you already have"
            iconClass="text-green-400"
          />

          {/* MISSING */}

          <StatCard
            icon={AlertTriangle}
            title="Missing Skills"
            value={missingSkills.length}
            description="Skills to improve"
            iconClass="text-red-400"
          />

          {/* REQUIRED */}

          <StatCard
            icon={TrendingUp}
            title="Required Skills"
            value={selectedRole.requiredSkills.length}
            description="For your target role"
            iconClass="text-blue-400"
          />

        </div>
      )}


      {/* =================================================
          MAIN GRID
      ================================================= */}

      {analyzed && (
        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-3
            gap-6
            mt-6
          "
        >

          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div
            className="
              xl:col-span-2
              space-y-6
            "
          >

            {/* =================================================
                SKILL MATCH
            ================================================= */}

            <div
              className="
                border
                border-gray-700
                rounded-2xl
                bg-[#151a2b]
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-5
                "
              >

                <div>

                  <h2
                    className="
                      text-lg
                      font-bold
                    "
                  >
                    Your Skill Profile
                  </h2>

                  <p
                    className="
                      text-sm
                      text-gray-500
                      mt-1
                    "
                  >
                    Compare your current skills with
                    the target role.
                  </p>

                </div>

                <span
                  className="
                    text-green-400
                    font-bold
                  "
                >
                  {matchPercentage}%
                </span>

              </div>


              {/* PROGRESS */}

              <div
                className="
                  w-full
                  h-3
                  rounded-full
                  bg-[#0f1424]
                  overflow-hidden
                "
              >

                <div
                  className="
                    h-full
                    bg-green-400
                    rounded-full
                    transition-all
                    duration-700
                  "
                  style={{
                    width: `${matchPercentage}%`,
                  }}
                />

              </div>


              {/* MATCHED */}

              <div className="mt-6">

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    mb-3
                  "
                >

                  <CheckCircle2
                    size={18}
                    className="text-green-400"
                  />

                  <h3
                    className="
                      text-sm
                      font-semibold
                    "
                  >
                    Skills You Have
                  </h3>

                </div>


                <div
                  className="
                    flex
                    flex-wrap
                    gap-2
                  "
                >

                  {matchedSkills.map(
                    (skill) => (
                      <span
                        key={skill}
                        className="
                          px-3
                          py-1.5
                          rounded-lg
                          border
                          border-green-500/30
                          bg-green-400/10
                          text-green-400
                          text-sm
                        "
                      >
                        {skill}
                      </span>
                    )
                  )}

                </div>

              </div>


              {/* MISSING */}

              <div className="mt-7">

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    mb-3
                  "
                >

                  <AlertTriangle
                    size={18}
                    className="text-red-400"
                  />

                  <h3
                    className="
                      text-sm
                      font-semibold
                    "
                  >
                    Skills You Need
                  </h3>

                </div>


                <div
                  className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    gap-3
                  "
                >

                  {missingSkills.map(
                    (skill, index) => (

                      <SkillGapCard
                        key={skill}
                        skill={skill}
                        priority={
                          index < 2
                            ? "High"
                            : "Medium"
                        }
                        level={
                          skillLevels[skill] || 15
                        }
                      />

                    )
                  )}

                </div>

              </div>

            </div>


            {/* =================================================
                CURRENT SKILLS
            ================================================= */}

            <div
              className="
                border
                border-gray-700
                rounded-2xl
                bg-[#151a2b]
                p-5
              "
            >

              <h2
                className="
                  text-lg
                  font-bold
                "
              >
                Your Current Skills
              </h2>

              <p
                className="
                  text-sm
                  text-gray-500
                  mt-1
                  mb-5
                "
              >
                Add or remove skills to improve
                your analysis.
              </p>


              <div
                className="
                  flex
                  flex-wrap
                  gap-2
                  mb-4
                "
              >

                {currentSkills.map(
                  (skill) => (

                    <div
                      key={skill}
                      className="
                        flex
                        items-center
                        gap-2
                        px-3
                        py-2
                        rounded-xl
                        border
                        border-gray-600
                        bg-[#0f1424]
                        text-green-400
                        text-sm
                      "
                    >

                      {skill}

                      <button
                        onClick={() =>
                          removeSkill(skill)
                        }
                        className="
                          text-gray-500
                          hover:text-red-400
                          cursor-pointer
                        "
                      >
                        <X size={14} />
                      </button>

                    </div>

                  )
                )}

              </div>


              <div
                className="
                  flex
                  gap-2
                "
              >

                <input
                  value={customSkill}
                  onChange={(e) =>
                    setCustomSkill(
                      e.target.value
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      addSkill();
                    }
                  }}
                  placeholder="Add a skill..."
                  className="
                    flex-1

                    h-10

                    px-3

                    rounded-lg

                    border
                    border-gray-700

                    bg-transparent

                    text-gray-200

                    outline-none

                    focus:border-green-400
                  "
                />

                <button
                  onClick={addSkill}
                  className="
                    w-10
                    h-10
                    rounded-lg
                    bg-blue-600
                    flex
                    items-center
                    justify-center
                    hover:bg-blue-500
                    cursor-pointer
                  "
                >
                  <Plus size={19} />
                </button>

              </div>

            </div>

          </div>


          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div
            className="
              space-y-6
            "
          >

            {/* =================================================
                AI RECOMMENDATION
            ================================================= */}

            <div
              className="
                border
                border-green-500/20
                rounded-2xl
                bg-[#151a2b]
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-4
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

                  <Sparkles
                    size={20}
                    className="text-green-400"
                  />

                </div>

                <div>

                  <h2
                    className="
                      font-bold
                    "
                  >
                    AI Recommendation
                  </h2>

                  <p
                    className="
                      text-xs
                      text-gray-500
                    "
                  >
                    Personalized for you
                  </p>

                </div>

              </div>


              <p
                className="
                  text-sm
                  text-gray-400
                  leading-6
                "
              >
                Your strongest foundation is in
                frontend development. Focus next on
                TypeScript, Next.js and testing to
                become more competitive for
                {role} positions.
              </p>


              <div
                className="
                  mt-5
                  p-4
                  rounded-xl
                  bg-[#0f1424]
                  border
                  border-gray-700
                "
              >

                <p
                  className="
                    text-xs
                    text-gray-500
                    uppercase
                    tracking-wider
                  "
                >
                  Recommended Priority
                </p>

                <p
                  className="
                    mt-2
                    text-sm
                    text-green-400
                    font-semibold
                  "
                >
                  TypeScript → Next.js → Testing
                </p>

              </div>

            </div>


            {/* =================================================
                LEARNING PLAN
            ================================================= */}

            <div
              className="
                border
                border-gray-700
                rounded-2xl
                bg-[#151a2b]
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-5
                "
              >

                <div>

                  <h2
                    className="
                      text-lg
                      font-bold
                    "
                  >
                    Learning Plan
                  </h2>

                  <p
                    className="
                      text-xs
                      text-gray-500
                      mt-1
                    "
                  >
                    Suggested learning order
                  </p>

                </div>

                <BookOpen
                  size={20}
                  className="text-blue-400"
                />

              </div>


              <LearningItem
                number="01"
                title="TypeScript"
                time="2 weeks"
                description="Types, interfaces and generics."
              />

              <LearningItem
                number="02"
                title="Next.js"
                time="2 weeks"
                description="Routing, SSR and full-stack React."
              />

              <LearningItem
                number="03"
                title="Testing"
                time="1 week"
                description="Unit and component testing."
              />

              <LearningItem
                number="04"
                title="Performance"
                time="1 week"
                description="Optimization and Core Web Vitals."
              />

            </div>


            {/* =================================================
                CAREER SCORE
            ================================================= */}

            <div
              className="
                border
                border-gray-700
                rounded-2xl
                bg-[#151a2b]
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-4
                "
              >

                <TrendingUp
                  size={20}
                  className="text-green-400"
                />

                <h2
                  className="
                    font-bold
                  "
                >
                  Career Readiness
                </h2>

              </div>


              <div
                className="
                  flex
                  items-end
                  gap-2
                "
              >

                <span
                  className="
                    text-4xl
                    font-bold
                    text-green-400
                  "
                >
                  {matchPercentage}%
                </span>

                <span
                  className="
                    text-sm
                    text-gray-500
                    mb-1
                  "
                >
                  ready
                </span>

              </div>


              <p
                className="
                  text-sm
                  text-gray-500
                  mt-3
                "
              >
                Complete the high-priority skills
                to improve your readiness score.
              </p>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};


// =====================================================
// STAT CARD
// =====================================================

const StatCard = ({
  icon: Icon,
  title,
  value,
  description,
  iconClass,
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

      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        <div>

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            {title}
          </p>

          <p
            className="
              text-2xl
              font-bold
              mt-1
            "
          >
            {value}
          </p>

        </div>

        <Icon
          size={22}
          className={iconClass}
        />

      </div>

      <p
        className="
          text-xs
          text-gray-600
          mt-3
        "
      >
        {description}
      </p>

    </div>
  );
};


// =====================================================
// SKILL GAP CARD
// =====================================================

const SkillGapCard = ({
  skill,
  priority,
  level,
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

      <div
        className="
          flex
          items-center
          justify-between
          gap-3
        "
      >

        <div>

          <h4
            className="
              text-sm
              font-semibold
            "
          >
            {skill}
          </h4>

          <div
            className="
              flex
              items-center
              gap-2
              mt-1
            "
          >

            <Clock3
              size={13}
              className="text-gray-500"
            />

            <span
              className="
                text-xs
                text-gray-500
              "
            >
              Needs improvement
            </span>

          </div>

        </div>


        <span
          className={`
            text-xs
            px-2
            py-1
            rounded-md
            ${
              priority === "High"
                ? "bg-red-400/10 text-red-400"
                : "bg-amber-400/10 text-amber-400"
            }
          `}
        >
          {priority}
        </span>

      </div>


      <div className="mt-4">

        <div
          className="
            flex
            justify-between
            text-xs
            mb-2
          "
        >

          <span className="text-gray-500">
            Current level
          </span>

          <span className="text-gray-400">
            {level}%
          </span>

        </div>


        <div
          className="
            w-full
            h-2
            rounded-full
            bg-[#151a2b]
            overflow-hidden
          "
        >

          <div
            className="
              h-full
              bg-blue-400
              rounded-full
            "
            style={{
              width: `${level}%`,
            }}
          />

        </div>

      </div>

    </div>
  );
};


// =====================================================
// LEARNING ITEM
// =====================================================

const LearningItem = ({
  number,
  title,
  time,
  description,
}) => {

  return (
    <div
      className="
        flex
        gap-3
        mb-5
      "
    >

      <div
        className="
          w-9
          h-9
          shrink-0
          rounded-lg
          bg-blue-400/10
          border
          border-blue-400/20
          flex
          items-center
          justify-center
          text-xs
          font-bold
          text-blue-400
        "
      >
        {number}
      </div>


      <div className="flex-1">

        <div
          className="
            flex
            items-center
            justify-between
            gap-2
          "
        >

          <h4
            className="
              text-sm
              font-semibold
            "
          >
            {title}
          </h4>

          <span
            className="
              text-xs
              text-gray-500
            "
          >
            {time}
          </span>

        </div>

        <p
          className="
            text-xs
            text-gray-500
            mt-1
          "
        >
          {description}
        </p>

      </div>

      <ChevronRight
        size={16}
        className="
          text-gray-600
          mt-1
        "
      />

    </div>
  );
};


export default SkillGap;