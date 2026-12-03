import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

import creator1 from "../assets/images/slider/slider3.jpg";
import creator2 from "../assets/images/heroSection/banner1.jpg";
import creator3 from "../assets/images/section3/img2.jpg";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", formData);

      localStorage.setItem("token", response.data.token);

      try {
        // Check whether creator profile already exists
        await api.get("/creators/me");

        // Profile exists
        navigate("/creator-dashboard");
      } catch (error) {
        if (error.response?.status === 404) {
          // Creator account but profile not created yet
          navigate("/creator-profile");
        } else if (error.response?.status === 403) {
          // Normal user
          navigate("/creators");
        } else {
          console.log("Profile check failed:", error.response?.data);
        }
      }
    } catch (error) {
      console.log("Login failed:", error.response?.data);
    }
  };

  const scenes = [
    {
      type: "image",
      source: creator1,
      title: "Discover Art",
      image: creator1,
      description: "Create Magic",
    },
    {
      type: "image",
      source: creator2,
      title: "Creators.",
      image: creator2,
      description: "is now a career.",
    },
    {
      type: "image",
      source: creator3,
      title: "Creators.",
      image: creator3,
      description: "is now a career.",
    },
  ];

  const [currentScene, setCurrentScene] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scene = scenes[currentScene];

  return (
    <div className="min-h-screen bg-[#F7F3EE] px-4 py-4 text-[#30251F] sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1500px] flex-col overflow-hidden rounded-3xl bg-white shadow-xl lg:flex-row">
        {/* LEFT SIDE */}
        <div className="relative min-h-[500px] overflow-hidden bg-[#C8D7E8] lg:w-[48%]">
          {/* Creator Image */}
          <img
            key={scene.source}
            src={scene.source}
            alt="Creator working in studio"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Logo */}
          <div className="absolute left-7 top-7 z-10">
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-white"
            >
              CreatorHub
            </Link>
          </div>

          {/* Small Label */}
          <div className="absolute right-7 top-7 z-10 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#30251F] backdrop-blur-sm">
            WELCOME BACK →
          </div>

          {/* Bottom Text */}
          <div className="absolute bottom-8 left-7 right-7 z-10 text-white sm:bottom-10 sm:left-10 sm:right-10">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em]">
              YOUR SPACE. YOUR COMMUNITY.
            </p>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Your creative space is waiting.
            </h1>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-24">
          <div className="w-full max-w-xl">
            {/* Back */}
            <div className="mb-10">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#30251F]/60 transition hover:text-[#30251F]"
              >
                ← Back to home
              </Link>
            </div>

            {/* Heading */}
            <div className="mb-9">
              <p className="mb-3 text-xs font-bold tracking-[0.22em] text-[#30251F]/50">
                WELCOME BACK
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Login to CreatorHub
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-[#30251F]/60">
                Welcome back. Continue building your creative space.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-[#30251F]/50 transition hover:text-[#30251F]"
                  >
                    Forgot password?
                  </button>
                </div>

                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="mt-3 w-full rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-6 py-4 text-sm font-bold text-[#30251F] transition duration-300 hover:scale-[1.01] hover:shadow-lg"
              >
                Log in →
              </button>
            </form>

            {/* Register */}
            <p className="mt-7 text-center text-sm text-[#30251F]/60">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-[#30251F] underline underline-offset-4 transition hover:opacity-60"
              >
                Create account →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
