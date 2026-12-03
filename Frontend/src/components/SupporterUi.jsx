import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/heroSection/logo.png";

export const dateLabel = (value) => {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export function Avatar({ src, name = "Creator", size = "h-12 w-12" }) {
  return (
    <div
      className={`${size} shrink-0 overflow-hidden rounded-full
      bg-[#f5c9b9] flex items-center justify-center
      font-bold text-[#51372e]`}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </div>
  );
}

export function SupporterHeader() {
  return (
    <header
      className="sticky top-0 z-30 border-b
      border-[#e9e1d9] bg-[#faf7f3]/95 backdrop-blur"
    >
      <div
        className="mx-auto flex max-w-7xl items-center
        justify-between gap-4 px-4 py-4 md:px-8"
      >
        <Link to="/" className="flex items-center justify-center">
          <img
            src={logo}
            alt="CreatorHub Logo"
            className="h-15 w-15 object-contain"
          />
        </Link>

        <nav className="flex items-center gap-3 text-sm font-semibold md:gap-6">
          <NavLink
            to="/creators"
            className={({ isActive }) =>
              isActive
                ? "text-[#d86d63]"
                : "text-[#6b5c54] hover:text-[#30251f]"
            }
          >
            Explore
          </NavLink>

          <Link
            to="/"
            className="rounded-full border border-[#ded5cd]
            px-4 py-2 hover:bg-white"
          >
            Home
          </Link>

          <Link
            to="/login"
            className="rounded-full bg-[#30251f]
            px-4 py-2 text-white hover:bg-[#554139]"
          >
            Log in
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function CreatorTile({ creator }) {
  const name = creator.user?.username || "Creator";

  return (
    <Link
      to={`/creator/${creator._id}`}
      className="group overflow-hidden rounded-3xl
      border border-[#eee3dc] bg-white p-5 shadow-sm
      transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-center gap-4">
        <Avatar src={creator.profileImage} name={name} size="h-16 w-16" />

        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold">{name}</h3>

          <p className="text-sm text-[#97877d]">
            {creator.category || "Creator"}
          </p>
        </div>
      </div>

      <p
        className="mt-5 line-clamp-2 min-h-12
        text-sm leading-6 text-[#77685f]"
      >
        {creator.bio || "Discover the work and stories of this creator."}
      </p>

      <span
        className="mt-5 inline-flex rounded-full
        bg-[#f9ece7] px-5 py-2 text-sm
        font-bold text-[#b65f55]
        group-hover:bg-[#f5d8ce]"
      >
        View Profile →
      </span>
    </Link>
  );
}

export function PostCard({ post }) {
  const creator = post.creator || {};
  const name = creator.user?.username || "Creator";

  return (
    <article
      className="overflow-hidden rounded-[26px]
      border border-[#eee3dc] bg-white shadow-sm"
    >
      <div className="flex items-center justify-between gap-3 p-5">
        <Link
          to={`/creator/${creator._id}`}
          className="flex min-w-0 items-center gap-3"
        >
          <Avatar src={creator.profileImage} name={name} />

          <div>
            <p className="text-sm font-bold">{name}</p>

            <p className="text-xs text-[#a09186]">
              {creator.category || "Creator"}
              {" · "}
              {dateLabel(post.createdAt)}
            </p>
          </div>
        </Link>

        <span
          className="rounded-full bg-[#f8f0ea]
          px-3 py-1 text-xs text-[#927c70]"
        >
          {post.access === "members" ? "Members" : "Public"}
        </span>
      </div>

      <div className="px-5 pb-4">
        <h3 className="text-xl font-bold">{post.title}</h3>

        <p
          className="mt-2 line-clamp-3 text-sm
          leading-6 text-[#76675e]"
        >
          {post.content}
        </p>
      </div>

      {post.image && (
        <Link to={`/posts/${post._id}`} className="block bg-[#f5eee9]">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="mx-auto max-h-[440px]
            w-full object-contain"
          />
        </Link>
      )}

      <div
        className="flex items-center justify-between
        gap-3 p-5 text-sm"
      >
        <span className="text-[#a18d80]">Discover this creator's work</span>

        <Link
          to={`/posts/${post._id}`}
          className="font-bold text-[#c56d62] hover:underline"
        >
          View Post →
        </Link>
      </div>
    </article>
  );
}
