import { Link } from "react-router-dom";
import creator1 from "../assets/images/slider/slider1.jpg";
import creator2 from "../assets/images/slider/slider2.jpg";
import creator3 from "../assets/images/slider/slider3.jpg";
import creator4 from "../assets/images/slider/slider4.jpg";
import creator5 from "../assets/images/slider/slider5.jpg";
import creator6 from "../assets/images/slider/slider6.jpg";
import creator7 from "../assets/images/slider/slider7.jpg";
import creator8 from "../assets/images/slider/slider8.jpg";
import Creators from "../pages/Creators";

const creatorsRowOne = [
  {
    image: creator1,
    name: "Jade Vohra",
    category: "Music",
  },
  {
    image: creator2,
    name: "Tim Chantrad",
    category: "Art",
  },
  {
    image: creator3,
    name: "Kevin Woo",
    category: "Podcast",
  },
  {
    image: creator4,
    name: "Jerry Pole",
    category: "Writing",
  },
];

const creatorsRowTwo = [
  {
    image: creator5,
    name: "Maya Chen",
    category: "Illustration",
  },
  {
    image: creator6,
    name: "Aarav Singh",
    category: "Music",
  },
  {
    image: creator7,
    name: "Nora James",
    category: "Photography",
  },
  {
    image: creator8,
    name: "Leo Martin",
    category: "Design",
  },
];

const CreatorCard = ({ creator }) => {
  return (
    <div className=" group relative w-[260px] shrink-0 overflow-hidden sm:w-[320px] lg:w-[380px]">
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={creator.image}
          alt={creator.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />

      <div className="absolute bottom-5 left-5 text-white">
        <p className="text-base font-medium sm:text-lg">{creator.name} →</p>
      </div>
    </div>
  );
};

const CreatorShowcase = () => {
  return (
    <section className="intro-section pb-20 pt-10 overflow-hidden bg-[#C8D7E8]  text-[#30251F]">
      {/* Section Heading */}

      <div className="intro-heading px-6 sm:px-10 lg:px-15">
        <span className="text-sm pl-4 lg:pl-5 font-medium text-black uppercase tracking-[0.2em]">
          Creators, Community & Ideas
        </span>

        <h3 className=" font-light leading-[0.9] tracking-tight text-3xl pl-4 lg:pl-0 lg:text-[5rem]">
          Creativity,
          <br />
          powered by,
          <br />
          community.
        </h3>
      </div>

      {/* Row One */}

      <div className="">
        <div className=" marquee-left flex w-max gap-6">
          {[...creatorsRowOne, ...creatorsRowOne].map((creator, index) => (
            <div
              key={`row-one-${index}`}
              className={index % 2 === 0 ? "translate-y-0" : "translate-y-20"}
            >
              <CreatorCard creator={creator} />
            </div>
          ))}
        </div>
      </div>

      {/* Row Two */}

      <div className="mt-30 ">
        <div className="marquee-right flex w-max gap-6">
          {[...creatorsRowTwo, ...creatorsRowTwo].map((creator, index) => (
            <div
              key={`row-two-${index}`}
              className={index % 2 === 0 ? "translate-y-16" : "translate-y-0"}
            >
              <CreatorCard key={`row-two-${index}`} creator={creator} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Description */}

      <div className="intro-bottom mt-25 px-6 sm:px-10 lg:flex lg:items-end lg:justify-between lg:px-16">
        <span className="max-w-xl text-[#30251F] text-xl font-medium leading-relaxed sm:text-2xl">
          CreatorHub is a place to build community <br /> with your biggest
          supporters, <br />
          share your creative work and <br /> turn your passion into something
          of your own.
        </span>
        <Link to="/creators">
          <p className="mb-20 text-5xl text-sm text-[#30251F] border-[#30251F] uppercase tracking-[0.15em]">
            Explore <br /> creators →
          </p>
        </Link>
      </div>
    </section>
  );
};

export default CreatorShowcase;
