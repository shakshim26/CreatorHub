// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";

// import api from "../api/axios";

// const PublicCreatorProfile = () => {
//   const { id } = useParams();

//   const [creator, setCreator] = useState(null);
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCreatorData = async () => {
//       try {
//         const [creatorResponse, postResponse] = await Promise.all([
//           api.get(`/creators/${id}`),
//           api.get("/post"),
//         ]);

//         const creatorData = creatorResponse.data.creator;
//         const allPosts = postResponse.data.posts;

//         setCreator(creatorData);

//         // Only this creator's posts
//         const creatorPosts = allPosts
//           .filter((post) => post.creator?._id === creatorData._id)
//           .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

//         setPosts(creatorPosts);
//       } catch (error) {
//         console.log("Failed to load creator profile:", error.response?.data);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCreatorData();
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] text-[#30251F]">
//         <p className="text-sm font-medium">Loading profile...</p>
//       </div>
//     );
//   }

//   if (!creator) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] text-[#30251F]">
//         <p className="text-sm font-medium">Creator profile not found.</p>
//       </div>
//     );
//   }

//   const creatorName = creator.user?.name || "Creator";

//   const latestPost = posts[0];

//   return (
//     <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
//       {/* HEADER */}

//       <header className="border-b border-[#30251F]/10 bg-[#F7F3EE]">
//         <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
//           <Link to="/" className="text-xl font-bold tracking-tight">
//             CreatorHub
//           </Link>

//           <Link
//             to="/creators"
//             className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
//           >
//             ← Explore creators
//           </Link>
//         </div>
//       </header>

//       {/* PROFILE HERO */}

//       <main className="mx-auto max-w-5xl px-5 pb-24 pt-8 sm:px-8">
//         <section className="overflow-hidden rounded-[2rem] border border-[#30251F]/10 bg-white shadow-sm">
//           {/* BIG COVER IMAGE */}

//           <div className="relative h-72 overflow-hidden bg-[#C8D7E8] sm:h-96">
//             {latestPost?.image ? (
//               <img
//                 src={latestPost.image}
//                 alt={`${creatorName} latest work`}
//                 className="h-full w-full object-cover"
//               />
//             ) : (
//               <div className="flex h-full items-center justify-center text-sm text-[#30251F]/40">
//                 No recent work yet
//               </div>
//             )}

//             {/* Soft overlay */}

//             <div className="absolute inset-0 bg-black/10" />
//           </div>

//           {/* PROFILE INFORMATION */}

//           <div className="relative px-6 pb-9 text-center sm:px-10">
//             {/* PROFILE IMAGE */}

//             <div className="relative mx-auto -mt-16 h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-[#C8D7E8] shadow-md">
//               {creator.profileImage ? (
//                 <img
//                   src={creator.profileImage}
//                   alt={creatorName}
//                   className="h-full w-full object-cover"
//                 />
//               ) : (
//                 <div className="flex h-full w-full items-center justify-center text-3xl font-bold">
//                   {creatorName.charAt(0)}
//                 </div>
//               )}
//             </div>

//             {/* CATEGORY */}

//             <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#30251F]/45">
//               {creator.category || "Creator"}
//             </p>

//             {/* NAME */}

//             <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
//               {creatorName}
//             </h1>

//             {/* BIO */}

//             {creator.bio && (
//               <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#30251F]/60 sm:text-base">
//                 {creator.bio}
//               </p>
//             )}

//             {/* SOCIAL LINKS */}

//             <div className="mt-5 flex justify-center gap-5 text-sm font-semibold">
//               {creator.socialLinks?.instagram && (
//                 <a
//                   href={creator.socialLinks.instagram}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="transition hover:opacity-60"
//                 >
//                   Instagram
//                 </a>
//               )}

//               {creator.socialLinks?.youtube && (
//                 <a
//                   href={creator.socialLinks.youtube}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="transition hover:opacity-60"
//                 >
//                   YouTube
//                 </a>
//               )}
//             </div>

//             {/* MEMBERSHIP BUTTON */}

//             <Link
//               to={`/membership/${creator._id}`}
//               className="mt-7 inline-flex rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-7 py-3.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
//             >
//               Become a Member →
//             </Link>
//           </div>
//         </section>

//         {/* CREATOR STATS */}

//         <section className="mx-auto mt-8 max-w-2xl border-y border-[#30251F]/10 py-6">
//           <div className="grid grid-cols-2 text-center">
//             <div>
//               <p className="text-2xl font-bold">{posts.length}</p>

//               <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#30251F]/45">
//                 Posts
//               </p>
//             </div>

//             <div className="border-l border-[#30251F]/10">
//               <p className="text-2xl font-bold">0</p>

//               <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#30251F]/45">
//                 Members
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* POSTS */}

//         <section className="mx-auto mt-12 max-w-2xl">
//           <div className="mb-7">
//             <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
//               Creator content
//             </p>

//             <h2 className="mt-2 text-3xl font-bold tracking-tight">Posts</h2>
//           </div>

//           <div className="space-y-8">
//             {posts.length > 0 ? (
//               posts.map((post) => (
//                 <article
//                   key={post._id}
//                   className="overflow-hidden rounded-3xl border border-[#30251F]/10 bg-white shadow-sm"
//                 >
//                   {/* POST HEADER */}

//                   <div className="flex items-center gap-3 px-5 py-5 sm:px-6">
//                     <div className="h-10 w-10 overflow-hidden rounded-full bg-[#C8D7E8]">
//                       {creator.profileImage ? (
//                         <img
//                           src={creator.profileImage}
//                           alt={creatorName}
//                           className="h-full w-full object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-full w-full items-center justify-center text-sm font-bold">
//                           {creatorName.charAt(0)}
//                         </div>
//                       )}
//                     </div>

//                     <div>
//                       <p className="text-sm font-bold">{creatorName}</p>

//                       <p className="text-xs text-[#30251F]/45">
//                         {creator.category || "Creator"}
//                       </p>
//                     </div>
//                   </div>

//                   {/* POST TEXT */}

//                   <div className="px-5 pb-5 sm:px-6">
//                     <h3 className="text-xl font-bold">{post.title}</h3>

//                     {post.content && (
//                       <p className="mt-2 text-sm leading-6 text-[#30251F]/60">
//                         {post.content}
//                       </p>
//                     )}
//                   </div>

//                   {/* POST IMAGE */}

//                   {post.image && (
//                     <div className="overflow-hidden bg-[#C8D7E8]">
//                       <img
//                         src={post.image}
//                         alt={post.title}
//                         className="max-h-[700px] w-full object-cover"
//                       />
//                     </div>
//                   )}

//                   {/* LIKE */}

//                   <div className="px-5 py-5 sm:px-6">
//                     <button
//                       type="button"
//                       className="flex items-center gap-2 text-sm font-semibold text-[#30251F]/70"
//                     >
//                       <span className="text-2xl">♡</span>

//                       <span>0 likes</span>
//                     </button>
//                   </div>
//                 </article>
//               ))
//             ) : (
//               <div className="rounded-3xl border border-dashed border-[#30251F]/15 bg-white/50 px-6 py-16 text-center">
//                 <p className="font-semibold">No posts yet.</p>

//                 <p className="mt-2 text-sm text-[#30251F]/50">
//                   This creator hasn't shared anything yet.
//                 </p>
//               </div>
//             )}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default PublicCreatorProfile;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";

import { Avatar, PostCard, SupporterHeader } from "../components/SupporterUI";

export default function PublicCreatorProfile() {
  const { id } = useParams();

  const [creator, setCreator] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("posts");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const [creatorResult, postResult] = await Promise.allSettled([
          api.get(`/creators/${id}`),
          api.get("/post"),
        ]);

        if (!active) return;

        if (creatorResult.status === "fulfilled") {
          setCreator(creatorResult.value.data.creator);
        } else {
          setError("Creator profile could not be loaded.");
        }

        if (postResult.status === "fulfilled") {
          const allPosts = postResult.value.data.posts || [];

          const creatorPosts = allPosts
            .filter((post) => {
              const creatorId =
                typeof post.creator === "string"
                  ? post.creator
                  : post.creator?._id;

              return creatorId === id && post.access !== "members";
            })
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

          setPosts(creatorPosts);
        } else {
          setError((previous) => previous || "Sign in to view posts.");
        }
      } catch {
        if (active) setError("Unable to load profile.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="p-12 text-center">Loading creator profile...</div>;
  }

  if (!creator) {
    return (
      <div className="p-12 text-center">
        {error || "Creator not found."}
        <Link to="/creators" className="ml-3 underline">
          Explore creators
        </Link>
      </div>
    );
  }

  const name = creator.user?.username || "Creator";

  const cover = creator.coverImage || posts.find((post) => post.image)?.image;

  return (
    <div className="min-h-screen bg-[#faf7f3] text-[#30251f]">
      <SupporterHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <Link
          to="/creators"
          className="mb-5 inline-block text-sm
          font-semibold text-[#9d7467]"
        >
          ← Explore Creators
        </Link>

        {/* PROFILE HEADER */}
        <section
          className="overflow-hidden rounded-[32px]
          border border-[#eee3dc] bg-white shadow-sm"
        >
          <div
            className="h-48 bg-gradient-to-r
            from-[#f0b4a9] via-[#eecfc2]
            to-[#f7d6a4] sm:h-64"
          >
            {cover && (
              <img
                src={cover}
                alt={`${name} cover`}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="px-6 pb-8 sm:px-10">
            <div
              className="relative -mt-12
              flex flex-wrap items-end gap-5"
            >
              <div
                className="rounded-full
                border-4 border-white shadow-md"
              >
                <Avatar
                  src={creator.profileImage}
                  name={name}
                  size="h-24 w-24 sm:h-28 sm:w-28"
                />
              </div>

              <div className="min-w-0 flex-1 pb-1">
                <p
                  className="text-xs font-bold
                  uppercase tracking-[.2em]
                  text-[#c17c6c]"
                >
                  {creator.category || "Creator"}
                </p>

                <h1
                  className="mt-1 text-3xl
                  font-black sm:text-4xl"
                >
                  {name}
                </h1>
              </div>

              <Link
                to={`/membership/${creator._id}`}
                className="rounded-full
                bg-gradient-to-r from-[#ef9bb8]
                to-[#ffb03e] px-6 py-3
                text-sm font-black text-[#30251f]
                shadow-sm hover:shadow-md"
              >
                ♡ Become a Member →
              </Link>
            </div>

            <p
              className="mt-6 max-w-2xl
              text-sm leading-7 text-[#75655d]"
            >
              {creator.bio || "Welcome to my creative space."}
            </p>

            <div
              className="mt-4 flex flex-wrap
              gap-4 text-sm font-semibold
              text-[#c26f63]"
            >
              {creator.socialLinks?.instagram && (
                <a
                  href={creator.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram ↗
                </a>
              )}

              {creator.socialLinks?.youtube && (
                <a
                  href={creator.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube ↗
                </a>
              )}
            </div>

            {/* PROFILE STATISTICS */}
            <div
              className="mt-7 flex gap-8
              border-t border-[#f0e7e0] pt-6"
            >
              <div>
                <p className="text-2xl font-black">{posts.length}</p>

                <p className="text-xs text-[#a08c80]">Public Posts</p>
              </div>

              <div>
                <p className="text-2xl font-black">✦</p>

                <p className="text-xs text-[#a08c80]">Creator Community</p>
              </div>
            </div>
          </div>
        </section>

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl
            bg-[#fff0e8] p-4 text-sm"
          >
            {error}
          </p>
        )}

        {/* PROFILE CONTENT */}
        <div
          className="mt-9 grid gap-8
          lg:grid-cols-[minmax(0,1fr)_280px]"
        >
          <section className="min-w-0">
            {/* TABS */}
            <div
              className="mb-6 flex gap-6
              border-b border-[#e9ded5]"
            >
              {["posts", "about"].map((item) => (
                <button
                  key={item}
                  onClick={() => setTab(item)}
                  className={`pb-3 text-sm
                    font-bold capitalize
                    ${
                      tab === item
                        ? "border-b-2 border-[#d86e64] text-[#30251f]"
                        : "text-[#9b887c]"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {tab === "posts" ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {posts.length ? (
                  posts.map((post) => <PostCard key={post._id} post={post} />)
                ) : (
                  <p className="text-sm text-[#9b887c]">No public posts yet.</p>
                )}
              </div>
            ) : (
              <div className="rounded-3xl bg-white p-7">
                <h2 className="text-xl font-black">About {name}</h2>

                <p
                  className="mt-4 leading-7
                  text-[#76675e]"
                >
                  {creator.bio || "This creator has not added a bio yet."}
                </p>

                <p
                  className="mt-5 text-sm
                  text-[#a08c80]"
                >
                  Category: {creator.category || "Creator"}
                </p>
              </div>
            )}
          </section>

          {/* MEMBERSHIP SIDEBAR */}
          <aside>
            <div
              className="sticky top-24 rounded-3xl
              bg-[#30251f] p-7 text-white"
            >
              <p
                className="text-xs font-bold
                uppercase tracking-widest
                text-[#f4b5a4]"
              >
                Join the Journey
              </p>

              <h3 className="mt-3 text-2xl font-black">Support {name}</h3>

              <p
                className="mt-3 text-sm
                leading-6 text-[#e3d6cd]"
              >
                Explore membership options and get closer to the work you love.
              </p>

              <Link
                to={`/membership/${creator._id}`}
                className="mt-6 block rounded-full
                bg-[#f5b19c] px-4 py-3
                text-center text-sm font-black
                text-[#30251f]"
              >
                View Membership →
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
