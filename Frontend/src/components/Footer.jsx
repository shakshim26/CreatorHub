const Footer = () => {
  return (
    <footer className="bg-[#30251F] px-6 py-16 text-white sm:px-10 lg:px-16 pt-10">
      {/* Main Footer */}
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h2 className="text-4xl font-semibold tracking-tight">CreatorHub</h2>

          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            A space for creators to build communities, share their work, and
            grow together.
          </p>
        </div>

        {/* Creators */}
        <div>
          <h3 className="mb-5 text-xl font-semibold uppercase tracking-[0.15em]">
            Creators
          </h3>

          <div className="space-y-3 text-sm text-white/60">
            <a href="#" className="block transition hover:text-white">
              Podcasters
            </a>

            <a href="#" className="block transition hover:text-white">
              Video Creators
            </a>

            <a href="#" className="block transition hover:text-white">
              Musicians
            </a>

            <a href="#" className="block transition hover:text-white">
              Artists
            </a>

            <a href="#" className="block transition hover:text-white">
              Game Devs
            </a>
          </div>
        </div>

        {/* Features */}
        <div>
          <h3 className="mb-5 text-xl font-semibold uppercase tracking-[0.15em]">
            Features
          </h3>

          <div className="space-y-3 text-sm text-white/60">
            <a href="#" className="block transition hover:text-white">
              Build your community
            </a>

            <a href="#" className="block transition hover:text-white">
              Share your work
            </a>

            <a href="#" className="block transition hover:text-white">
              Grow your audience
            </a>

            <a href="#" className="block transition hover:text-white">
              Earn from your work
            </a>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="mb-5 text-xl font-semibold uppercase tracking-[0.15em]">
            Resources
          </h3>

          <div className="space-y-3 text-sm text-white/60">
            <a href="#" className="block transition hover:text-white">
              Help
            </a>

            <a href="#" className="block transition hover:text-white">
              FAQs
            </a>

            <a href="#" className="block transition hover:text-white">
              Contact
            </a>

            <a href="#" className="block transition hover:text-white">
              About
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-16 border-t border-white/10 pt-8">
        <div className="flex flex-col gap-4 text-xl text-white/50 sm:flex-row sm:items-center sm:justify-between hover:text-white hover:text-3xl">
          <p>© 2026 CreatorHub. A personal project.</p>

          <div className="flex gap-6">
            <a href="#" className="transition text-xl hover:text-white">
              Privacy
            </a>

            <a href="#" className="transition text-xl hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
