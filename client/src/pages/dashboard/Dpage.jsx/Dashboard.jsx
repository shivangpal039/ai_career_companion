import React from "react";
import {
  FileText,
  Brain,
  Target,
  TrendingUp,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  FolderGit2,
  BadgeCheck,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock3,
  Plus,
  BarChart3,
  Lightbulb,
  ChevronRight,
} from "lucide-react";

const Dashboard = () => {
  // =====================================================
  // MOCK DATA
  // Replace this with API data later
  // =====================================================

  const user = {
    name: "Shivang",
    role: "Full Stack Developer",
    profileCompletion: 78,
  };

  const stats = {
    atsScore: 82,
    profileScore: 78,
    skillsMatched: 18,
    totalSkills: 24,
  };

  const skills = [
    {
      name: "React",
      level: 92,
      type: "Framework",
    },
    {
      name: "JavaScript",
      level: 88,
      type: "Language",
    },
    {
      name: "Node.js",
      level: 82,
      type: "Backend",
    },
    {
      name: "MongoDB",
      level: 76,
      type: "Database",
    },
    {
      name: "Python",
      level: 70,
      type: "Language",
    },
  ];

  const missingSkills = [
    "Docker",
    "Redis",
    "AWS",
    "Testing",
  ];

  const activities = [
    {
      icon: FileText,
      title: "Resume updated",
      description: "You updated your professional summary",
      time: "2 hours ago",
    },
    {
      icon: Target,
      title: "ATS analysis completed",
      description: "Your resume received an ATS score of 82",
      time: "Yesterday",
    },
    {
      icon: Brain,
      title: "Skill added",
      description: "React was added to your skills",
      time: "2 days ago",
    },
    {
      icon: FolderGit2,
      title: "Project added",
      description: "AI Career Companion was added",
      time: "4 days ago",
    },
  ];

  const recommendations = [
    {
      title: "Add Docker to your skill set",
      description:
        "Docker appears frequently in Full Stack Developer job descriptions.",
      type: "Skill",
    },
    {
      title: "Improve your professional summary",
      description:
        "Your summary can be more targeted toward your selected role.",
      type: "Resume",
    },
    {
      title: "Add more measurable achievements",
      description:
        "Add numbers and results to your experience and project descriptions.",
      type: "ATS",
    },
  ];

  // =====================================================
  // QUICK ACTIONS
  // =====================================================

  const quickActions = [
    {
      icon: FileText,
      title: "Build Resume",
      description: "Create or edit your resume",
      action: "Open Builder",
    },
    {
      icon: Target,
      title: "Analyze Resume",
      description: "Check your ATS compatibility",
      action: "Analyze ATS",
    },
    {
      icon: Brain,
      title: "AI Career Coach",
      description: "Get personalized career guidance",
      action: "Start Chat",
    },
    {
      icon: TrendingUp,
      title: "Skill Roadmap",
      description: "Find what you should learn next",
      action: "View Roadmap",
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
      {/* =====================================================
          HEADER
      ===================================================== */}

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
              gap-2
              text-green-400
              text-sm
              font-medium
              mb-2
            "
          >
            <Sparkles size={16} />

            Career Dashboard
          </div>

          <h1
            className="
              text-2xl
              sm:text-3xl
              lg:text-4xl
              font-bold
            "
          >
            Good afternoon, {user.name}
          </h1>

          <p
            className="
              text-gray-400
              mt-2
              text-sm
              sm:text-base
            "
          >
            Track your resume, skills and career progress in one place.
          </p>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            border
            border-gray-700
            rounded-xl
            px-4
            py-3
            bg-[#111625]
          "
        >
          <div
            className="
              w-10
              h-10
              rounded-full
              bg-green-400/10
              border
              border-green-400/30
              flex
              items-center
              justify-center
              text-green-400
              font-bold
            "
          >
            {user.name.charAt(0)}
          </div>

          <div>
            <p className="text-sm font-semibold">
              {user.role}
            </p>

            <p className="text-xs text-gray-500">
              Target Role
            </p>
          </div>

          <button
            type="button"
            className="
              ml-2
              p-2
              rounded-lg
              hover:bg-gray-700
              text-gray-400
              hover:text-green-400
              transition
            "
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* =====================================================
          TOP STAT CARDS
      ===================================================== */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-4
          mb-6
        "
      >
        {/* ATS SCORE */}

        <StatCard
          icon={Target}
          title="ATS Score"
          value={`${stats.atsScore}`}
          suffix="/100"
          change="+8%"
          description="from last analysis"
        />

        {/* PROFILE SCORE */}

        <StatCard
          icon={Award}
          title="Profile Score"
          value={`${stats.profileScore}`}
          suffix="%"
          change="+12%"
          description="profile completion"
        />

        {/* SKILLS */}

        <StatCard
          icon={Brain}
          title="Skills Matched"
          value={`${stats.skillsMatched}`}
          suffix={`/${stats.totalSkills}`}
          change="+3"
          description="skills matched"
        />

        {/* PROFILE */}

        <StatCard
          icon={TrendingUp}
          title="Career Progress"
          value="74"
          suffix="%"
          change="+6%"
          description="overall progress"
        />
      </div>

      {/* =====================================================
          MAIN GRID
      ===================================================== */}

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
            RESUME CARD
        ================================================= */}

        <div
          className="
            xl:col-span-2
            border
            border-gray-700
            rounded-2xl
            bg-[#111625]
            overflow-hidden
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
              px-5
              py-4
              border-b
              border-gray-700
            "
          >
            <div>
              <h2 className="font-semibold text-lg">
                My Resume
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Your current resume
              </p>
            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                text-green-400
                bg-green-400/10
                px-3
                py-1.5
                rounded-lg
              "
            >
              <CheckCircle2 size={14} />

              Updated
            </div>
          </div>

          <div className="p-5">
            <div
              className="
                flex
                flex-col
                md:flex-row
                gap-5
              "
            >
              {/* RESUME PREVIEW */}

              <div
                className="
                  w-full
                  md:w-44
                  h-56
                  rounded-lg
                  bg-white
                  border
                  border-gray-600
                  overflow-hidden
                  shrink-0
                "
              >
                <div className="p-4 text-gray-800">
                  <div className="h-3 w-24 bg-gray-800 mb-2" />

                  <div className="h-2 w-20 bg-gray-300 mb-5" />

                  <div className="h-1.5 w-full bg-gray-300 mb-1" />
                  <div className="h-1.5 w-full bg-gray-300 mb-1" />
                  <div className="h-1.5 w-4/5 bg-gray-300 mb-4" />

                  <div className="h-2 w-16 bg-gray-800 mb-2" />

                  <div className="h-1.5 w-full bg-gray-300 mb-1" />
                  <div className="h-1.5 w-5/6 bg-gray-300 mb-1" />
                  <div className="h-1.5 w-full bg-gray-300 mb-4" />

                  <div className="h-2 w-20 bg-gray-800 mb-2" />

                  <div className="h-1.5 w-full bg-gray-300 mb-1" />
                  <div className="h-1.5 w-4/5 bg-gray-300" />
                </div>
              </div>

              {/* RESUME INFO */}

              <div className="flex-1">
                <div className="mb-5">
                  <h3 className="text-xl font-bold">
                    Full Stack Developer Resume
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    Template 1 · A4
                  </p>
                </div>

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-3
                    mb-5
                  "
                >
                  <MiniStat
                    label="ATS Score"
                    value="82"
                  />

                  <MiniStat
                    label="Sections"
                    value="8/8"
                  />

                  <MiniStat
                    label="Projects"
                    value="4"
                  />

                  <MiniStat
                    label="Certificates"
                    value="3"
                  />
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
                    className="
                      flex
                      items-center
                      gap-2
                      px-4
                      py-2.5
                      rounded-xl
                      bg-blue-600
                      hover:bg-blue-500
                      transition
                      text-sm
                      font-semibold
                    "
                  >
                    <FileText size={16} />

                    Edit Resume
                  </button>

                  <button
                    type="button"
                    className="
                      flex
                      items-center
                      gap-2
                      px-4
                      py-2.5
                      rounded-xl
                      border
                      border-gray-700
                      hover:border-green-400
                      hover:text-green-400
                      transition
                      text-sm
                      font-semibold
                    "
                  >
                    <Target size={16} />

                    Analyze ATS
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            PROFILE COMPLETION
        ================================================= */}

        <div
          className="
            border
            border-gray-700
            rounded-2xl
            bg-[#111625]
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
              <h2 className="font-semibold text-lg">
                Profile Progress
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Complete your profile
              </p>
            </div>

            <div
              className="
                w-11
                h-11
                rounded-full
                border-4
                border-green-400/20
                border-t-green-400
                flex
                items-center
                justify-center
              "
            >
              <span className="text-xs font-bold">
                {user.profileCompletion}%
              </span>
            </div>
          </div>

          <ProgressRow
            label="Personal Details"
            value={100}
          />

          <ProgressRow
            label="Professional Summary"
            value={90}
          />

          <ProgressRow
            label="Experience"
            value={80}
          />

          <ProgressRow
            label="Education"
            value={100}
          />

          <ProgressRow
            label="Skills"
            value={70}
          />

          <ProgressRow
            label="Projects"
            value={60}
          />

          <button
            type="button"
            className="
              w-full
              mt-5
              py-2.5
              rounded-xl
              border
              border-gray-700
              hover:border-green-400
              hover:text-green-400
              transition
              text-sm
              font-medium
            "
          >
            Complete Profile
          </button>
        </div>
      </div>

      {/* =====================================================
          SKILLS + AI RECOMMENDATIONS
      ===================================================== */}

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
            SKILL ANALYSIS
        ================================================= */}

        <div
          className="
            border
            border-gray-700
            rounded-2xl
            bg-[#111625]
            overflow-hidden
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
              px-5
              py-4
              border-b
              border-gray-700
            "
          >
            <div>
              <h2 className="font-semibold text-lg">
                Skill Analysis
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Based on your target role
              </p>
            </div>

            <BarChart3
              size={20}
              className="text-green-400"
            />
          </div>

          <div className="p-5">
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      mb-2
                    "
                  >
                    <div>
                      <span className="text-sm font-medium">
                        {skill.name}
                      </span>

                      <span className="text-xs text-gray-600 ml-2">
                        {skill.type}
                      </span>
                    </div>

                    <span className="text-xs text-gray-400">
                      {skill.level}%
                    </span>
                  </div>

                  <div
                    className="
                      h-2
                      rounded-full
                      bg-gray-800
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
                        width: `${skill.level}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              className="
                mt-6
                pt-5
                border-t
                border-gray-700
              "
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-3
                "
              >
                <h3 className="text-sm font-semibold">
                  Missing Skills
                </h3>

                <span
                  className="
                    text-xs
                    text-orange-400
                    bg-orange-400/10
                    px-2
                    py-1
                    rounded
                  "
                >
                  Recommended
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-3
                      py-1.5
                      rounded-lg
                      border
                      border-orange-400/20
                      bg-orange-400/5
                      text-orange-300
                      text-xs
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="
                flex
                items-center
                gap-2
                mt-5
                text-sm
                text-green-400
                hover:text-green-300
                transition
              "
            >
              View complete skill analysis

              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* =================================================
            AI RECOMMENDATIONS
        ================================================= */}

        <div
          className="
            border
            border-gray-700
            rounded-2xl
            bg-[#111625]
            overflow-hidden
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
              px-5
              py-4
              border-b
              border-gray-700
            "
          >
            <div>
              <h2 className="font-semibold text-lg">
                AI Recommendations
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Personalized suggestions for you
              </p>
            </div>

            <Sparkles
              size={20}
              className="text-green-400"
            />
          </div>

          <div className="p-5 space-y-4">
            {recommendations.map(
              (recommendation, index) => (
                <div
                  key={index}
                  className="
                    flex
                    gap-4
                    p-4
                    rounded-xl
                    border
                    border-gray-700
                    hover:border-gray-600
                    transition
                    group
                  "
                >
                  <div
                    className="
                      w-9
                      h-9
                      shrink-0
                      rounded-lg
                      bg-green-400/10
                      flex
                      items-center
                      justify-center
                      text-green-400
                    "
                  >
                    <Lightbulb size={18} />
                  </div>

                  <div className="flex-1">
                    <div
                      className="
                        flex
                        items-start
                        justify-between
                        gap-3
                      "
                    >
                      <h3 className="text-sm font-semibold">
                        {recommendation.title}
                      </h3>

                      <span
                        className="
                          text-[10px]
                          px-2
                          py-1
                          rounded
                          bg-gray-800
                          text-gray-400
                        "
                      >
                        {recommendation.type}
                      </span>
                    </div>

                    <p
                      className="
                        text-xs
                        text-gray-500
                        mt-1.5
                        leading-relaxed
                      "
                    >
                      {recommendation.description}
                    </p>

                    <button
                      type="button"
                      className="
                        mt-3
                        flex
                        items-center
                        gap-1
                        text-xs
                        text-green-400
                        hover:text-green-300
                      "
                    >
                      Improve

                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              )
            )}

            <button
              type="button"
              className="
                w-full
                py-2.5
                rounded-xl
                border
                border-gray-700
                hover:border-green-400
                hover:text-green-400
                transition
                text-sm
              "
            >
              View all AI recommendations
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================
          QUICK ACTIONS
      ===================================================== */}

      <div
        className="
          border
          border-gray-700
          rounded-2xl
          bg-[#111625]
          mb-6
        "
      >
        <div className="px-5 py-4 border-b border-gray-700">
          <h2 className="font-semibold text-lg">
            Quick Actions
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Continue building your career profile
          </p>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {quickActions.map(
            (action, index) => {
              const Icon = action.icon;

              return (
                <button
                  key={action.title}
                  type="button"
                  className={`
                    text-left
                    p-5
                    hover:bg-[#171d2d]
                    transition
                    group
                    ${
                      index !==
                      quickActions.length - 1
                        ? "border-b sm:border-r border-gray-700"
                        : ""
                    }
                  `}
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      mb-4
                    "
                  >
                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        bg-blue-500/10
                        text-blue-400
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Icon size={20} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="
                        text-gray-600
                        group-hover:text-green-400
                        transition
                      "
                    />
                  </div>

                  <h3 className="font-semibold text-sm">
                    {action.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {action.description}
                  </p>

                  <p
                    className="
                      text-xs
                      text-green-400
                      mt-4
                      font-medium
                    "
                  >
                    {action.action}
                  </p>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* =====================================================
          RECENT ACTIVITY
      ===================================================== */}

      <div
        className="
          border
          border-gray-700
          rounded-2xl
          bg-[#111625]
          overflow-hidden
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            px-5
            py-4
            border-b
            border-gray-700
          "
        >
          <div>
            <h2 className="font-semibold text-lg">
              Recent Activity
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Your latest career activity
            </p>
          </div>

          <button
            type="button"
            className="
              text-xs
              text-green-400
              hover:text-green-300
            "
          >
            View all
          </button>
        </div>

        <div>
          {activities.map(
            (activity, index) => {
              const Icon = activity.icon;

              return (
                <div
                  key={index}
                  className="
                    flex
                    items-center
                    gap-4
                    px-5
                    py-4
                    border-b
                    border-gray-800
                    last:border-b-0
                  "
                >
                  <div
                    className="
                      w-9
                      h-9
                      rounded-lg
                      bg-gray-800
                      flex
                      items-center
                      justify-center
                      text-gray-400
                    "
                  >
                    <Icon size={17} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      {activity.title}
                    </p>

                    <p
                      className="
                        text-xs
                        text-gray-500
                        mt-1
                        truncate
                      "
                    >
                      {activity.description}
                    </p>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-1.5
                      text-xs
                      text-gray-600
                      shrink-0
                    "
                  >
                    <Clock3 size={13} />

                    {activity.time}
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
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
  suffix,
  change,
  description,
}) => {
  return (
    <div
      className="
        border
        border-gray-700
        rounded-2xl
        bg-[#111625]
        p-5
        hover:border-gray-600
        transition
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
        <div
          className="
            w-10
            h-10
            rounded-xl
            bg-green-400/10
            flex
            items-center
            justify-center
            text-green-400
          "
        >
          <Icon size={19} />
        </div>

        <span
          className="
            text-xs
            text-green-400
            bg-green-400/10
            px-2
            py-1
            rounded-lg
          "
        >
          {change}
        </span>
      </div>

      <p className="text-xs text-gray-500">
        {title}
      </p>

      <div
        className="
          flex
          items-baseline
          gap-1
          mt-1
        "
      >
        <span className="text-3xl font-bold">
          {value}
        </span>

        <span className="text-sm text-gray-500">
          {suffix}
        </span>
      </div>

      <p className="text-xs text-gray-600 mt-2">
        {description}
      </p>
    </div>
  );
};

// =====================================================
// MINI STAT
// =====================================================

const MiniStat = ({
  label,
  value,
}) => {
  return (
    <div
      className="
        rounded-xl
        bg-[#0d1220]
        border
        border-gray-800
        p-3
      "
    >
      <p className="text-[11px] text-gray-600">
        {label}
      </p>

      <p className="text-sm font-bold mt-1">
        {value}
      </p>
    </div>
  );
};

// =====================================================
// PROGRESS ROW
// =====================================================

const ProgressRow = ({
  label,
  value,
}) => {
  return (
    <div className="mb-4">
      <div
        className="
          flex
          justify-between
          items-center
          mb-1.5
        "
      >
        <span className="text-xs text-gray-400">
          {label}
        </span>

        <span className="text-xs text-gray-600">
          {value}%
        </span>
      </div>

      <div
        className="
          h-1.5
          rounded-full
          bg-gray-800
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
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
};

export default Dashboard;