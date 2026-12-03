import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import api from "../api/axios";

const CreatorDashboard = () => {
  const [creator, setCreator] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.log("User is not logged in");
          return;
        }

        // Get logged-in user's ID from JWT
        const decodedToken = jwtDecode(token);
        const userId = decodedToken.userId;

        // Get creators and posts
        const [creatorResponse, postResponse] = await Promise.all([
          api.get("/creators"),
          api.get("/post"),
        ]);

        const allCreators = creatorResponse.data.creators;
        const allPosts = postResponse.data.posts;

        // Find the logged-in user's creator profile
        const currentCreator = allCreators.find(
          (creator) => creator.user?._id === userId,
        );

        if (!currentCreator) {
          console.log("Creator profile not found");
          return;
        }

        setCreator(currentCreator);

        // Get only this creator's posts
        const creatorPosts = allPosts
          .filter((post) => post.creator?._id === currentCreator._id)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setPosts(creatorPosts);
      } catch (error) {
        console.log("Failed to load dashboard:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleDelete = async (postId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/post/${postId}`);

      setPosts((prevPosts) => prevPosts.filter((post) => post._id !== postId));
    } catch (error) {
      console.log("Post deletion failed:", error.response?.data);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] text-[#30251F]">
        <p className="text-sm font-medium">Loading dashboard...</p>
      </div>
    );
  }

  if (!creator) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F3EE] px-6 text-center text-[#30251F]">
        <h1 className="text-2xl font-bold">Creator profile not found</h1>

        <p className="mt-2 text-sm text-[#30251F]/50">
          Create your creator profile first.
        </p>

        <Link
          to="/creator-profile"
          className="mt-6 rounded-full bg-[#30251F] px-6 py-3 text-sm font-semibold text-white"
        >
          Create Profile →
        </Link>
      </div>
    );
  }

  const creatorName = creator.user?.name || "Creator";

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
      {/* HEADER */}

      <header className="border-b border-[#30251F]/10 bg-[#F7F3EE]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
          <Link to="/" className="text-xl font-bold tracking-tight">
            CreatorHub
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to={`/creator/${creator._id}`}
              className="hidden rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white sm:block"
            >
              View Profile
            </Link>

            <Link
              to="/"
              className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
            >
              ← Home
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:px-8">
        {/* WELCOME */}

        <section className="rounded-[2rem] bg-[#30251F] px-7 py-10 text-white sm:px-10 sm:py-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                Creator Dashboard
              </p>

              <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                Welcome back, {creatorName}.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Manage your creative space, share new work, and grow your
                community.
              </p>
            </div>

            <Link
              to="/create-post"
              className="inline-flex w-fit rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-6 py-3.5 text-sm font-bold text-[#30251F] transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              + Create Post
            </Link>
          </div>
        </section>

        {/* STATS */}

        <section className="mt-8 grid gap-5 sm:grid-cols-2">
          {/* POSTS */}

          <div className="rounded-3xl border border-[#30251F]/10 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#30251F]/40">
              Your Content
            </p>

            <p className="mt-4 text-4xl font-bold">{posts.length}</p>

            <p className="mt-1 text-sm text-[#30251F]/50">Total posts</p>
          </div>

          {/* MEMBERS */}

          <div className="rounded-3xl border border-[#30251F]/10 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#30251F]/40">
              Your Community
            </p>

            <p className="mt-4 text-4xl font-bold">0</p>

            <p className="mt-1 text-sm text-[#30251F]/50">Members</p>
          </div>
        </section>

        {/* QUICK ACTIONS */}

        <section className="mt-10">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
              Manage
            </p>

            <h2 className="mt-2 text-2xl font-bold">Your space</h2>
          </div>

          {/* 4 CARDS */}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* CREATE POST */}

            <Link
              to="/create-post"
              className="group rounded-3xl border border-[#30251F]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-lg font-bold">Create Post →</p>

              <p className="mt-2 text-sm leading-6 text-[#30251F]/50">
                Share something new with your community.
              </p>
            </Link>

            {/* CREATE MEMBERSHIP */}

            <Link
              to="/create-membership"
              className="group rounded-3xl border border-[#30251F]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-lg font-bold">Create Membership →</p>

              <p className="mt-2 text-sm leading-6 text-[#30251F]/50">
                Create a membership plan for your community.
              </p>
            </Link>

            {/* EDIT PROFILE */}

            <Link
              to="/creator-profile"
              className="group rounded-3xl border border-[#30251F]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-lg font-bold">Edit Profile →</p>

              <p className="mt-2 text-sm leading-6 text-[#30251F]/50">
                Update your bio, image and social links.
              </p>
            </Link>

            {/* PUBLIC PROFILE */}

            <Link
              to={`/creator/${creator._id}`}
              className="group rounded-3xl border border-[#30251F]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-lg font-bold">Public Profile →</p>

              <p className="mt-2 text-sm leading-6 text-[#30251F]/50">
                See how visitors see your creator page.
              </p>
            </Link>
          </div>
        </section>

        {/* RECENT POSTS */}

        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
                Your Content
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Recent Posts
              </h2>
            </div>

            <Link
              to="/my-posts"
              className="text-sm font-semibold text-[#30251F]/60 transition hover:text-[#30251F]"
            >
              View all →
            </Link>
          </div>

          {/* POSTS */}

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {posts.length > 0 ? (
              posts.slice(0, 3).map((post) => (
                <article
                  key={post._id}
                  className="overflow-hidden rounded-3xl border border-[#30251F]/10 bg-white"
                >
                  {/* IMAGE */}

                  {post.image && (
                    <div className="aspect-[4/3] overflow-hidden bg-[#C8D7E8]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                  )}

                  {/* CONTENT */}

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#30251F]/40">
                        {post.access === "members" ? "Members only" : "Public"}
                      </p>

                      <p className="text-xs text-[#30251F]/35">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <h3 className="mt-3 text-lg font-bold">{post.title}</h3>

                    {post.content && (
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#30251F]/55">
                        {post.content}
                      </p>
                    )}

                    <div className="mt-5 flex gap-2">
                      <Link
                        to={`/post/${post._id}/edit`}
                        className="rounded-full border border-[#30251F]/15 px-4 py-2 text-xs font-semibold transition hover:bg-[#30251F] hover:text-white"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(post._id)}
                        className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-[#30251F]/15 bg-white/50 px-6 py-16 text-center md:col-span-3">
                <p className="text-lg font-semibold">No posts yet.</p>

                <p className="mt-2 text-sm text-[#30251F]/50">
                  Start sharing your work with your community.
                </p>

                <Link
                  to="/create-post"
                  className="mt-5 inline-flex rounded-full bg-[#30251F] px-6 py-3 text-sm font-semibold text-white"
                >
                  Create your first post →
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CreatorDashboard;
