import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import { Rl_nav } from "./Rl_nav.jsx";
import { login } from "../api/services/auth.service.js";

export const Loginpage = () => {
  const [role, setRole] = useState("student");

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      toast.error("Email is required");
      return;
    }

    if (!formData.password) {
      toast.error("Password is required");
      return;
    }

    const data = {
      email: formData.email,
      password: formData.password,
      role: role,
    };

    try {
      setLoading(true);

      console.log("Sending login data:", data);

      const response = await login(data);

      console.log("Login response:", response.data);

      toast.success("User logged in");

      /*
       * If your backend sends user information,
       * you can store it here.
       */

      if (response.data?.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }

      /*
       * If your backend sends accessToken
       * in the response instead of cookie:
       */

      if (response.data?.accessToken) {
        localStorage.setItem(
          "accessToken",
          response.data.accessToken
        );
      }

      navigate("/home/dashboard");

    } catch (error) {
      console.error(
        "Login error:",
        error.response?.data || error.message
      );

      const message =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        error.response?.data?.error ||
        "Login failed";

      toast.error(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020308]">

      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] rounded-full bg-cyan-500/40 blur-[200px] md:blur-[400px] pointer-events-none" />

      <Rl_nav />

      <Toaster position="top-right" />

      <div className="flex justify-center items-center">

        <div className="bg-blue-900/10 w-[450px] h-[600px] rounded-2xl mt-8 border border-amber-50/10">

          <form onSubmit={handleSubmit}>

            {/* Heading */}
            <div className="mt-4">

              <div className="text-4xl text-white font-bold flex justify-center">
                Welcome back
              </div>

              <span className="text-[18px] font-bold text-amber-50/50 flex justify-center mt-2">
                Sign in to continue your journey
              </span>

            </div>

            {/* Role */}
            <div className="text-[20px] font-bold flex justify-center mt-4 mb-4 bg-blue-400/20 h-[58px] rounded-2xl w-[370px] ml-10 items-center gap-2">

              <div
                className={`
                  rounded-2xl
                  w-[170px]
                  flex
                  justify-center
                  h-[40px]
                  cursor-pointer
                  items-center
                  ${
                    role === "student"
                      ? "bg-green-900/50 text-white border-blue-400"
                      : "text-amber-50/50"
                  }
                `}
                onClick={() => setRole("student")}
              >
                Student
              </div>

              <div
                className={`
                  rounded-2xl
                  flex
                  justify-center
                  items-center
                  w-[170px]
                  h-[40px]
                  cursor-pointer
                  ${
                    role === "recruiter"
                      ? "bg-green-900/50 text-white border-blue-400"
                      : "text-amber-50/50"
                  }
                `}
                onClick={() => setRole("recruiter")}
              >
                Recruiter
              </div>

            </div>

            {/* Email */}
            <div className="flex flex-col mb-4">

              <label
                htmlFor="email"
                className="text-[20px] font-serif text-amber-50/50 ml-10"
              >
                Email :
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="   text@gmail.com"
                className="bg-amber-50/10 ml-10 w-[370px] h-[40px] rounded-[10px] text-gray-500 text-[18px] outline-none px-2"
              />

            </div>

            {/* Password */}
            <div className="flex flex-col">

              <label
                htmlFor="password"
                className="text-[20px] font-serif text-amber-50/50 ml-10"
              >
                Password :
              </label>

              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="   **********"
                className="ml-10 w-[370px] h-[40px] rounded-[10px] bg-amber-50/10 text-[18px] text-gray-500 outline-none px-2"
              />

            </div>

            {/* Login button */}
            <div className="flex justify-center mt-10">

              <button
                type="submit"
                disabled={loading}
                className="
                  text-white
                  bg-blue-900/50
                  w-[370px]
                  h-[40px]
                  rounded-[10px]
                  text-[20px]
                  font-serif
                  cursor-pointer
                  hover:bg-green-900/50
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                "
              >
                {loading
                  ? "Signing in..."
                  : `Sign in as ${role} →`}
              </button>

            </div>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 mt-10">

            <hr className="flex-1 border-gray-300" />

            <div className="text-gray-500">
              or
            </div>

            <hr className="flex-1 border-gray-300" />

          </div>

          {/* Register */}
          <div className="text-gray-400 flex justify-center mt-6">

            <div>
              Don't have account ?
            </div>

            <Link to="/register">

              <span className="text-blue-400 cursor-pointer font-bold text-[20px] ml-1">
                Create account
              </span>

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};