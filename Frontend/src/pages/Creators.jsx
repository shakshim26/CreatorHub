// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// import api from "../api/axios";

// const Creators = () => {
//   const [creators, setCreators] = useState([]);
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchExploreData = async () => {
//       try {
//         const [creatorResponse, postResponse] = await Promise.all([
//           api.get("/creators"),
//           api.get("/post"),
//         ]);

//         setCreators(creatorResponse.data.creators);
//         setPosts(postResponse.data.posts);
//       } catch (error) {
//         console.log("Failed to fetch explore data:", error.response?.data);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchExploreData();
//   }, []);

//   /*
//     Each creator can have multiple posts.

//     We only want the latest post
//     from each creator.
//   */

//   const latestPostsByCreator = creators
//     .map((creator) => {
//       const creatorPosts = posts
//         .filter((post) => post.creator?._id === creator._id)
//         .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

//       return creatorPosts[0];
//     })
//     .filter(Boolean);

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] text-[#30251F]">
//         <p className="text-sm font-medium">Loading creators...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
//       {/* HEADER */}

//       <header className="border-b border-[#30251F]/10">
//         <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
//           <Link to="/" className="text-xl font-bold tracking-tight">
//             CreatorHub
//           </Link>

//           <Link
//             to="/"
//             className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
//           >
//             ← Back to Home
//           </Link>
//         </div>
//       </header>

//       {/* MAIN */}

//       <main className="mx-auto max-w-5xl px-5 pb-24 pt-8 sm:px-8">
//         {/* CREATOR STORIES */}

//         <section>
//           <div className="mb-5">
//             <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
//               Community
//             </p>

//             <h1 className="mt-2 text-3xl font-bold tracking-tight">Creators</h1>
//           </div>

//           {/* CREATOR CIRCLES */}

//           <div className="flex gap-5 overflow-x-auto pb-4">
//             {creators.map((creator) => {
//               const creatorName = creator.user?.name || "Creator";

//               return (
//                 <Link
//                   key={creator._id}
//                   to={`/creator/${creator._id}`}
//                   className="group w-20 shrink-0 text-center"
//                 >
//                   {/* PROFILE CIRCLE */}

//                   <div className="h-20 w-20 overflow-hidden rounded-full bg-[#C8D7E8] p-[2px] transition-transform duration-300 group-hover:scale-105">
//                     <div className="h-full w-full overflow-hidden rounded-full">
//                       {creator.profileImage ? (
//                         <img
//                           src={creator.profileImage}
//                           alt={creatorName}
//                           className="h-full w-full object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-full w-full items-center justify-center text-xl font-bold">
//                           {creatorName.charAt(0)}
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                   {/* CREATOR NAME */}

//                   <p className="mt-2 truncate text-xs font-semibold">
//                     {creatorName}
//                   </p>
//                 </Link>
//               );
//             })}
//           </div>
//         </section>

//         {/* LATEST POSTS */}

//         <section className="mx-auto mt-12 max-w-2xl">
//           <div className="mb-7">
//             <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
//               From the community
//             </p>

//             <div className="mt-2 flex items-end justify-between">
//               <h2 className="text-3xl font-bold tracking-tight">Latest work</h2>

//               <span className="text-sm text-[#30251F]/40">
//                 {latestPostsByCreator.length} creators
//               </span>
//             </div>
//           </div>

//           {/* FEED */}

//           <div className="space-y-10">
//             {latestPostsByCreator.length > 0 ? (
//               latestPostsByCreator.map((post) => {
//                 const creatorName = post.creator?.user?.name || "Creator";

//                 const creatorImage = post.creator?.profileImage || "";

//                 const likeCount = post.likes?.length || post.likesCount || 0;

//                 return (
//                   <article
//                     key={post._id}
//                     className="overflow-hidden rounded-3xl border border-[#30251F]/10 bg-white shadow-sm"
//                   >
//                     {/* CREATOR HEADER */}

//                     <div className="flex items-center justify-between px-5 py-5 sm:px-6">
//                       <Link
//                         to={`/creator/${post.creator?._id}`}
//                         className="flex items-center gap-3"
//                       >
//                         {/* PROFILE IMAGE */}

//                         <div className="h-11 w-11 overflow-hidden rounded-full bg-[#C8D7E8]">
//                           {creatorImage ? (
//                             <img
//                               src={creatorImage}
//                               alt={creatorName}
//                               className="h-full w-full object-cover"
//                             />
//                           ) : (
//                             <div className="flex h-full w-full items-center justify-center font-bold">
//                               {creatorName.charAt(0)}
//                             </div>
//                           )}
//                         </div>

//                         {/* CREATOR INFO */}

//                         <div>
//                           <p className="text-sm font-bold">{creatorName}</p>

//                           <p className="text-xs text-[#30251F]/45">
//                             {post.creator?.category || "Creator"}
//                           </p>
//                         </div>
//                       </Link>
//                     </div>

//                     {/* POST TEXT */}

//                     <div className="px-5 pb-5 sm:px-6">
//                       <h3 className="text-xl font-bold leading-7">
//                         {post.title}
//                       </h3>

//                       {post.content && (
//                         <p className="mt-2 text-sm leading-6 text-[#30251F]/60">
//                           {post.content}
//                         </p>
//                       )}
//                     </div>

//                     {/* POST IMAGE */}

//                     {post.image && (
//                       <div className="overflow-hidden bg-[#C8D7E8]">
//                         <img
//                           src={post.image}
//                           alt={post.title}
//                           className="max-h-[700px] w-full object-cover"
//                         />
//                       </div>
//                     )}

//                     {/* POST FOOTER */}

//                     <div className="px-5 py-5 sm:px-6">
//                       <button
//                         type="button"
//                         className="flex items-center gap-2 text-sm font-semibold text-[#30251F]/70 transition hover:text-[#30251F]"
//                       >
//                         <span className="text-2xl leading-none">♡</span>

//                         <span>{likeCount} likes</span>
//                       </button>
//                     </div>
//                   </article>
//                 );
//               })
//             ) : (
//               <div className="rounded-3xl border border-dashed border-[#30251F]/15 bg-white/50 px-6 py-16 text-center">
//                 <p className="text-lg font-semibold">No posts yet.</p>

//                 <p className="mt-2 text-sm text-[#30251F]/50">
//                   Creators will appear here when they share their work.
//                 </p>
//               </div>
//             )}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Creators;

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

import {
  CreatorTile,
  PostCard,
  SupporterHeader,
  Avatar,
} from "../components/SupporterUI";

export default function Creators() {
  const [creators, setCreators] = useState([]);
  const [posts, setPosts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCommunity() {
      try {
        const [creatorResult, postResult] = await Promise.allSettled([
          api.get("/creators"),
          api.get("/post"),
        ]);

        if (!active) return;

        if (creatorResult.status === "fulfilled") {
          setCreators(creatorResult.value.data.creators || []);
        } else {
          setError("Unable to load creators.");
        }

        if (postResult.status === "fulfilled") {
          setPosts(postResult.value.data.posts || []);
        } else if (postResult.reason?.response?.status === 401) {
          setError("Please log in to see community posts.");
        } else {
          setError("Unable to load community posts.");
        }
      } catch {
        if (active) {
          setError("Something went wrong.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCommunity();

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(creators.map((c) => c.category).filter(Boolean))],
    [creators],
  );

  const filteredCreators = useMemo(() => {
    return creators.filter((creator) => {
      const matchesCategory =
        category === "All" || creator.category === category;

      const searchText = [creator.user?.username, creator.category, creator.bio]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchText.includes(query.toLowerCase());
    });
  }, [creators, category, query]);

  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => {
        if (post.access === "members") return false;

        const text = [post.title, post.content, post.creator?.user?.username]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return text.includes(query.toLowerCase());
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [posts, query]);

  return (
    <div className="min-h-screen bg-[#faf7f3] text-[#30251f]">
      <SupporterHeader />

      <div
        className="mx-auto grid max-w-7xl gap-7
        px-4 py-8 md:px-8
        lg:grid-cols-[205px_minmax(0,1fr)_245px]"
      >
        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block">
          <div
            className="sticky top-24 rounded-3xl
            border border-[#eee4dc] bg-white p-5"
          >
            <p
              className="mb-6 text-xs font-bold
              uppercase tracking-widest text-[#a99589]"
            >
              Your Space
            </p>

            <div className="space-y-5 text-sm font-semibold">
              <Link to="/creators" className="block text-[#d66e65]">
                ✦ Explore Creators
              </Link>

              <Link to="/" className="block">
                ⌂ Home
              </Link>

              <Link to="/login" className="block">
                ♡ My Account
              </Link>
            </div>

            <div
              className="mt-9 rounded-2xl
              bg-[#f9ece6] p-4"
            >
              <p className="font-bold">Support Creativity</p>

              <p
                className="mt-2 text-xs leading-5
                text-[#806d62]"
              >
                Discover talented creators and become part of their community.
              </p>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 space-y-10">
          {/* HERO */}
          <section
            className="relative overflow-hidden
            rounded-[32px] bg-[#30251f]
            px-7 py-10 text-white sm:px-10"
          >
            <div
              className="absolute -right-16 -top-24
              h-64 w-64 rounded-full
              bg-[#ee9b82]/30 blur-3xl"
            />

            <p
              className="relative text-xs font-bold
              uppercase tracking-[.24em]
              text-[#ffb69f]"
            >
              Welcome to CreatorHub
            </p>

            <h1
              className="relative mt-4 max-w-lg
              text-4xl font-black leading-tight
              sm:text-5xl"
            >
              Find creators who inspire you.
            </h1>

            <p
              className="relative mt-4 max-w-md
              text-sm leading-6 text-[#e6d9d1]"
            >
              Explore original work, discover talent, and connect with creative
              communities.
            </p>

            <input
              type="search"
              placeholder="Search creators or posts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="relative mt-7 w-full
              rounded-2xl border border-white/20
              bg-white px-5 py-4 text-sm
              text-[#30251f] outline-none
              focus:ring-2 focus:ring-[#f0a48d]"
            />
          </section>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-[#fff0e8]
              p-4 text-sm text-[#9c4b3f]"
            >
              {error}
            </div>
          )}

          {/* CREATOR DISCOVERY */}
          <section>
            <div
              className="mb-5 flex items-end
              justify-between gap-3"
            >
              <div>
                <p
                  className="text-xs font-bold
                  uppercase tracking-widest
                  text-[#b4a398]"
                >
                  People to Discover
                </p>

                <h2 className="mt-1 text-2xl font-black">Featured Creators</h2>
              </div>

              <span className="text-sm text-[#a18d80]">
                {filteredCreators.length} creators
              </span>
            </div>

            <div
              className="mb-5 flex gap-2
              overflow-x-auto pb-2"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-full
                    px-4 py-2 text-xs font-bold
                    ${
                      category === item
                        ? "bg-[#30251f] text-white"
                        : "border border-[#e9dfd7] bg-white text-[#77675d]"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {loading ? (
              <p>Loading creators...</p>
            ) : filteredCreators.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredCreators.map((creator) => (
                  <CreatorTile key={creator._id} creator={creator} />
                ))}
              </div>
            ) : (
              <div
                className="rounded-2xl bg-white
                p-8 text-center text-sm text-[#97877d]"
              >
                No matching creators found.
              </div>
            )}
          </section>

          {/* COMMUNITY FEED */}
          <section>
            <div className="mb-5">
              <p
                className="text-xs font-bold
                uppercase tracking-widest
                text-[#b4a398]"
              >
                From the Community
              </p>

              <h2 className="mt-1 text-2xl font-black">Latest Work</h2>
            </div>

            <div className="space-y-6">
              {filteredPosts.length ? (
                filteredPosts.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))
              ) : (
                <div
                  className="rounded-2xl bg-white
                  p-8 text-center text-sm text-[#97877d]"
                >
                  {loading ? "Loading posts..." : "No public posts available."}
                </div>
              )}
            </div>
          </section>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <div
              className="rounded-3xl border
              border-[#eee4dc] bg-white p-5"
            >
              <h3 className="font-black">Discover More</h3>

              <p
                className="mt-2 text-sm leading-6
                text-[#86746a]"
              >
                Meet creators making things you love.
              </p>

              <div className="mt-5 space-y-4">
                {creators.slice(0, 4).map((creator) => (
                  <Link
                    key={creator._id}
                    to={`/creator/${creator._id}`}
                    className="flex items-center gap-3"
                  >
                    <Avatar
                      src={creator.profileImage}
                      name={creator.user?.username}
                      size="h-10 w-10"
                    />

                    <div className="min-w-0">
                      <p
                        className="truncate text-sm
                        font-bold"
                      >
                        {creator.user?.username || "Creator"}
                      </p>

                      <p
                        className="truncate text-xs
                        text-[#a18d80]"
                      >
                        {creator.category || "Creator"}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div
              className="rounded-3xl bg-gradient-to-br
              from-[#f9d2c6] to-[#ffe5b9] p-6"
            >
              <h3 className="text-lg font-black">Made for creators.</h3>

              <p
                className="mt-2 text-sm
                leading-6 text-[#775f51]"
              >
                Loved by supporters. Every creative journey starts with a
                community.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
