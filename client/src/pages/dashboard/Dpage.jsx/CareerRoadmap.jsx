import React, { useState } from "react";
import {
  Map,
  Sparkles,
  Target,
  CheckCircle2,
  Circle,
  Lock,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Code2,
  Briefcase,
  Award,
  Clock,
  TrendingUp,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

const CareerRoadmap = () => {
  // =====================================================
  // STATE
  // =====================================================

  const [selectedRole, setSelectedRole] = useState("Full Stack Developer");

  const [expandedPhase, setExpandedPhase] = useState(1);

  const [completedTasks, setCompletedTasks] = useState({
    "1-1": true,
    "1-2": true,
    "1-3": false,
    "2-1": false,
    "2-2": false,
    "2-3": false,
    "3-1": false,
    "3-2": false,
    "3-3": false,
    "4-1": false,
    "4-2": false,
  });

  // =====================================================
  // ROLE DATA
  // =====================================================

  const roles = [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "AI / ML Engineer",
    "Data Scientist",
    "DevOps Engineer",
  ];

  // =====================================================
  // ROADMAP DATA
  // =====================================================

  const roadmap = [
    {
      id: 1,
      title: "Foundation",
      subtitle: "Build strong programming fundamentals",
      duration: "4 Weeks",
      status: "In Progress",
      progress: 67,
      icon: BookOpen,

      tasks: [
        {
          id: "1-1",
          title: "JavaScript Fundamentals",
          description:
            "Learn variables, functions, arrays, objects, ES6+ and asynchronous JavaScript.",
          type: "Learning",
          duration: "7 Days",
        },
        {
          id: "1-2",
          title: "Git & GitHub",
          description:
            "Learn Git workflow, branches, commits, pull requests and GitHub.",
          type: "Practice",
          duration: "3 Days",
        },
        {
          id: "1-3",
          title: "Data Structures & Algorithms",
          description:
            "Practice arrays, strings, linked lists, stacks, queues and basic algorithms.",
          type: "Coding",
          duration: "14 Days",
        },
      ],
    },

    {
      id: 2,
      title: "Frontend Development",
      subtitle: "Build modern and responsive user interfaces",
      duration: "6 Weeks",
      status: "Upcoming",
      progress: 0,
      icon: Code2,

      tasks: [
        {
          id: "2-1",
          title: "React Fundamentals",
          description:
            "Learn components, props, state, hooks and component architecture.",
          type: "Learning",
          duration: "10 Days",
        },
        {
          id: "2-2",
          title: "Advanced React",
          description:
            "Learn Context API, performance optimization, custom hooks and routing.",
          type: "Learning",
          duration: "10 Days",
        },
        {
          id: "2-3",
          title: "Build Frontend Projects",
          description:
            "Create 2-3 production-quality React projects and deploy them.",
          type: "Project",
          duration: "14 Days",
        },
      ],
    },

    {
      id: 3,
      title: "Backend Development",
      subtitle: "Build scalable APIs and server applications",
      duration: "6 Weeks",
      status: "Locked",
      progress: 0,
      icon: Briefcase,

      tasks: [
        {
          id: "3-1",
          title: "Node.js & Express",
          description:
            "Learn REST APIs, middleware, authentication and server architecture.",
          type: "Learning",
          duration: "12 Days",
        },
        {
          id: "3-2",
          title: "MongoDB & Database Design",
          description:
            "Learn schemas, relationships, indexing and database optimization.",
          type: "Database",
          duration: "10 Days",
        },
        {
          id: "3-3",
          title: "Build Full Stack Application",
          description:
            "Create a complete application with authentication, APIs and deployment.",
          type: "Project",
          duration: "20 Days",
        },
      ],
    },

    {
      id: 4,
      title: "Career Preparation",
      subtitle: "Prepare for internships and placements",
      duration: "4 Weeks",
      status: "Locked",
      progress: 0,
      icon: Award,

      tasks: [
        {
          id: "4-1",
          title: "Build ATS Friendly Resume",
          description:
            "Create a role-specific resume and improve your ATS score.",
          type: "Resume",
          duration: "3 Days",
        },
        {
          id: "4-2",
          title: "Interview Preparation",
          description:
            "Practice DSA, technical interviews and HR interview questions.",
          type: "Interview",
          duration: "21 Days",
        },
      ],
    },
  ];

  // =====================================================
  // CALCULATE OVERALL PROGRESS
  // =====================================================

  const allTasks = roadmap.flatMap((phase) => phase.tasks);

  const completedCount = allTasks.filter(
    (task) => completedTasks[task.id]
  ).length;

  const overallProgress = Math.round(
    (completedCount / allTasks.length) * 100
  );

  // =====================================================
  // TOGGLE TASK
  // =====================================================

  const toggleTask = (taskId) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  // =====================================================
  // RESET ROADMAP
  // =====================================================

  const resetRoadmap = () => {
    const reset = {};

    allTasks.forEach((task) => {
      reset[task.id] = false;
    });

    setCompletedTasks(reset);
  };

  // =====================================================
  // PHASE PROGRESS
  // =====================================================

  const getPhaseProgress = (phase) => {
    const completed = phase.tasks.filter(
      (task) => completedTasks[task.id]
    ).length;

    return Math.round(
      (completed / phase.tasks.length) * 100
    );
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

          <div className="flex items-center gap-3 mb-2">

            <div
              className="
                w-11
                h-11
                rounded-xl
                bg-blue-600/10
                border
                border-blue-500/20
                flex
                items-center
                justify-center
              "
            >
              <Map
                size={23}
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
              Career Roadmap
            </h1>

          </div>

          <p
            className="
              text-sm
              sm:text-base
              text-gray-400
            "
          >
            Follow your personalized roadmap and build the
            skills required for your target career.
          </p>

        </div>


        {/* ROLE SELECT */}

        <div className="flex flex-col sm:flex-row gap-3">

          <select
            value={selectedRole}
            onChange={(e) =>
              setSelectedRole(e.target.value)
            }
            className="
              h-11
              px-4
              rounded-xl
              border
              border-gray-700
              bg-[#151a2b]
              text-gray-200
              outline-none
              focus:border-green-400
              cursor-pointer
            "
          >

            {roles.map((role) => (
              <option
                key={role}
                value={role}
                className="bg-[#151a2b]"
              >
                {role}
              </option>
            ))}

          </select>


          <button
            type="button"
            onClick={resetRoadmap}
            className="
              h-11
              px-5
              rounded-xl
              border
              border-gray-700
              bg-[#151a2b]
              text-gray-300
              hover:bg-gray-700
              hover:text-white
              transition
              flex
              items-center
              justify-center
              gap-2
            "
          >

            <RotateCcw size={17} />

            Reset

          </button>

        </div>

      </div>


      {/* =================================================
          OVERVIEW CARDS
      ================================================= */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-4
          mt-8
        "
      >

        <OverviewCard
          icon={Target}
          title="Target Role"
          value={selectedRole}
          subtitle="Current career goal"
        />

        <OverviewCard
          icon={TrendingUp}
          title="Overall Progress"
          value={`${overallProgress}%`}
          subtitle="Roadmap completed"
        />

        <OverviewCard
          icon={CheckCircle2}
          title="Tasks Completed"
          value={`${completedCount}/${allTasks.length}`}
          subtitle="Learning milestones"
        />

        <OverviewCard
          icon={Clock}
          title="Estimated Time"
          value="20 Weeks"
          subtitle="To complete roadmap"
        />

      </div>


      {/* =================================================
          PROGRESS SECTION
      ================================================= */}

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-gray-700
          bg-[#151a2b]
          p-5
          sm:p-6
        "
      >

        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-3
            mb-4
          "
        >

          <div>

            <h2
              className="
                text-lg
                font-bold
              "
            >
              Your Career Progress
            </h2>

            <p
              className="
                text-sm
                text-gray-400
                mt-1
              "
            >
              Keep completing milestones to move forward.
            </p>

          </div>

          <span
            className="
              text-xl
              font-bold
              text-green-400
            "
          >
            {overallProgress}%
          </span>

        </div>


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
              duration-500
            "
            style={{
              width: `${overallProgress}%`,
            }}
          />

        </div>

      </div>


      {/* =================================================
          AI RECOMMENDATION
      ================================================= */}

      <div
        className="
          mt-6
          rounded-2xl
          border
          border-blue-500/20
          bg-blue-500/5
          p-5
          sm:p-6
        "
      >

        <div
          className="
            flex
            flex-col
            md:flex-row
            md:items-center
            gap-5
          "
        >

          <div
            className="
              w-12
              h-12
              shrink-0
              rounded-xl
              bg-blue-600/10
              flex
              items-center
              justify-center
            "
          >

            <Sparkles
              size={24}
              className="text-blue-400"
            />

          </div>


          <div className="flex-1">

            <p
              className="
                text-xs
                uppercase
                tracking-wider
                font-semibold
                text-blue-400
                mb-1
              "
            >
              AI Recommendation
            </p>

            <h3
              className="
                text-lg
                font-bold
              "
            >
              Focus on Data Structures & Algorithms
            </h3>

            <p
              className="
                text-sm
                text-gray-400
                mt-1
                leading-6
              "
            >
              Based on your current roadmap progress, improving
              your DSA skills will have the highest impact on your
              internship and placement preparation.
            </p>

          </div>


          <button
            type="button"
            className="
              shrink-0
              flex
              items-center
              justify-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-blue-600
              text-white
              font-semibold
              hover:bg-blue-500
              transition
            "
          >

            Start Learning

            <ArrowRight size={17} />

          </button>

        </div>

      </div>


      {/* =================================================
          ROADMAP
      ================================================= */}

      <div className="mt-8">

        <div className="mb-5">

          <h2
            className="
              text-xl
              font-bold
            "
          >
            Learning Roadmap
          </h2>

          <p
            className="
              text-sm
              text-gray-400
              mt-1
            "
          >
            Complete each phase to unlock the next stage.
          </p>

        </div>


        <div className="space-y-5">

          {roadmap.map((phase) => {

            const Icon = phase.icon;

            const phaseProgress =
              getPhaseProgress(phase);

            const isExpanded =
              expandedPhase === phase.id;

            const isLocked =
              phase.status === "Locked";

            return (

              <div
                key={phase.id}
                className={`
                  rounded-2xl
                  border
                  border-gray-700
                  bg-[#151a2b]
                  overflow-hidden
                  transition
                  ${
                    isLocked
                      ? "opacity-70"
                      : ""
                  }
                `}
              >

                {/* =================================================
                    PHASE HEADER
                ================================================= */}

                <button
                  type="button"
                  onClick={() =>
                    !isLocked &&
                    setExpandedPhase(
                      isExpanded
                        ? null
                        : phase.id
                    )
                  }
                  className="
                    w-full
                    text-left
                    p-5
                    sm:p-6
                    flex
                    items-center
                    gap-4
                    hover:bg-[#1a2032]
                    transition
                    cursor-pointer
                  "
                >

                  {/* NUMBER */}

                  <div
                    className={`
                      w-12
                      h-12
                      shrink-0
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      border
                      ${
                        phaseProgress > 0
                          ? "bg-green-400/10 border-green-400/20"
                          : isLocked
                          ? "bg-gray-700/20 border-gray-700"
                          : "bg-blue-600/10 border-blue-500/20"
                      }
                    `}
                  >

                    {isLocked ? (

                      <Lock
                        size={20}
                        className="text-gray-500"
                      />

                    ) : phaseProgress === 100 ? (

                      <CheckCircle2
                        size={22}
                        className="text-green-400"
                      />

                    ) : (

                      <Icon
                        size={22}
                        className="text-blue-400"
                      />

                    )}

                  </div>


                  {/* CONTENT */}

                  <div className="flex-1 min-w-0">

                    <div
                      className="
                        flex
                        flex-wrap
                        items-center
                        gap-2
                      "
                    >

                      <h3
                        className="
                          text-base
                          sm:text-lg
                          font-bold
                        "
                      >
                        Phase {phase.id}:{" "}
                        {phase.title}
                      </h3>


                      <span
                        className={`
                          px-2.5
                          py-1
                          rounded-full
                          text-xs
                          font-medium
                          ${
                            phase.status ===
                            "In Progress"
                              ? "bg-green-400/10 text-green-400"
                              : phase.status ===
                                "Upcoming"
                              ? "bg-blue-400/10 text-blue-400"
                              : "bg-gray-700 text-gray-400"
                          }
                        `}
                      >
                        {phase.status}
                      </span>

                    </div>


                    <p
                      className="
                        text-sm
                        text-gray-400
                        mt-1
                      "
                    >
                      {phase.subtitle}
                    </p>


                    <div
                      className="
                        flex
                        flex-wrap
                        items-center
                        gap-4
                        mt-3
                        text-xs
                        text-gray-500
                      "
                    >

                      <span className="flex items-center gap-1.5">

                        <Clock size={14} />

                        {phase.duration}

                      </span>


                      <span>

                        {phaseProgress}% complete

                      </span>

                    </div>

                  </div>


                  {/* PROGRESS */}

                  <div
                    className="
                      hidden
                      sm:block
                      w-24
                      shrink-0
                    "
                  >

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
                          bg-green-400
                          rounded-full
                          transition-all
                        "
                        style={{
                          width:
                            `${phaseProgress}%`,
                        }}
                      />

                    </div>

                  </div>


                  {/* ARROW */}

                  {!isLocked && (
                    <div className="text-gray-500">

                      {isExpanded ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}

                    </div>
                  )}

                </button>


                {/* =================================================
                    TASKS
                ================================================= */}

                {isExpanded && !isLocked && (

                  <div
                    className="
                      border-t
                      border-gray-700
                      p-5
                      sm:p-6
                      space-y-3
                    "
                  >

                    {phase.tasks.map((task) => {

                      const completed =
                        completedTasks[
                          task.id
                        ];

                      return (

                        <div
                          key={task.id}
                          className={`
                            rounded-xl
                            border
                            p-4
                            flex
                            items-start
                            gap-4
                            transition
                            ${
                              completed
                                ? "border-green-400/20 bg-green-400/5"
                                : "border-gray-700 bg-[#0f1424]"
                            }
                          `}
                        >

                          {/* CHECK */}

                          <button
                            type="button"
                            onClick={() =>
                              toggleTask(
                                task.id
                              )
                            }
                            className="
                              shrink-0
                              mt-0.5
                              cursor-pointer
                            "
                          >

                            {completed ? (

                              <CheckCircle2
                                size={22}
                                className="text-green-400"
                              />

                            ) : (

                              <Circle
                                size={22}
                                className="text-gray-500 hover:text-green-400 transition"
                              />

                            )}

                          </button>


                          {/* TASK CONTENT */}

                          <div className="flex-1">

                            <div
                              className="
                                flex
                                flex-wrap
                                items-center
                                gap-2
                              "
                            >

                              <h4
                                className={`
                                  font-semibold
                                  ${
                                    completed
                                      ? "text-gray-500 line-through"
                                      : "text-gray-200"
                                  }
                                `}
                              >
                                {task.title}
                              </h4>


                              <span
                                className="
                                  px-2
                                  py-0.5
                                  rounded
                                  bg-blue-400/10
                                  text-blue-400
                                  text-xs
                                "
                              >
                                {task.type}
                              </span>

                            </div>


                            <p
                              className="
                                text-sm
                                text-gray-500
                                mt-1
                                leading-6
                              "
                            >
                              {task.description}
                            </p>


                            <div
                              className="
                                flex
                                items-center
                                gap-1.5
                                text-xs
                                text-gray-500
                                mt-3
                              "
                            >

                              <Clock size={13} />

                              {task.duration}

                            </div>

                          </div>


                          {/* ACTION */}

                          <button
                            type="button"
                            className="
                              hidden
                              sm:flex
                              shrink-0
                              items-center
                              gap-1
                              text-sm
                              text-blue-400
                              hover:text-green-400
                              transition
                            "
                          >

                            Open

                            <ArrowRight
                              size={15}
                            />

                          </button>

                        </div>

                      );

                    })}

                  </div>

                )}

              </div>

            );

          })}

        </div>

      </div>


      {/* =================================================
          FOOTER MESSAGE
      ================================================= */}

      <div
        className="
          mt-8
          mb-4
          text-center
          text-sm
          text-gray-500
        "
      >

        <p>
          Keep learning consistently. Your AI Career Companion
          will update this roadmap based on your progress.
        </p>

      </div>

    </div>
  );
};


// =====================================================
// OVERVIEW CARD
// =====================================================

const OverviewCard = ({
  icon: Icon,
  title,
  value,
  subtitle,
}) => {

  return (

    <div
      className="
        rounded-2xl
        border
        border-gray-700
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
          gap-3
        "
      >

        <div>

          <p
            className="
              text-sm
              text-gray-400
            "
          >
            {title}
          </p>

          <h3
            className="
              mt-2
              text-xl
              font-bold
              text-amber-50
            "
          >
            {value}
          </h3>

          <p
            className="
              mt-1
              text-xs
              text-gray-500
            "
          >
            {subtitle}
          </p>

        </div>


        <div
          className="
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
            size={20}
            className="text-blue-400"
          />

        </div>

      </div>

    </div>

  );
};


export default CareerRoadmap;