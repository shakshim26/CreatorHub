import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";

import { Avatar, SupporterHeader, dateLabel } from "../components/SupporterUI";

export default function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadPost() {
      try {
        const response = await api.get(`/post/${id}`);

        if (active) {
          setPost(response.data.post);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.status === 401
              ? "Please log in to view this post."
              : "Could not load this post.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPost();

    return () => {
      active = false;
    };
  }, [id]);

  async function sharePost() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: post.title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
      }
    } catch {
      // Sharing was cancelled or unavailable.
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf7f3] p-12 text-center">
        Loading post...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#faf7f3] p-12 text-center">
        <p>{error || "Post not found."}</p>

        <Link to="/creators" className="mt-4 inline-block underline">
          Explore Creators
        </Link>
      </div>
    );
  }

  const creator = post.creator || {};
  const name = creator.user?.username || "Creator";

  return (
    <div className="min-h-screen bg-[#faf7f3] text-[#30251f]">
      <SupporterHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <Link to="/creators" className="text-sm font-bold text-[#bd7769]">
          ← Back to Explore
        </Link>

        <article
          className="mt-6 grid overflow-hidden
          rounded-[30px] border border-[#eee3dc]
          bg-white shadow-sm
          lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,.8fr)]"
        >
          {/* POST IMAGE */}
          <div
            className="flex min-h-64 items-center
            justify-center bg-[#f3eae3]"
          >
            {post.image ? (
              <img
                src={post.image}
                alt={post.title}
                className="max-h-[75vh] w-full object-contain"
              />
            ) : (
              <div className="p-12 text-[#a08c80]">Text Post</div>
            )}
          </div>

          {/* POST INFORMATION */}
          <div className="flex flex-col p-6 sm:p-9">
            <Link
              to={`/creator/${creator._id}`}
              className="flex items-center gap-3"
            >
              <Avatar src={creator.profileImage} name={name} />

              <div>
                <p className="font-black">{name}</p>

                <p className="text-xs text-[#a18d80]">
                  {creator.category || "Creator"}
                  {" · "}
                  {dateLabel(post.createdAt)}
                </p>
              </div>
            </Link>

            <div className="mt-8">
              <p
                className="text-xs font-bold
                uppercase tracking-widest
                text-[#c17c6c]"
              >
                Creator Story
              </p>

              <h1
                className="mt-3 text-3xl
                font-black leading-tight"
              >
                {post.title}
              </h1>

              <p
                className="mt-5 whitespace-pre-wrap
                text-sm leading-7 text-[#77675e]"
              >
                {post.content}
              </p>
            </div>

            {/* POST ACTIONS */}
            <div className="mt-auto pt-10">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={sharePost}
                  className="rounded-full border
                  border-[#e8dcd3] px-5 py-3
                  text-sm font-bold
                  hover:bg-[#f9f0e9]"
                >
                  ↗ {copied ? "Link Copied" : "Share Post"}
                </button>

                <Link
                  to={`/creator/${creator._id}`}
                  className="rounded-full
                  bg-[#30251f] px-5 py-3
                  text-sm font-bold text-white"
                >
                  View Creator →
                </Link>
              </div>

              <p
                className="mt-5 text-xs
                leading-5 text-[#aa968a]"
              >
                Likes and comments will be available when the backend engagement
                APIs are implemented.
              </p>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
