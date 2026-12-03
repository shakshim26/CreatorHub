import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

import creator1 from "../assets/images/slider/slider3.jpg";
import creator2 from "../assets/images/heroSection/banner1.jpg";
import creator3 from "../assets/images/section3/img2.jpg";

const Register = () => {
  const navigate = useNavigate();

  // const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  //   password: "",
  //   role: "supporter",
  // });

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    role: "supporter",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const response = await api.post("/auth/register", formData);

  //     console.log("Registration successful:", response.data);

  //     navigate("/login");
  //   } catch (error) {
  //     console.log("Registration failed:", error.response?.data);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", {
        ...formData,
        name: formData.name.trim(),
        username: formData.username.trim().toLowerCase(),
        email: formData.email.trim().toLowerCase(),
      });

      navigate("/login");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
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
          <img
            key={scene.source}
            src={scene.source}
            alt="Creator working in studio"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20" />

          {/* Branding */}

          <div className="absolute left-7 top-7 z-10">
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-white"
            >
              CreatorHub
            </Link>
          </div>

          {/* Label */}

          <div className="absolute right-7 top-7 z-10 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#30251F] backdrop-blur-sm">
            CREATE YOUR SPACE →
          </div>

          {/* Bottom Text */}

          <div className="absolute bottom-8 left-7 right-7 z-10 text-white sm:bottom-10 sm:left-10 sm:right-10">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em]">
              YOUR SPACE. YOUR COMMUNITY.
            </p>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Make your work a place people can belong.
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
                JOIN CREATORHUB
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Create your account
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-[#30251F]/60">
                Join CreatorHub and start building your creative space.
              </p>
            </div>

            {/* Register Form */}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                />
              </div>

              {/* Username */}

              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-semibold"
                >
                  Username
                </label>

                <div className="flex items-center rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4">
                  <span className="text-[#30251F]/50">@</span>

                  <input
                    id="username"
                    name="username"
                    type="text"
                    value={formData.username}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        username: e.target.value.toLowerCase(),
                      }))
                    }
                    placeholder="olivia.creates"
                    minLength={3}
                    maxLength={30}
                    pattern="[a-z0-9._]+"
                    autoComplete="username"
                    required
                    className="w-full bg-transparent px-2 py-4 text-sm outline-none"
                  />
                </div>

                <p className="mt-2 text-xs text-[#30251F]/50">
                  This username will appear on your public profile.
                </p>
              </div>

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
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  className="w-full rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                />
              </div>

              {/* Role */}

              <div>
                <label className="mb-3 block text-sm font-semibold">
                  How do you want to use CreatorHub?
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  {/* Creator */}

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        role: "creator",
                      }))
                    }
                    className={`rounded-2xl border p-4 text-left transition ${
                      formData.role === "creator"
                        ? "border-[#30251F] bg-[#30251F] text-white"
                        : "border-[#30251F]/15 bg-[#F7F3EE] hover:border-[#30251F]/30"
                    }`}
                  >
                    <p className="font-bold">I'm a Creator</p>

                    <p
                      className={`mt-1 text-xs leading-5 ${
                        formData.role === "creator"
                          ? "text-white/70"
                          : "text-[#30251F]/55"
                      }`}
                    >
                      Share your work and build a community.
                    </p>
                  </button>

                  {/* Supporter */}

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        role: "supporter",
                      }))
                    }
                    className={`rounded-2xl border p-4 text-left transition ${
                      formData.role === "supporter"
                        ? "border-[#30251F] bg-[#30251F] text-white"
                        : "border-[#30251F]/15 bg-[#F7F3EE] hover:border-[#30251F]/30"
                    }`}
                  >
                    <p className="font-bold">I'm a Supporter</p>

                    <p
                      className={`mt-1 text-xs leading-5 ${
                        formData.role === "user"
                          ? "text-white/70"
                          : "text-[#30251F]/55"
                      }`}
                    >
                      Discover creators and support their work.
                    </p>
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Button */}

              <button
                type="submit"
                className="mt-3 w-full rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-6 py-4 text-sm font-bold text-[#30251F] transition duration-300 hover:scale-[1.01] hover:shadow-lg"
              >
                Create account →
              </button>
            </form>

            {/* Login */}

            <p className="mt-7 text-center text-sm text-[#30251F]/60">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#30251F] underline underline-offset-4 transition hover:opacity-60"
              >
                Log in →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
