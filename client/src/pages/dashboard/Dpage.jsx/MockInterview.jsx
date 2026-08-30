import React, { useState } from "react";
import {
  Mic,
  Video,
  Code2,
  Brain,
  Briefcase,
  Play,
  Clock3,
  Target,
  ChevronRight,
  Sparkles,
  MessageSquare,
  BarChart3,
  CheckCircle2,
  Circle,
  X,
} from "lucide-react";

const MockInterview = () => {
  const [selectedType, setSelectedType] = useState("Technical");
  const [selectedDifficulty, setSelectedDifficulty] =
    useState("Medium");

  const [showStartModal, setShowStartModal] =
    useState(false);

  const interviewTypes = [
    {
      id: "Technical",
      title: "Technical Interview",
      description:
        "Practice technical questions based on your role and skills.",
      icon: Code2,
    },
    {
      id: "HR",
      title: "HR Interview",
      description:
        "Practice common HR and behavioral interview questions.",
      icon: Briefcase,
    },
    {
      id: "Behavioral",
      title: "Behavioral",
      description:
        "Improve your communication and behavioral responses.",
      icon: MessageSquare,
    },
    {
      id: "Mixed",
      title: "Mixed Interview",
      description:
        "Technical, HR and behavioral questions in one interview.",
      icon: Brain,
    },
  ];

  const recentInterviews = [
    {
      id: 1,
      type: "Technical Interview",
      role: "Frontend Developer",
      score: 78,
      date: "Today",
      duration: "24 min",
    },
    {
      id: 2,
      type: "HR Interview",
      role: "Software Engineer",
      score: 84,
      date: "Yesterday",
      duration: "18 min",
    },
    {
      id: 3,
      type: "Mixed Interview",
      role: "Full Stack Developer",
      score: 71,
      date: "12 Aug",
      duration: "31 min",
    },
  ];

  const startInterview = () => {
    setShowStartModal(false);

    // Later you can navigate to your actual interview room:
    // navigate("/home/mock-interview/session");

    console.log({
      type: selectedType,
      difficulty: selectedDifficulty,
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0f1c] text-amber-50 px-4 sm:px-6 lg:px-8 py-6">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>
          <div className="flex items-center gap-2 mb-2">

            <div
              className="
                w-10
                h-10
                rounded-xl
                bg-blue-600
                flex
                items-center
                justify-center
              "
            >
              <Mic size={21} />
            </div>

            <span className="text-green-400 font-semibold text-sm">
              AI Career Companion
            </span>

          </div>

          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Mock Interview
          </h1>

          <p className="text-sm sm:text-base text-gray-400">
            Practice real interview scenarios with your AI interviewer.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <div
            className="
              flex
              items-center
              gap-2
              px-4
              py-3
              rounded-xl
              bg-[#151a2b]
              border
              border-gray-700
            "
          >
            <Target
              size={18}
              className="text-green-400"
            />

            <div>
              <p className="text-xs text-gray-500">
                Average Score
              </p>

              <p className="text-sm font-bold">
                78%
              </p>
            </div>

          </div>

          <div
            className="
              flex
              items-center
              gap-2
              px-4
              py-3
              rounded-xl
              bg-[#151a2b]
              border
              border-gray-700
            "
          >
            <BarChart3
              size={18}
              className="text-blue-400"
            />

            <div>
              <p className="text-xs text-gray-500">
                Interviews
              </p>

              <p className="text-sm font-bold">
                12
              </p>
            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 mt-8">

        {/* =================================================
            LEFT SECTION
        ================================================= */}

        <div className="space-y-6">

          {/* START INTERVIEW CARD */}

          <div
            className="
              rounded-2xl
              border
              border-gray-700
              bg-[#151a2b]
              overflow-hidden
            "
          >

            {/* CARD HEADER */}

            <div
              className="
                px-5
                py-4
                border-b
                border-gray-700
                flex
                items-center
                justify-between
              "
            >

              <div>

                <h2 className="text-lg font-bold">
                  Start New Interview
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Configure your interview before starting.
                </p>

              </div>

              <Sparkles
                size={21}
                className="text-green-400"
              />

            </div>


            {/* INTERVIEW TYPE */}

            <div className="p-5">

              <h3 className="text-sm font-semibold text-gray-300 mb-4">
                Interview Type
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {interviewTypes.map((type) => {

                  const Icon = type.icon;

                  const selected =
                    selectedType === type.id;

                  return (

                    <button
                      key={type.id}
                      type="button"
                      onClick={() =>
                        setSelectedType(type.id)
                      }
                      className={`
                        text-left
                        p-4
                        rounded-xl
                        border
                        transition
                        cursor-pointer
                        ${
                          selected
                            ? "border-green-400 bg-green-400/10"
                            : "border-gray-700 bg-[#0f1424] hover:border-gray-500"
                        }
                      `}
                    >

                      <div className="flex items-start justify-between">

                        <div
                          className={`
                            w-10
                            h-10
                            rounded-lg
                            flex
                            items-center
                            justify-center
                            ${
                              selected
                                ? "bg-green-400/10 text-green-400"
                                : "bg-gray-800 text-gray-400"
                            }
                          `}
                        >
                          <Icon size={20} />
                        </div>

                        {selected ? (
                          <CheckCircle2
                            size={19}
                            className="text-green-400"
                          />
                        ) : (
                          <Circle
                            size={19}
                            className="text-gray-600"
                          />
                        )}

                      </div>

                      <h4 className="font-semibold mt-4">
                        {type.title}
                      </h4>

                      <p className="text-xs text-gray-500 mt-2 leading-5">
                        {type.description}
                      </p>

                    </button>

                  );

                })}

              </div>


              {/* DIFFICULTY */}

              <div className="mt-7">

                <h3 className="text-sm font-semibold text-gray-300 mb-4">
                  Difficulty
                </h3>

                <div className="flex flex-wrap gap-3">

                  {["Easy", "Medium", "Hard"].map(
                    (difficulty) => {

                      const selected =
                        selectedDifficulty === difficulty;

                      return (

                        <button
                          key={difficulty}
                          type="button"
                          onClick={() =>
                            setSelectedDifficulty(
                              difficulty
                            )
                          }
                          className={`
                            px-5
                            py-2.5
                            rounded-xl
                            border
                            text-sm
                            font-medium
                            transition
                            cursor-pointer
                            ${
                              selected
                                ? "border-green-400 bg-green-400/10 text-green-400"
                                : "border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-500"
                            }
                          `}
                        >
                          {difficulty}
                        </button>

                      );

                    }
                  )}

                </div>

              </div>


              {/* OPTIONS */}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">

                <InterviewOption
                  icon={Clock3}
                  title="20–30 min"
                  subtitle="Duration"
                />

                <InterviewOption
                  icon={MessageSquare}
                  title="10–15"
                  subtitle="Questions"
                />

                <InterviewOption
                  icon={Video}
                  title="AI Powered"
                  subtitle="Interview"
                />

              </div>


              {/* START BUTTON */}

              <button
                type="button"
                onClick={() =>
                  setShowStartModal(true)
                }
                className="
                  w-full
                  mt-7
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-blue-600
                  px-6
                  py-3.5
                  text-sm
                  font-bold
                  text-amber-50
                  hover:bg-blue-500
                  transition
                  cursor-pointer
                "
              >

                <Play size={18} />

                Start Mock Interview

                <ChevronRight size={18} />

              </button>

            </div>

          </div>


          {/* RECENT INTERVIEWS */}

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

                <h2 className="text-lg font-bold">
                  Recent Interviews
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Track your interview performance.
                </p>

              </div>

              <button
                type="button"
                className="
                  text-sm
                  text-blue-400
                  hover:text-green-400
                  transition
                  cursor-pointer
                "
              >
                View All
              </button>

            </div>


            <div className="divide-y divide-gray-700">

              {recentInterviews.map(
                (interview) => (

                  <div
                    key={interview.id}
                    className="
                      p-5
                      flex
                      flex-col
                      sm:flex-row
                      sm:items-center
                      sm:justify-between
                      gap-4
                    "
                  >

                    <div className="flex items-center gap-4">

                      <div
                        className="
                          w-11
                          h-11
                          rounded-xl
                          bg-blue-600/10
                          border
                          border-gray-700
                          flex
                          items-center
                          justify-center
                          text-blue-400
                        "
                      >
                        <Mic size={19} />
                      </div>

                      <div>

                        <h3 className="text-sm font-semibold">
                          {interview.type}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          {interview.role}
                        </p>

                        <div className="flex items-center gap-3 mt-2">

                          <span className="text-xs text-gray-600">
                            {interview.date}
                          </span>

                          <span className="text-xs text-gray-600">
                            •
                          </span>

                          <span className="text-xs text-gray-600">
                            {interview.duration}
                          </span>

                        </div>

                      </div>

                    </div>


                    <div className="flex items-center gap-4">

                      <div className="text-right">

                        <p className="text-xs text-gray-500">
                          Score
                        </p>

                        <p className="text-lg font-bold text-green-400">
                          {interview.score}%
                        </p>

                      </div>

                      <button
                        type="button"
                        className="
                          w-9
                          h-9
                          rounded-lg
                          border
                          border-gray-700
                          bg-[#0f1424]
                          flex
                          items-center
                          justify-center
                          text-gray-400
                          hover:text-white
                          hover:bg-gray-700
                          transition
                          cursor-pointer
                        "
                      >
                        <ChevronRight size={18} />
                      </button>

                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT SIDEBAR
        ================================================= */}

        <div className="space-y-6">

          {/* PERFORMANCE */}

          <div
            className="
              rounded-2xl
              border
              border-gray-700
              bg-[#151a2b]
              p-5
            "
          >

            <h2 className="text-lg font-bold">
              Interview Performance
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Your overall interview readiness.
            </p>


            {/* SCORE */}

            <div className="flex items-center justify-center py-7">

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
                    inset-0
                    rounded-full
                    border-[10px]
                    border-green-400
                    border-r-transparent
                    border-b-transparent
                    rotate-[-25deg]
                  "
                />

                <div className="text-center">

                  <p className="text-3xl font-bold">
                    78%
                  </p>

                  <p className="text-xs text-gray-500">
                    Overall
                  </p>

                </div>

              </div>

            </div>


            <PerformanceItem
              title="Communication"
              value="82%"
            />

            <PerformanceItem
              title="Technical Knowledge"
              value="76%"
            />

            <PerformanceItem
              title="Problem Solving"
              value="74%"
            />

            <PerformanceItem
              title="Confidence"
              value="81%"
            />

          </div>


          {/* AI TIPS */}

          <div
            className="
              rounded-2xl
              border
              border-gray-700
              bg-[#151a2b]
              p-5
            "
          >

            <div className="flex items-center gap-2">

              <Sparkles
                size={19}
                className="text-green-400"
              />

              <h2 className="text-lg font-bold">
                AI Interview Tips
              </h2>

            </div>

            <div className="mt-5 space-y-4">

              <Tip
                text="Give specific examples when answering behavioral questions."
              />

              <Tip
                text="Keep technical answers structured and explain your reasoning."
              />

              <Tip
                text="Avoid very short answers. Explain your approach clearly."
              />

              <Tip
                text="Practice your introduction before starting an interview."
              />

            </div>

          </div>


          {/* PREPARATION */}

          <div
            className="
              rounded-2xl
              border
              border-gray-700
              bg-[#151a2b]
              p-5
            "
          >

            <h2 className="text-lg font-bold">
              Interview Preparation
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Recommended before your next interview.
            </p>

            <div className="mt-5 space-y-3">

              <PreparationItem
                title="Technical Questions"
                progress="8/10"
              />

              <PreparationItem
                title="HR Questions"
                progress="6/10"
              />

              <PreparationItem
                title="Communication"
                progress="8/10"
              />

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          START MODAL
      ===================================================== */}

      {showStartModal && (

        <div
          className="
            fixed
            inset-0
            z-50
            bg-black/70
            flex
            items-center
            justify-center
            p-5
          "
        >

          <div
            className="
              w-full
              max-w-lg
              rounded-2xl
              border
              border-gray-700
              bg-[#151a2b]
              shadow-2xl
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

                <h2 className="text-lg font-bold">
                  Ready to Start?
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Review your interview settings.
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setShowStartModal(false)
                }
                className="
                  w-9
                  h-9
                  rounded-lg
                  flex
                  items-center
                  justify-center
                  text-gray-400
                  hover:bg-gray-700
                  hover:text-white
                  cursor-pointer
                "
              >
                <X size={19} />
              </button>

            </div>


            <div className="p-5">

              <div
                className="
                  rounded-xl
                  border
                  border-gray-700
                  bg-[#0f1424]
                  p-4
                  space-y-4
                "
              >

                <SummaryRow
                  title="Interview Type"
                  value={selectedType}
                />

                <SummaryRow
                  title="Difficulty"
                  value={selectedDifficulty}
                />

                <SummaryRow
                  title="Questions"
                  value="10–15"
                />

                <SummaryRow
                  title="Duration"
                  value="20–30 min"
                />

              </div>


              <div
                className="
                  mt-5
                  p-4
                  rounded-xl
                  bg-green-400/5
                  border
                  border-green-400/20
                "
              >

                <div className="flex gap-3">

                  <Sparkles
                    size={19}
                    className="text-green-400 shrink-0"
                  />

                  <p className="text-xs text-gray-400 leading-5">
                    Your AI interviewer will ask questions,
                    evaluate your responses and provide a
                    detailed performance report after the
                    interview.
                  </p>

                </div>

              </div>


              <div className="flex gap-3 mt-6">

                <button
                  type="button"
                  onClick={() =>
                    setShowStartModal(false)
                  }
                  className="
                    flex-1
                    rounded-xl
                    border
                    border-gray-700
                    bg-[#0f1424]
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-gray-300
                    hover:bg-gray-700
                    transition
                    cursor-pointer
                  "
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={startInterview}
                  className="
                    flex-1
                    rounded-xl
                    bg-blue-600
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-amber-50
                    hover:bg-blue-500
                    transition
                    cursor-pointer
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >
                  <Play size={17} />
                  Start Interview
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};


/* =========================================================
   INTERVIEW OPTION
========================================================= */

const InterviewOption = ({
  icon: Icon,
  title,
  subtitle,
}) => {

  return (
    <div
      className="
        flex
        items-center
        gap-3
        rounded-xl
        border
        border-gray-700
        bg-[#0f1424]
        p-3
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
          text-blue-400
        "
      >
        <Icon size={18} />
      </div>

      <div>

        <p className="text-sm font-semibold">
          {title}
        </p>

        <p className="text-xs text-gray-500">
          {subtitle}
        </p>

      </div>

    </div>
  );
};


/* =========================================================
   PERFORMANCE ITEM
========================================================= */

const PerformanceItem = ({
  title,
  value,
}) => {

  const percentage =
    parseInt(value.replace("%", ""));

  return (

    <div className="mb-5">

      <div className="flex justify-between mb-2">

        <span className="text-xs text-gray-400">
          {title}
        </span>

        <span className="text-xs font-semibold text-gray-300">
          {value}
        </span>

      </div>

      <div
        className="
          w-full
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
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>

  );
};


/* =========================================================
   TIP
========================================================= */

const Tip = ({
  text,
}) => {

  return (

    <div className="flex gap-3">

      <div className="pt-0.5">

        <CheckCircle2
          size={16}
          className="text-green-400"
        />

      </div>

      <p className="text-xs text-gray-400 leading-5">
        {text}
      </p>

    </div>

  );
};


/* =========================================================
   PREPARATION ITEM
========================================================= */

const PreparationItem = ({
  title,
  progress,
}) => {

  return (

    <div
      className="
        flex
        items-center
        justify-between
        rounded-xl
        border
        border-gray-700
        bg-[#0f1424]
        px-4
        py-3
      "
    >

      <div className="flex items-center gap-3">

        <Circle
          size={16}
          className="text-gray-600"
        />

        <span className="text-xs text-gray-400">
          {title}
        </span>

      </div>

      <span className="text-xs font-semibold text-green-400">
        {progress}
      </span>

    </div>

  );
};


/* =========================================================
   SUMMARY ROW
========================================================= */

const SummaryRow = ({
  title,
  value,
}) => {

  return (

    <div className="flex items-center justify-between">

      <span className="text-xs text-gray-500">
        {title}
      </span>

      <span className="text-sm font-semibold text-gray-200">
        {value}
      </span>

    </div>

  );
};


export default MockInterview;