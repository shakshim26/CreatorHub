import { useEffect, useRef } from "react";
import logo from "../assets/images/heroSection/logo.png";
import bgImage from "../assets/images/heroSection/bg_image.jpg";

const Cta = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
        }
      },
      {
        threshold: 0.2,
      },
    );

    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ backgroundImage: `url(${bgImage})` }}
      className="final-cta relative min-h-screen overflow-hidden bg-cover bg-center px-4 py-15 sm:px-15 lg:px-20 lg:py-10"
    >
      {/* ================= Background C Shapes ================= */}
      {/* Image Overlay */}
      {/* Image Overlay */}
      <div className="absolute inset-0 z-0 bg-black/40" />

      {/* ================= Center Watermark ================= */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none">
        <span className="cta-watermark">CREATORHUB</span>
      </div>

      {/* ================= Main Content ================= */}

      <div className="relative text-white z-10">
        {/* Small Label */}

        <p className="final-label text-sm font-medium uppercase tracking-[0.25em]">
          Your space. Your community.
        </p>

        {/* Main Heading */}

        <h2 className="final-heading max-w-8xl pt-4 text-8xl font-extralight leading-[0.82] tracking-[-0.04em] sm:text-5xl lg:text-[7rem]">
          Create.
          <br />
          Connect.
          <br />
          <span className="inline-block font-medium text-9xl text-amber-950">
            Nothing in
          </span>
          <br />
          <span className="inline-block">between.</span>
        </h2>

        {/* ================= Description + CTA ================= */}

        <div className="mt-10 relative grid gap-12 lg:grid-cols-2 lg:items-end">
          {/* Left Text */}

          <div className="final-description max-w-xl">
            <p className="text-xl lg:text-3xl">
              CreatorHub gives you a direct space to build your community, share
              your work, and create something that belongs to you.
            </p>

            <p className="mt-6 text-base text-shadow-indigo-50 leading-relaxed opacity-70 sm:text-lg">
              No algorithms. No noise. Just your people and your work.
            </p>
          </div>

          {/* Right CTA */}

          <div className="final-actions absolute bottom-50  lg:right-10 right-0 lg:flex lg:flex-col lg:items-end">
            <a
              href="#"
              className="group inline-flex items-center gap-3 rounded-full border bg-white text-[#30251F] border-white px-5 py-4 text-lg font-medium  transition-all duration-300 hover:bg-[#30251F] hover:text-white hover:border-[#30251F] sm:px-2 sm:py-3 sm:text-xl"
            >
              Start creating
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>

            <p className="mt-5 text-sm">
              Already have an account?{" "}
              <a
                href="#"
                className="font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* ================= Floating Logo ================= */}
      {/* 
      <div className="final-image absolute bottom-10 right-[-20px] z-10 w-[150px] rotate-3 overflow-hidden rounded-[30px] border-4 border-white/70 shadow-2xl sm:right-10 sm:w-[240px] lg:bottom-[-70px] lg:right-20 lg:w-[220px]">
        <img
          src={logo}
          alt="CreatorHub"
          className="h-[200px] w-full object-cover sm:h-[320px] lg:h-[250px]"
        />
      </div> */}

      {/* ================= Bottom Brand ================= */}

      <div className="absolute bottom-2 left-6 z-20 sm:left-10 lg:left-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-950">
          CreatorHub
        </p>
      </div>
    </section>
  );
};

export default Cta;
