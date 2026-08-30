import React from "react";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  FileText,
  Brain,
  Code2,
  Briefcase,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Activity,
} from "lucide-react";


export const Analytics = () => {

  // =====================================================
  // DEMO ANALYTICS DATA
  // =====================================================

  const stats = [
    {
      title: "Overall Progress",
      value: "72%",
      change: "+8.4%",
      positive: true,
      icon: TrendingUp,
      iconColor: "text-green-400",
      bg: "bg-green-400/10",
    },

    {
      title: "ATS Resume Score",
      value: "84",
      change: "+12",
      positive: true,
      icon: FileText,
      iconColor: "text-blue-400",
      bg: "bg-blue-400/10",
    },

    {
      title: "Skills Matched",
      value: "68%",
      change: "+5.2%",
      positive: true,
      icon: Brain,
      iconColor: "text-purple-400",
      bg: "bg-purple-400/10",
    },

    {
      title: "Career Readiness",
      value: "76%",
      change: "+4.8%",
      positive: true,
      icon: Target,
      iconColor: "text-amber-400",
      bg: "bg-amber-400/10",
    },
  ];


  // =====================================================
  // SKILL DATA
  // =====================================================

  const skills = [
    {
      name: "React",
      score: 88,
      level: "Advanced",
    },

    {
      name: "JavaScript",
      score: 82,
      level: "Advanced",
    },

    {
      name: "Node.js",
      score: 76,
      level: "Intermediate",
    },

    {
      name: "Python",
      score: 72,
      level: "Intermediate",
    },

    {
      name: "Machine Learning",
      score: 58,
      level: "Learning",
    },

    {
      name: "System Design",
      score: 44,
      level: "Beginner",
    },
  ];


  // =====================================================
  // WEEKLY ACTIVITY
  // =====================================================

  const weeklyActivity = [
    {
      day: "Mon",
      value: 45,
    },

    {
      day: "Tue",
      value: 65,
    },

    {
      day: "Wed",
      value: 52,
    },

    {
      day: "Thu",
      value: 78,
    },

    {
      day: "Fri",
      value: 68,
    },

    {
      day: "Sat",
      value: 88,
    },

    {
      day: "Sun",
      value: 72,
    },
  ];


  // =====================================================
  // CAREER AREAS
  // =====================================================

  const careerAreas = [
    {
      name: "Frontend Development",
      score: 86,
      icon: Code2,
    },

    {
      name: "Backend Development",
      score: 72,
      icon: Activity,
    },

    {
      name: "AI / Machine Learning",
      score: 61,
      icon: Brain,
    },

    {
      name: "Software Engineering",
      score: 78,
      icon: Briefcase,
    },
  ];


  // =====================================================
  // RECOMMENDATIONS
  // =====================================================

  const recommendations = [
    {
      title: "Improve System Design",
      description:
        "Your current system design readiness is below your other technical skills.",
      type: "warning",
      icon: AlertCircle,
    },

    {
      title: "Increase Machine Learning Skills",
      description:
        "Learn model deployment, transformers and MLOps to improve your AI profile.",
      type: "info",
      icon: Brain,
    },

    {
      title: "Optimize Resume Keywords",
      description:
        "Add more role-specific keywords to improve your ATS compatibility.",
      type: "success",
      icon: CheckCircle2,
    },
  ];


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

          mb-8
        "
      >

        <div>

          <div
            className="
              flex
              items-center

              gap-3

              mb-3
            "
          >

            <div
              className="
                w-10
                h-10

                flex
                items-center
                justify-center

                rounded-xl

                bg-blue-600
              "
            >

              <BarChart3
                size={20}
              />

            </div>


            <span
              className="
                text-sm

                font-medium

                text-green-400
              "
            >
              Career Analytics
            </span>

          </div>


          <h1
            className="
              text-2xl
              sm:text-3xl

              font-bold

              mb-2
            "
          >
            Your Career Analytics
          </h1>


          <p
            className="
              text-sm
              sm:text-base

              text-gray-400
            "
          >
            Track your skills, resume performance,
            career readiness and overall progress.
          </p>

        </div>


        {/* PERIOD */}

        <button
          type="button"

          className="
            flex
            items-center
            justify-center

            gap-2

            px-5
            py-3

            rounded-xl

            border
            border-gray-700

            bg-[#151a2b]

            text-sm

            font-medium

            text-gray-300

            hover:border-green-400
            hover:text-green-400

            transition

            cursor-pointer
          "
        >

          <Activity
            size={17}
          />

          Last 30 Days

        </button>

      </div>


      {/* =================================================
          STAT CARDS
      ================================================= */}

      <div
        className="
          grid

          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4

          gap-5

          mb-6
        "
      >

        {stats.map(
          (stat) => {

            const Icon =
              stat.icon;

            return (

              <div
                key={
                  stat.title
                }

                className="
                  border
                  border-gray-700

                  rounded-2xl

                  bg-[#151a2b]

                  p-5

                  hover:border-gray-600

                  transition
                "
              >

                <div
                  className="
                    flex

                    items-start
                    justify-between

                    mb-5
                  "
                >

                  <div
                    className={`
                      w-10
                      h-10

                      flex
                      items-center
                      justify-center

                      rounded-xl

                      ${stat.bg}
                    `}
                  >

                    <Icon
                      size={20}
                      className={
                        stat.iconColor
                      }
                    />

                  </div>


                  <div
                    className="
                      flex
                      items-center

                      gap-1

                      text-xs

                      text-green-400
                    "
                  >

                    <TrendingUp
                      size={13}
                    />

                    {stat.change}

                  </div>

                </div>


                <p
                  className="
                    text-sm

                    text-gray-400

                    mb-1
                  "
                >
                  {stat.title}
                </p>


                <h2
                  className="
                    text-3xl

                    font-bold
                  "
                >
                  {stat.value}
                </h2>

              </div>

            );

          }
        )}

      </div>


      {/* =================================================
          MAIN ANALYTICS GRID
      ================================================= */}

      <div
        className="
          grid

          grid-cols-1

          xl:grid-cols-3

          gap-6

          mb-6
        "
      >

        {/* =================================================
            ACTIVITY CHART
        ================================================= */}

        <div
          className="
            xl:col-span-2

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

              mb-8
            "
          >

            <div>

              <h2
                className="
                  text-lg

                  font-bold
                "
              >
                Weekly Activity
              </h2>


              <p
                className="
                  text-sm

                  text-gray-400

                  mt-1
                "
              >
                Your learning and career activity
              </p>

            </div>


            <Activity
              size={20}
              className="text-green-400"
            />

          </div>


          {/* CHART */}

          <div
            className="
              h-64

              flex

              items-end

              gap-3
              sm:gap-6
            "
          >

            {weeklyActivity.map(
              (item) => (

                <div
                  key={
                    item.day
                  }

                  className="
                    flex-1

                    h-full

                    flex
                    flex-col

                    justify-end

                    items-center

                    gap-3
                  "
                >

                  <div
                    className="
                      text-xs

                      text-gray-500
                    "
                  >
                    {item.value}%
                  </div>


                  <div
                    className="
                      w-full

                      max-w-[42px]

                      rounded-t-xl

                      bg-blue-600

                      hover:bg-green-400

                      transition

                      cursor-pointer
                    "
                    style={{
                      height:
                        `${item.value}%`,
                    }}
                  />

                  <span
                    className="
                      text-xs

                      text-gray-500
                    "
                  >
                    {item.day}
                  </span>

                </div>

              )
            )}

          </div>

        </div>


        {/* =================================================
            CAREER READINESS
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

              mb-6
            "
          >

            <div>

              <h2
                className="
                  text-lg

                  font-bold
                "
              >
                Career Readiness
              </h2>


              <p
                className="
                  text-sm

                  text-gray-400

                  mt-1
                "
              >
                Overall preparation
              </p>

            </div>


            <Target
              size={20}
              className="text-green-400"
            />

          </div>


          {/* SCORE */}

          <div
            className="
              flex

              justify-center

              mb-7
            "
          >

            <div
              className="
                w-36
                h-36

                rounded-full

                border-[10px]

                border-green-400/20

                flex
                items-center
                justify-center

                relative
              "
            >

              <div
                className="
                  absolute

                  inset-[-10px]

                  rounded-full

                  border-[10px]

                  border-green-400

                  border-r-transparent
                  border-b-transparent

                  rotate-[25deg]
                "
              />

              <div
                className="
                  text-center
                "
              >

                <div
                  className="
                    text-3xl

                    font-bold
                  "
                >
                  76%
                </div>


                <div
                  className="
                    text-xs

                    text-gray-400
                  "
                >
                  Ready
                </div>

              </div>

            </div>

          </div>


          {/* READINESS ITEMS */}

          <div
            className="
              space-y-4
            "
          >

            <ReadinessItem
              title="Technical Skills"
              value={82}
            />

            <ReadinessItem
              title="Resume"
              value={84}
            />

            <ReadinessItem
              title="Interview"
              value={65}
            />

            <ReadinessItem
              title="Projects"
              value={78}
            />

          </div>

        </div>

      </div>


      {/* =================================================
          SKILLS + CAREER AREAS
      ================================================= */}

      <div
        className="
          grid

          grid-cols-1

          xl:grid-cols-2

          gap-6

          mb-6
        "
      >

        {/* =================================================
            SKILLS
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

              mb-6
            "
          >

            <div>

              <h2
                className="
                  text-lg

                  font-bold
                "
              >
                Skill Performance
              </h2>


              <p
                className="
                  text-sm

                  text-gray-400

                  mt-1
                "
              >
                Your current technical skill levels
              </p>

            </div>


            <Brain
              size={20}
              className="text-green-400"
            />

          </div>


          <div
            className="
              space-y-5
            "
          >

            {skills.map(
              (skill) => (

                <div
                  key={
                    skill.name
                  }
                >

                  <div
                    className="
                      flex

                      items-center
                      justify-between

                      mb-2
                    "
                  >

                    <span
                      className="
                        text-sm

                        font-medium
                      "
                    >
                      {skill.name}
                    </span>


                    <span
                      className="
                        text-xs

                        text-gray-400
                      "
                    >
                      {skill.level}
                    </span>

                  </div>


                  <div
                    className="
                      h-2

                      rounded-full

                      bg-[#0f1424]

                      overflow-hidden
                    "
                  >

                    <div
                      className="
                        h-full

                        rounded-full

                        bg-green-400
                      "
                      style={{
                        width:
                          `${skill.score}%`,
                      }}
                    />

                  </div>


                  <div
                    className="
                      text-right

                      mt-1

                      text-xs

                      text-gray-500
                    "
                  >
                    {skill.score}%
                  </div>

                </div>

              )
            )}

          </div>

        </div>


        {/* =================================================
            CAREER AREAS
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

              mb-6
            "
          >

            <div>

              <h2
                className="
                  text-lg

                  font-bold
                "
              >
                Career Compatibility
              </h2>


              <p
                className="
                  text-sm

                  text-gray-400

                  mt-1
                "
              >
                Roles matching your current profile
              </p>

            </div>


            <Briefcase
              size={20}
              className="text-green-400"
            />

          </div>


          <div
            className="
              space-y-4
            "
          >

            {careerAreas.map(
              (area) => {

                const Icon =
                  area.icon;

                return (

                  <div
                    key={
                      area.name
                    }

                    className="
                      p-4

                      rounded-xl

                      border
                      border-gray-700

                      bg-[#0f1424]

                      hover:border-gray-600

                      transition
                    "
                  >

                    <div
                      className="
                        flex

                        items-center

                        gap-3
                      "
                    >

                      <div
                        className="
                          w-9
                          h-9

                          flex
                          items-center
                          justify-center

                          rounded-lg

                          bg-blue-600/10
                        "
                      >

                        <Icon
                          size={18}
                          className="text-blue-400"
                        />

                      </div>


                      <div
                        className="
                          flex-1
                        "
                      >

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

                              font-medium
                            "
                          >
                            {area.name}
                          </span>


                          <span
                            className="
                              text-xs

                              text-green-400
                            "
                          >
                            {area.score}%
                          </span>

                        </div>


                        <div
                          className="
                            h-1.5

                            rounded-full

                            bg-[#0b0f1c]

                            overflow-hidden
                          "
                        >

                          <div
                            className="
                              h-full

                              rounded-full

                              bg-blue-600
                            "
                            style={{
                              width:
                                `${area.score}%`,
                            }}
                          />

                        </div>

                      </div>

                    </div>

                  </div>

                );

              }
            )}

          </div>

        </div>

      </div>


      {/* =================================================
          BOTTOM SECTION
      ================================================= */}

      <div
        className="
          grid

          grid-cols-1

          xl:grid-cols-3

          gap-6
        "
      >

        {/* =================================================
            RECOMMENDATIONS
        ================================================= */}

        <div
          className="
            xl:col-span-2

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

              mb-6
            "
          >

            <div>

              <h2
                className="
                  text-lg

                  font-bold
                "
              >
                AI Recommendations
              </h2>


              <p
                className="
                  text-sm

                  text-gray-400

                  mt-1
                "
              >
                Areas where you can improve
              </p>

            </div>


            <Brain
              size={20}
              className="text-green-400"
            />

          </div>


          <div
            className="
              space-y-3
            "
          >

            {recommendations.map(
              (item) => {

                const Icon =
                  item.icon;

                return (

                  <div
                    key={
                      item.title
                    }

                    className="
                      flex

                      gap-4

                      p-4

                      rounded-xl

                      border
                      border-gray-700

                      bg-[#0f1424]

                      hover:border-gray-600

                      transition
                    "
                  >

                    <div
                      className="
                        shrink-0

                        w-10
                        h-10

                        rounded-xl

                        bg-blue-600/10

                        flex
                        items-center
                        justify-center
                      "
                    >

                      <Icon
                        size={19}
                        className="text-green-400"
                      />

                    </div>


                    <div
                      className="
                        flex-1
                      "
                    >

                      <h3
                        className="
                          text-sm

                          font-bold

                          mb-1
                        "
                      >
                        {item.title}
                      </h3>


                      <p
                        className="
                          text-sm

                          text-gray-400

                          leading-6
                        "
                      >
                        {item.description}
                      </p>

                    </div>


                    <ArrowUpRight
                      size={17}
                      className="
                        shrink-0

                        text-gray-600

                        mt-1
                      "
                    />

                  </div>

                );

              }
            )}

          </div>

        </div>


        {/* =================================================
            ACHIEVEMENTS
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

              mb-6
            "
          >

            <div>

              <h2
                className="
                  text-lg

                  font-bold
                "
              >
                Achievements
              </h2>


              <p
                className="
                  text-sm

                  text-gray-400

                  mt-1
                "
              >
                Your recent milestones
              </p>

            </div>


            <Award
              size={20}
              className="text-green-400"
            />

          </div>


          <div
            className="
              space-y-5
            "
          >

            <Achievement
              title="ATS Score Improved"
              value="84"
            />

            <Achievement
              title="Projects Completed"
              value="6"
            />

            <Achievement
              title="Skills Learned"
              value="18"
            />

            <Achievement
              title="Coding Problems"
              value="124"
            />

          </div>


          <button
            type="button"

            className="
              w-full

              mt-6

              flex
              items-center
              justify-center

              gap-2

              rounded-xl

              border
              border-gray-700

              bg-transparent

              px-4
              py-3

              text-sm

              font-bold

              text-gray-300

              hover:border-green-400

              hover:text-green-400

              transition

              cursor-pointer
            "
          >

            View All Progress

            <ArrowUpRight
              size={16}
            />

          </button>

        </div>

      </div>

    </div>

  );
};


// =====================================================
// READINESS ITEM
// =====================================================

const ReadinessItem = ({
  title,
  value,
}) => {

  return (

    <div>

      <div
        className="
          flex

          items-center
          justify-between

          mb-2
        "
      >

        <span
          className="
            text-xs

            text-gray-400
          "
        >
          {title}
        </span>


        <span
          className="
            text-xs

            font-medium

            text-gray-300
          "
        >
          {value}%
        </span>

      </div>


      <div
        className="
          h-1.5

          rounded-full

          bg-[#0f1424]

          overflow-hidden
        "
      >

        <div
          className="
            h-full

            rounded-full

            bg-green-400
          "
          style={{
            width:
              `${value}%`,
          }}
        />

      </div>

    </div>

  );

};


// =====================================================
// ACHIEVEMENT
// =====================================================

const Achievement = ({
  title,
  value,
}) => {

  return (

    <div
      className="
        flex

        items-center

        gap-3
      "
    >

      <div
        className="
          w-9
          h-9

          flex
          items-center
          justify-center

          rounded-lg

          bg-green-400/10
        "
      >

        <CheckCircle2
          size={18}
          className="text-green-400"
        />

      </div>


      <div
        className="
          flex-1
        "
      >

        <p
          className="
            text-sm

            text-gray-400
          "
        >
          {title}
        </p>

      </div>


      <span
        className="
          text-lg

          font-bold
        "
      >
        {value}
      </span>

    </div>

  );

};


export default Analytics;