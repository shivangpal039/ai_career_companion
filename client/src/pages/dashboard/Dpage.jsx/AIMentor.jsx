import React, { useState, useRef, useEffect } from "react";

import {
  Bot,
  Send,
  Sparkles,
  User,
  Trash2,
  Plus,
  MessageSquare,
  Brain,
  Target,
  BookOpen,
  Briefcase,
  X,
  ChevronRight,
} from "lucide-react";


const AIMentor = () => {

  // =====================================================
  // CHAT STATE
  // =====================================================

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text:
        "Hi! I'm your AI Career Mentor. I can help you with skills, resume improvement, interview preparation, career planning, projects and internship preparation. What would you like to work on today?",
      time: getTime(),
    },
  ]);


  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const [showSuggestions, setShowSuggestions] =
    useState(true);

  const [activeTopic, setActiveTopic] =
    useState("Career Guidance");


  const messagesEndRef = useRef(null);


  // =====================================================
  // AUTO SCROLL
  // =====================================================

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, isTyping]);


  // =====================================================
  // TOPICS
  // =====================================================

  const topics = [
    {
      name: "Career Guidance",
      icon: Target,
    },
    {
      name: "Skills",
      icon: Brain,
    },
    {
      name: "Resume",
      icon: BookOpen,
    },
    {
      name: "Interview",
      icon: MessageSquare,
    },
    {
      name: "Jobs",
      icon: Briefcase,
    },
  ];


  // =====================================================
  // SUGGESTED QUESTIONS
  // =====================================================

  const suggestions = [
    "What skills should I learn for a software developer role?",
    "Review my career roadmap",
    "How can I improve my resume?",
    "What should I prepare for technical interviews?",
    "Which projects should I build for internships?",
    "How can I improve my ATS score?",
  ];


  // =====================================================
  // SEND MESSAGE
  // =====================================================

  const sendMessage = async (messageText = input) => {

    const text = messageText.trim();

    if (!text || isTyping) {
      return;
    }


    // USER MESSAGE

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: text,
      time: getTime(),
    };


    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");

    setShowSuggestions(false);

    setIsTyping(true);


    // =================================================
    // TEMPORARY AI RESPONSE
    // =================================================

    setTimeout(() => {

      const response =
        generateAIResponse(text);


      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text: response,
        time: getTime(),
      };


      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

      setIsTyping(false);

    }, 1000);

  };


  // =====================================================
  // ENTER KEY
  // =====================================================

  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {

      e.preventDefault();

      sendMessage();

    }

  };


  // =====================================================
  // CLEAR CHAT
  // =====================================================

  const clearChat = () => {

    setMessages([
      {
        id: Date.now(),
        sender: "ai",
        text:
          "Chat cleared. I'm ready to help you with your career. What would you like to work on?",
        time: getTime(),
      },
    ]);

    setShowSuggestions(true);

  };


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

          mb-6
        "
      >

        <div>

          <div
            className="
              flex
              items-center
              gap-2

              mb-2
            "
          >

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

              <Bot
                size={21}
              />

            </div>


            <span
              className="
                text-green-400

                font-semibold

                text-sm
              "
            >
              AI Career Companion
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
            AI Mentor
          </h1>


          <p
            className="
              text-sm
              sm:text-base

              text-gray-400
            "
          >
            Your personal AI mentor for career growth and development.
          </p>

        </div>


        {/* STATUS */}

        <div
          className="
            flex
            items-center
            gap-3

            px-4
            py-3

            rounded-xl

            bg-[#151a2b]

            border
            border-gray-700
          "
        >

          <span
            className="
              w-2.5
              h-2.5

              rounded-full

              bg-green-400
            "
          />

          <div>

            <p
              className="
                text-sm
                font-semibold
              "
            >
              AI Mentor Online
            </p>

            <p
              className="
                text-xs
                text-gray-500
              "
            >
              Ready to help
            </p>

          </div>

        </div>

      </div>


      {/* =================================================
          MAIN CHAT LAYOUT
      ================================================= */}

      <div
        className="
          grid

          grid-cols-1
          xl:grid-cols-[240px_1fr_300px]

          gap-5

          h-[calc(100vh-190px)]

          min-h-[650px]
        "
      >

        {/* =================================================
            LEFT TOPICS
        ================================================= */}

        <div
          className="
            hidden
            xl:flex

            flex-col

            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]

            overflow-hidden
          "
        >

          {/* HEADER */}

          <div
            className="
              px-4
              py-4

              border-b
              border-gray-700
            "
          >

            <h2
              className="
                text-sm
                font-bold
              "
            >
              Mentor Topics
            </h2>

            <p
              className="
                text-xs
                text-gray-500

                mt-1
              "
            >
              Choose an area
            </p>

          </div>


          {/* TOPICS */}

          <div
            className="
              p-3

              space-y-2
            "
          >

            {topics.map((topic) => {

              const Icon = topic.icon;

              const active =
                activeTopic === topic.name;


              return (

                <button
                  key={topic.name}

                  type="button"

                  onClick={() =>
                    setActiveTopic(
                      topic.name
                    )
                  }

                  className={`
                    w-full

                    flex
                    items-center

                    gap-3

                    px-3
                    py-3

                    rounded-xl

                    text-left

                    transition

                    cursor-pointer

                    ${
                      active
                        ? "bg-green-400/10 text-green-400 border border-green-400/20"
                        : "text-gray-400 hover:bg-gray-800 hover:text-gray-200 border border-transparent"
                    }
                  `}
                >

                  <Icon
                    size={18}
                  />

                  <span
                    className="
                      text-xs
                      font-medium
                    "
                  >
                    {topic.name}
                  </span>

                </button>

              );

            })}

          </div>


          {/* PROFILE CARD */}

          <div
            className="
              mt-auto

              p-4

              border-t
              border-gray-700
            "
          >

            <div
              className="
                rounded-xl

                bg-[#0f1424]

                border
                border-gray-700

                p-3
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-2
                "
              >

                <Sparkles
                  size={17}
                  className="text-green-400"
                />

                <span
                  className="
                    text-xs
                    font-semibold
                  "
                >
                  Personalized AI
                </span>

              </div>


              <p
                className="
                  text-[11px]
                  text-gray-500

                  mt-2

                  leading-5
                "
              >
                Your mentor can use your resume,
                skills, projects and career goals
                to provide personalized suggestions.
              </p>

            </div>

          </div>

        </div>


        {/* =================================================
            CHAT AREA
        ================================================= */}

        <div
          className="
            min-w-0

            flex
            flex-col

            rounded-2xl

            border
            border-gray-700

            bg-[#151a2b]

            overflow-hidden
          "
        >

          {/* CHAT HEADER */}

          <div
            className="
              h-16
              shrink-0

              flex
              items-center
              justify-between

              px-5

              border-b
              border-gray-700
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
                  w-10
                  h-10

                  rounded-xl

                  bg-green-400/10

                  text-green-400

                  flex
                  items-center
                  justify-center
                "
              >

                <Bot
                  size={21}
                />

              </div>


              <div>

                <h2
                  className="
                    text-sm
                    font-bold
                  "
                >
                  AI Career Mentor
                </h2>

                <div
                  className="
                    flex
                    items-center
                    gap-1.5
                  "
                >

                  <span
                    className="
                      w-1.5
                      h-1.5

                      rounded-full

                      bg-green-400
                    "
                  />

                  <span
                    className="
                      text-xs
                      text-gray-500
                    "
                  >
                    Online
                  </span>

                </div>

              </div>

            </div>


            {/* CLEAR */}

            <button
              type="button"

              onClick={clearChat}

              className="
                w-9
                h-9

                rounded-lg

                flex
                items-center
                justify-center

                text-gray-500

                hover:text-red-400

                hover:bg-gray-800

                transition

                cursor-pointer
              "

              title="Clear conversation"
            >

              <Trash2
                size={17}
              />

            </button>

          </div>


          {/* =================================================
              MESSAGES
          ================================================= */}

          <div
            className="
              flex-1

              overflow-y-auto

              bg-[#0f1424]

              px-4
              sm:px-6

              py-6
            "
          >

            <div
              className="
                max-w-4xl
                mx-auto

                space-y-6
              "
            >

              {messages.map((message) => (

                <Message
                  key={message.id}
                  message={message}
                />

              ))}


              {/* TYPING */}

              {isTyping && (

                <div
                  className="
                    flex
                    items-start
                    gap-3
                  "
                >

                  <div
                    className="
                      w-9
                      h-9

                      shrink-0

                      rounded-xl

                      bg-green-400/10

                      text-green-400

                      flex
                      items-center
                      justify-center
                    "
                  >

                    <Bot
                      size={18}
                    />

                  </div>


                  <div
                    className="
                      rounded-2xl
                      rounded-tl-sm

                      bg-[#151a2b]

                      border
                      border-gray-700

                      px-4
                      py-3
                    "
                  >

                    <div
                      className="
                        flex
                        items-center
                        gap-1
                      "
                    >

                      <span
                        className="
                          w-1.5
                          h-1.5

                          rounded-full

                          bg-gray-500
                        "
                      />

                      <span
                        className="
                          w-1.5
                          h-1.5

                          rounded-full

                          bg-gray-500
                        "
                      />

                      <span
                        className="
                          w-1.5
                          h-1.5

                          rounded-full

                          bg-gray-500
                        "
                      />

                    </div>

                  </div>

                </div>

              )}


              <div
                ref={messagesEndRef}
              />

            </div>

          </div>


          {/* =================================================
              SUGGESTIONS
          ================================================= */}

          {showSuggestions && (

            <div
              className="
                border-t
                border-gray-700

                bg-[#151a2b]

                px-4
                sm:px-6

                py-3
              "
            >

              <div
                className="
                  max-w-4xl
                  mx-auto
                "
              >

                <div
                  className="
                    flex
                    items-center
                    gap-2

                    mb-3
                  "
                >

                  <Sparkles
                    size={15}
                    className="text-green-400"
                  />

                  <span
                    className="
                      text-xs
                      font-semibold
                      text-gray-400
                    "
                  >
                    Try asking
                  </span>

                </div>


                <div
                  className="
                    flex
                    gap-2

                    overflow-x-auto

                    pb-1
                  "
                >

                  {suggestions
                    .slice(0, 4)
                    .map((suggestion) => (

                      <button
                        key={suggestion}

                        type="button"

                        onClick={() =>
                          sendMessage(
                            suggestion
                          )
                        }

                        className="
                          shrink-0

                          px-3
                          py-2

                          rounded-lg

                          border
                          border-gray-700

                          bg-[#0f1424]

                          text-xs
                          text-gray-400

                          hover:text-green-400

                          hover:border-green-400/30

                          transition

                          cursor-pointer
                        "
                      >
                        {suggestion}
                      </button>

                    ))}

                </div>

              </div>

            </div>

          )}


          {/* =================================================
              INPUT
          ================================================= */}

          <div
            className="
              border-t
              border-gray-700

              bg-[#151a2b]

              p-4
            "
          >

            <div
              className="
                max-w-4xl
                mx-auto

                flex
                items-end

                gap-3
              "
            >

              <div
                className="
                  flex-1

                  rounded-xl

                  border
                  border-gray-700

                  bg-[#0f1424]

                  focus-within:border-green-400/50

                  transition
                "
              >

                <textarea
                  value={input}

                  onChange={(e) =>
                    setInput(
                      e.target.value
                    )
                  }

                  onKeyDown={
                    handleKeyDown
                  }

                  placeholder={
                    `Ask your AI mentor about ${activeTopic.toLowerCase()}...`
                  }

                  rows={1}

                  className="
                    w-full

                    min-h-[48px]

                    max-h-32

                    resize-none

                    bg-transparent

                    outline-none

                    px-4
                    py-3

                    text-sm

                    text-gray-200

                    placeholder:text-gray-600
                  "
                />

              </div>


              <button
                type="button"

                onClick={() =>
                  sendMessage()
                }

                disabled={
                  !input.trim() ||
                  isTyping
                }

                className="
                  w-12
                  h-12

                  shrink-0

                  rounded-xl

                  bg-blue-600

                  flex
                  items-center
                  justify-center

                  text-amber-50

                  hover:bg-blue-500

                  disabled:opacity-40

                  disabled:cursor-not-allowed

                  transition

                  cursor-pointer
                "
              >

                <Send
                  size={18}
                />

              </button>

            </div>


            <p
              className="
                text-[10px]
                text-gray-600

                text-center

                mt-2
              "
            >
              AI suggestions may not always be accurate. Verify important career information.
            </p>

          </div>

        </div>


        {/* =================================================
            RIGHT AI INSIGHTS
        ================================================= */}

        <div
          className="
            hidden
            xl:flex

            flex-col

            gap-5
          "
        >

          {/* CAREER SNAPSHOT */}

          <div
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
                items-center
                justify-between
              "
            >

              <div>

                <h2
                  className="
                    text-sm
                    font-bold
                  "
                >
                  Career Snapshot
                </h2>

                <p
                  className="
                    text-xs
                    text-gray-500
                    mt-1
                  "
                >
                  AI analysis
                </p>

              </div>

              <Brain
                size={19}
                className="text-green-400"
              />

            </div>


            {/* SCORE */}

            <div
              className="
                flex
                items-center
                gap-4

                mt-5
              "
            >

              <div
                className="
                  w-20
                  h-20

                  rounded-full

                  border-[7px]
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
                    inset-[-7px]

                    rounded-full

                    border-[7px]

                    border-green-400

                    border-r-transparent
                    border-b-transparent

                    rotate-[-30deg]
                  "
                />

                <span
                  className="
                    text-xl
                    font-bold
                  "
                >
                  72
                </span>

              </div>


              <div>

                <p
                  className="
                    text-sm
                    font-semibold
                  "
                >
                  Career Readiness
                </p>

                <p
                  className="
                    text-xs
                    text-gray-500

                    mt-1

                    leading-5
                  "
                >
                  Good progress. Keep
                  improving your technical
                  skills.
                </p>

              </div>

            </div>

          </div>


          {/* AI RECOMMENDATIONS */}

          <div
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
                items-center
                gap-2
              "
            >

              <Sparkles
                size={18}
                className="text-green-400"
              />

              <h2
                className="
                  text-sm
                  font-bold
                "
              >
                AI Recommendations
              </h2>

            </div>


            <div
              className="
                mt-5

                space-y-3
              "
            >

              <Recommendation
                number="01"
                text="Improve DSA problem solving"
              />

              <Recommendation
                number="02"
                text="Add one production-level project"
              />

              <Recommendation
                number="03"
                text="Practice technical interviews"
              />

              <Recommendation
                number="04"
                text="Improve resume ATS keywords"
              />

            </div>

          </div>


          {/* QUICK ACTIONS */}

          <div
            className="
              rounded-2xl

              border
              border-gray-700

              bg-[#151a2b]

              p-5
            "
          >

            <h2
              className="
                text-sm
                font-bold
              "
            >
              Quick Actions
            </h2>


            <div
              className="
                mt-4

                space-y-2
              "
            >

              <QuickAction
                icon={BookOpen}
                text="Improve Resume"
              />

              <QuickAction
                icon={Target}
                text="Create Career Roadmap"
              />

              <QuickAction
                icon={MessageSquare}
                text="Practice Interview"
              />

              <QuickAction
                icon={Brain}
                text="Find Skill Gaps"
              />

            </div>

          </div>

        </div>

      </div>

    </div>

  );
};


/* =========================================================
   MESSAGE
========================================================= */

const Message = ({
  message,
}) => {

  const isAI =
    message.sender === "ai";


  return (

    <div
      className={`
        flex

        items-start

        gap-3

        ${
          isAI
            ? ""
            : "flex-row-reverse"
        }
      `}
    >

      {/* AVATAR */}

      <div
        className={`
          w-9
          h-9

          shrink-0

          rounded-xl

          flex
          items-center
          justify-center

          ${
            isAI
              ? "bg-green-400/10 text-green-400"
              : "bg-blue-600/10 text-blue-400"
          }
        `}
      >

        {isAI ? (
          <Bot size={18} />
        ) : (
          <User size={18} />
        )}

      </div>


      {/* MESSAGE */}

      <div
        className={`
          max-w-[80%]

          sm:max-w-[70%]

          ${
            isAI
              ? "items-start"
              : "items-end"
          }

          flex
          flex-col
        `}
      >

        <div
          className={`
            px-4
            py-3

            rounded-2xl

            ${
              isAI
                ? "bg-[#151a2b] border border-gray-700 rounded-tl-sm"
                : "bg-blue-600 rounded-tr-sm"
            }
          `}
        >

          <p
            className="
              text-sm

              text-gray-200

              leading-6

              whitespace-pre-line
            "
          >
            {message.text}
          </p>

        </div>


        <span
          className="
            text-[10px]

            text-gray-600

            mt-1

            px-1
          "
        >
          {message.time}
        </span>

      </div>

    </div>

  );
};


/* =========================================================
   RECOMMENDATION
========================================================= */

const Recommendation = ({
  number,
  text,
}) => {

  return (

    <div
      className="
        flex
        items-center
        gap-3

        rounded-xl

        bg-[#0f1424]

        border
        border-gray-700

        px-3
        py-3

        hover:border-gray-500

        transition

        cursor-pointer
      "
    >

      <span
        className="
          text-[10px]

          font-bold

          text-green-400
        "
      >
        {number}
      </span>

      <span
        className="
          text-xs

          text-gray-400

          flex-1
        "
      >
        {text}
      </span>

      <ChevronRight
        size={14}
        className="text-gray-600"
      />

    </div>

  );
};


/* =========================================================
   QUICK ACTION
========================================================= */

const QuickAction = ({
  icon: Icon,
  text,
}) => {

  return (

    <button
      type="button"

      className="
        w-full

        flex
        items-center

        gap-3

        rounded-xl

        border
        border-gray-700

        bg-[#0f1424]

        px-3
        py-3

        text-left

        hover:border-green-400/30

        hover:text-green-400

        transition

        cursor-pointer
      "
    >

      <Icon
        size={16}
        className="text-gray-500"
      />

      <span
        className="
          text-xs
          text-gray-400
        "
      >
        {text}
      </span>

    </button>

  );
};


/* =========================================================
   TIME
========================================================= */

const getTime = () => {

  return new Date().toLocaleTimeString(
    [],
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );

};


/* =========================================================
   TEMPORARY AI RESPONSE
========================================================= */

const generateAIResponse = (
  message
) => {

  const lower =
    message.toLowerCase();


  if (
    lower.includes("skill") ||
    lower.includes("learn")
  ) {

    return `For a software development career, I recommend focusing on these areas:

1. Data Structures & Algorithms
2. One strong programming language
3. React / frontend fundamentals
4. Backend and API development
5. SQL and database concepts
6. Git and GitHub
7. System design fundamentals

Don't try to learn everything at once. Pick one target role and build your skills around that role.

If you tell me your target role, I can create a role-specific learning roadmap for you.`;

  }


  if (
    lower.includes("resume") ||
    lower.includes("ats")
  ) {

    return `For your resume, focus on measurable achievements instead of only describing responsibilities.

For example:

Weak:
"Worked on a React project."

Better:
"Built a React-based dashboard with reusable components and REST API integration."

For ATS improvement, make sure your resume contains keywords related to the job description, clear section headings, relevant technical skills and measurable project outcomes.

You can also send me your target job role and I can suggest what your resume should emphasize.`;

  }


  if (
    lower.includes("interview")
  ) {

    return `For technical interviews, I recommend preparing in this order:

1. Arrays & Strings
2. Hashing
3. Linked Lists
4. Stack & Queue
5. Trees
6. Graphs
7. Dynamic Programming
8. SQL
9. OOP
10. System Design basics

Don't only solve problems. Practice explaining your approach aloud because communication is an important part of technical interviews.

I can also create a mock interview plan for your target role.`;

  }


  if (
    lower.includes("project")
  ) {

    return `For internships, your projects should demonstrate real engineering skills rather than just being basic CRUD applications.

A strong project should ideally include:

• Authentication
• REST APIs
• Database
• Good frontend
• Error handling
• Deployment
• Git/GitHub
• Testing
• Some AI or automation if relevant

For your portfolio, I would recommend having 2–3 strong projects rather than 8–10 small projects.`;

  }


  if (
    lower.includes("career") ||
    lower.includes("roadmap")
  ) {

    return `Let's build your career plan around a specific target role.

A good roadmap should contain:

1. Target role
2. Required technical skills
3. DSA preparation
4. Projects
5. Resume preparation
6. Interview preparation
7. Internship/job applications
8. Continuous improvement

Tell me your target role, current skills and experience level, and I can turn this into a personalized roadmap.`;

  }


  return `That's a good question.

As your AI Career Mentor, I can help you with:

• Career planning
• Skill recommendations
• Resume improvement
• ATS optimization
• Project ideas
• Interview preparation
• Internship preparation
• Learning roadmaps
• Skill-gap analysis

Give me more details about what you're currently working toward, and I'll give you a more specific recommendation.`;

};


/* =========================================================
   EXPORT
========================================================= */

export default AIMentor;