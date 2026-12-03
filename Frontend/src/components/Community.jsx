import creatorCommunity from "../assets/images/section3/img1.jpg";
import creatorWork from "../assets/images/section3/img2.jpg";
import creatorIncome from "../assets/images/section3/img3.jpg";
const Community = () => {
  const features = [
    {
      number: "01",
      title: "Build your community",
      description:
        "Bring your people together and create a space where your work and your community can grow.",
      image: creatorCommunity,
    },
    {
      number: "02",
      title: "Share what matters",
      description:
        "Give your audience something meaningful with exclusive content, ideas, and experiences.",
      image: creatorWork,
    },
    {
      number: "03",
      title: "Turn passion into income",
      description:
        "Build a sustainable creative career by letting your community support the work you love.",
      image: creatorIncome,
    },
  ];
  return (
    <section className="relative overflow-hidden text-black px-4 py-15 sm:px-5 lg:px-10">
      {/* Intro */}
      <div className="section3-intro mb-10 max-w-5xl">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-amber-950">
          Built for creators
        </p>

        <h2 className="text-xl font-light leading-[0.95] tracking-tight sm:text-4xl lg:text-[5rem]">
          Everything you need
          <br />
          to build your
          <br />
          creative world.
        </h2>
      </div>

      {/* Features */}
      <div className="space-y-15 lg:space-y-20">
        {features.map((feature, index) => (
          <div
            key={feature.number}
            className={`feature-item grid items-center gap-10 lg:grid-cols-2 lg:gap-25 ${
              index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
            }`}
          >
            {/* Image */}
            <div className="group overflow-hidden">
              <img
                data-aos="fade-right"
                src={feature.image}
                alt={feature.title}
                className="feature-image h-[200px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[400px] lg:h-[470px]"
              />
            </div>

            {/* Text */}
            <div className="feature-content max-w-xl">
              <span className="mb-8 block text-sm tracking-[0.2em] text-amber-950">
                {feature.number}
              </span>

              <h3
                data-aos="fade-left"
                className="text-4xl font-light leading-tight sm:text-5xl lg:text-6xl"
              >
                {feature.title}
              </h3>

              <p className="mt-8 max-w-md text-lg leading-relaxed text-amber-950 sm:text-xl">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* bottom */}
      {/* <div className="mt-20 flex flex-col gap-10 border-t border-white/10 pt-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-4xl text-2xl font-light leading-tight sm:text-4xl lg:text-4xl">
          Ready to build something
          <br />
          of your own?
        </h2>

        <a
          href="#"
          className="group inline-flex w-fit items-center gap-4 text-xl font-medium transition-transform duration-300 hover:translate-x-2 text-5xl text-sm text-white border-1 p-5 rounded-full  uppercase tracking-[0.15em] sm:text-2xl"
        >
          Start creating
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </a>
      </div> */}
    </section>
  );
};

export default Community;
