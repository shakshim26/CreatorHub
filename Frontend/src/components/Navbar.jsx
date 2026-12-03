import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/heroSection/logo.png";

const Navbar = () => {
  // ================= SCROLL STATE =================
  const [scrolled, setScrolled] = useState(false);

  // ================= CREATORS DROPDOWN STATE =================
  // false = dropdown hidden
  // true = dropdown visible
  const [creatorsOpen, setCreatorsOpen] = useState(false);

  // ================= SCROLL DETECTION =================
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ================= NAV LINK STYLE =================
  const navLinkClass = `
    text-xl
    font-medium
    tracking-wide
    transition-all
    duration-300
    ${
      scrolled
        ? "font-bold text-black hover:text-pink-500"
        : "text-white hover:text-pink-300"
    }
  `;

  // ================= CREATORS DROPDOWN DATA =================
  const creatorCategories = [
    {
      title: "Podcasters →",
      description: [
        "Get to know your listeners",
        "Cut through the noise",
        "More ways to get paid",
        "Other podcasters on CreatorHub",
      ],
    },
    {
      title: "Video creators →",
      description: [
        "Turn your viewers into your people",
        "Reach every fan, every time",
        "More ways to get paid",
        "Other video creators on CreatorHub",
      ],
    },
    {
      title: "Musicians →",
      description: [
        "From your mind to their ears",
        "Share more than music",
        "More ways to get paid",
        "Other musicians on CreatorHub",
      ],
    },
    {
      title: "Artists →",
      description: [
        "Earning made easy",
        "Create what inspires you",
        "Build community around your art",
        "Other artists on CreatorHub",
      ],
    },
    {
      title: "Game devs →",
      description: [
        "A safe way to get paid",
        "Selling made simple",
        "Where real community thrives",
        "Other game devs on CreatorHub",
      ],
    },
  ];

  return (
    <nav
      className={`
        fixed
        left-0
        top-0
        z-50
        w-full
        transition-all
        duration-500

        ${scrolled ? "bg-[rgba(255,255,255,0.8)] shadow-sm" : "bg-transparent"}
      `}
    >
      {/* =====================================================
          NAVBAR MAIN CONTENT
          ===================================================== */}

      <div className="mx-auto flex h-20 max-w-8xl items-center justify-between px-5 lg:px-20">
        {/* =====================================================
            LEFT NAVIGATION
            ===================================================== */}

        <div className="hidden items-center gap-10 md:flex">
          {/* =================================================
              CREATORS
              ================================================= */}

          <div>
            <button
              className={navLinkClass}
              onMouseEnter={() => setCreatorsOpen(true)}
            >
              Creators
            </button>
          </div>

          {/* =================================================
              OTHER NAV LINKS
              ================================================= */}

          <a href="#" className={navLinkClass}>
            Features
          </a>

          <a href="#" className={navLinkClass}>
            Pricing
          </a>

          <a href="#" className={navLinkClass}>
            Resources
          </a>
        </div>

        {/* =====================================================
            CENTER LOGO
            ===================================================== */}

        <div className="relative hidden h-12 w-40 md:flex">
          {/* CreatorHub text before scroll */}
          <div
            className={`
              absolute
              inset-0
              flex
              items-center
              justify-center
              text-2xl
              font-bold
              tracking-wide
              transition-all
              duration-500

              ${scrolled ? "scale-75 opacity-0" : "scale-100 opacity-100"}
            `}
          >
            <span className={scrolled ? "text-black" : "text-white"}>
              CreatorHub
            </span>
          </div>

          {/* Logo after scroll */}
          <div
            className={`
              absolute
              inset-0
              flex
              items-center
              justify-center
              transition-all
              duration-500

              ${scrolled ? "scale-100 opacity-100" : "scale-75 opacity-0"}
            `}
          >
            <img
              src={logo}
              alt="CreatorHub logo"
              className="h-15 w-15 object-contain"
            />
          </div>
        </div>

        {/* =====================================================
            RIGHT NAVIGATION
            ===================================================== */}

        <div className="hidden items-center gap-10 md:flex">
          {/* Login */}
          <Link to="/login">
            <button
              className={`
              rounded-full
              border
              px-6
              py-3
              text-xl
              font-semibold
              transition-all
              duration-300

              ${
                scrolled
                  ? "border-black text-black hover:bg-black hover:text-white"
                  : "border-white text-white hover:bg-black hover:text-white"
              }
            `}
            >
              Login
            </button>
          </Link>

          {/* Get Started */}
          <Link to="/register">
            <button
              className="
              rounded-full
              bg-gradient-to-r
              from-pink-500
              to-orange-400
              px-6
              py-3
              text-xl
              font-semibold
              tracking-wide
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-lg
            "
            >
              Get Started
            </button>
          </Link>
        </div>

        {/* =====================================================
            MOBILE
            ===================================================== */}

        <div className="flex w-full items-center justify-between md:hidden">
          <div className="flex items-center justify-around gap-10">
            <button
              className={`
                text-2xl
                ${scrolled ? "text-gray-900" : "text-white"}
              `}
            >
              ☰
            </button>

            <div className="absolute left-1/2 -translate-x-1/2">
              <img
                src={logo}
                alt="CreatorHub"
                className="h-11 w-11 object-contain"
              />
            </div>
          </div>

          <button
            className={`
              rounded-full
              border
              px-6
              py-3
              text-xl
              font-semibold
              transition-all
              duration-300

              ${
                scrolled
                  ? "border-black text-black hover:bg-black hover:text-white"
                  : "border-white text-white hover:bg-black hover:text-white"
              }
            `}
          >
            Login
          </button>
        </div>
      </div>

      {/* =========================================================
          FULL WIDTH CREATORS DROPDOWN

          IMPORTANT:
          This is OUTSIDE the navbar flex container.

          fixed + left-0 + w-full
          = entire browser width
          ========================================================= */}

      <div
        onMouseEnter={() => setCreatorsOpen(true)}
        onMouseLeave={() => setCreatorsOpen(false)}
        className={`
          fixed
          left-0
          top-20
          z-50
          w-full

          bg-[rgba(255,255,255,0.8)]
          text-black
          shadow-xl
          backdrop-blur-sm

          transition-all
          duration-300
          ease-out

          ${
            creatorsOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible translate-y-2 opacity-0"
          }
        `}
      >
        {/* =====================================================
            DROPDOWN CONTENT
            ===================================================== */}

        <div
          className="
            mx-auto
            grid
            max-w-[1600px]
            grid-cols-2
            gap-8
            px-8
            py-8

            md:grid-cols-3

            lg:grid-cols-5
            lg:px-12
            lg:py-10
          "
        >
          {creatorCategories.map((category) => (
            <div key={category.title}>
              {/* Category title */}
              <a
                href="#"
                className="
                  block
                  text-lg
                  font-semibold
                  transition-colors
                  duration-200
                  hover:text-pink-500
                "
              >
                {category.title}
              </a>

              {/* Category descriptions */}
              <div className="mt-5 space-y-3">
                {category.description.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="
                      block
                      text-sm
                      leading-relaxed
                      text-gray-500
                      transition-all
                      duration-200
                      hover:translate-x-1
                      hover:text-black
                    "
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
