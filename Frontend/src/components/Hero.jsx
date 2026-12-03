import video1 from "../assets/videos/hero-1.mp4";
import video2 from "../assets/videos/hero-2.mp4";
import video3 from "../assets/videos/hero-3.mp4";
import video4 from "../assets/videos/hero-4.mp4";

import creator1 from "../assets/images/heroSection/banner1.jpg";
import creator2 from "../assets/images/heroSection/banner4.jpg";
import creator3 from "../assets/images/heroSection/banner2.jpg";
import creator4 from "../assets/images/heroSection/person.jpg";
import { useEffect, useState } from "react";

const Hero = () => {
  const scenes = [
    {
      type: "video",
      source: video1,
      title: "Your house",
      image: creator3,
      description: "Your rules.",
    },

    {
      type: "video",
      source: video2,
      title: "Where",
      image: creator1,
      description: "Podcasts grow.",
    },

    {
      type: "video",
      source: video3,
      title: "Where",
      image: creator2,
      description: "Podcasts grow.",
    },

    {
      type: "video",
      source: video4,
      title: "Speak",
      image: creator4,
      description: "volumes.",
    },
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
    <section className="Hero-section relative min-h-screen overflow-hidden">
      {scene.type === "video" ? (
        <video
          key={scene.source}
          src={scene.source}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <img
          key={scene.source}
          src={scene.source}
          alt={scene.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      {/* Hero Content */}
      <div className="relative flex flex-row items-center justify-center z-10 min-h-screen text-white">
        <div className="absolute text-white left-6 lg:top-1/2 top-30 -translate-y-1/2 sm:left-10 lg:left-16">
          <h1 className="max-w-3xl text-6xl font-light leading-none tracking-tight sm:text-7xl text-2xl lg:text-[8rem]">
            {scene.title}
          </h1>
        </div>
        {/* Creator Information */}
        <div className="creator-details absolute right-6 top-1/2 lg:top-1/2 flex max-w-sm -translate-y-1/2 items-center gap-4 sm:right-10 lg:right-20">
          {/* Creator Image */}
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-white/40">
            <img
              src={scene.image}
              alt="Creator"
              className="h-full w-full object-cover"
            />
          </div>
          {/* Creator Text */}
          <p className="text-sm leading-relaxed sm:text-base">
            Creators are building communities, sharing their work, and turning
            their passion into something meaningful. →
          </p>
        </div>
        {/* Bottom Right Text */}
        <div className="absolute bottom-8 right-6 sm:right-10 lg:right-16">
          <h2 className="text-5xl font-light tracking-tight sm:text-6xl lg:text-[7rem]">
            {scene.description}
          </h2>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-6 sm:left-10 lg:left-16">
          <span className="text-4xl font-light">↓</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
