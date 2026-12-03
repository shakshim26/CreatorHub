import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";

const CreatePost = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    access: "public",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdPost, setCreatedPost] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      image: file,
    }));

    const imageUrl = URL.createObjectURL(file);
    setImagePreview(imageUrl);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("content", formData.content);
      data.append("access", formData.access);

      if (formData.image) {
        data.append("image", formData.image);
      }

      const response = await api.post("/post", data);

      console.log("Post created:", response.data);

      setCreatedPost(response.data.post);
      setSuccess(true);

      setFormData({
        title: "",
        content: "",
        access: "public",
        image: null,
      });

      setImagePreview("");
      navigate("/creator-dashboard");
    } catch (error) {
      console.log("Post creation failed:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  if (success && createdPost) {
    return (
      <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
        {/* HEADER */}

        <header className="border-b border-[#30251F]/10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
            <Link to="/" className="text-xl font-bold tracking-tight">
              CreatorHub
            </Link>

            <Link
              to="/creator-dashboard"
              className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
            >
              ← Dashboard
            </Link>
          </div>
        </header>

        {/* SUCCESS */}

        <main className="flex min-h-[80vh] items-center justify-center px-6">
          <div className="w-full max-w-lg rounded-[2rem] border border-[#30251F]/10 bg-white p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C8D7E8] text-2xl">
              ✓
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
              Published
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Your post is live.
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#30251F]/55">
              Your post has been published successfully and is now part of your
              creator profile.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => navigate(`/creator/${createdPost.creator}`)}
                className="rounded-full bg-[#30251F] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
              >
                View My Profile →
              </button>

              <button
                type="button"
                onClick={() => {
                  setSuccess(false);
                  setCreatedPost(null);
                }}
                className="rounded-full border border-[#30251F]/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
              >
                Create Another
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
      {/* HEADER */}

      <header className="border-b border-[#30251F]/10 bg-[#F7F3EE]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
          <Link to="/" className="text-xl font-bold tracking-tight">
            CreatorHub
          </Link>

          <Link
            to="/creator-dashboard"
            className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-3xl px-6 pb-24 pt-10 sm:px-8">
        {/* TITLE */}

        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
            Create
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Share something new.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#30251F]/55 sm:text-base">
            Create a post and share your latest work with your community.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-[#30251F]/10 bg-white p-6 shadow-sm sm:p-8"
        >
          {/* IMAGE */}

          <div>
            <label className="text-sm font-bold">Cover image</label>

            <div className="mt-3">
              {imagePreview ? (
                <div className="relative overflow-hidden rounded-3xl bg-[#C8D7E8]">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-72 w-full object-cover"
                  />

                  <label className="absolute bottom-4 right-4 cursor-pointer rounded-full bg-white px-4 py-2.5 text-xs font-bold shadow-md">
                    Change image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#30251F]/15 bg-[#F7F3EE]/50 transition hover:border-[#30251F]/30">
                  <span className="text-3xl">+</span>

                  <span className="mt-3 text-sm font-bold">
                    Upload an image
                  </span>

                  <span className="mt-1 text-xs text-[#30251F]/45">
                    JPG, PNG or WEBP
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* TITLE */}

          <div className="mt-7">
            <label htmlFor="title" className="text-sm font-bold">
              Title
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Give your post a title"
              required
              className="mt-2 w-full rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3.5 text-sm outline-none transition placeholder:text-[#30251F]/30 focus:border-[#30251F]/40"
            />
          </div>

          {/* CONTENT */}

          <div className="mt-6">
            <label htmlFor="content" className="text-sm font-bold">
              Content
            </label>

            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Tell your community about this post..."
              required
              rows={7}
              className="mt-2 w-full resize-none rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3.5 text-sm leading-6 outline-none transition placeholder:text-[#30251F]/30 focus:border-[#30251F]/40"
            />
          </div>

          {/* ACCESS */}

          <div className="mt-6">
            <p className="text-sm font-bold">Who can see this?</p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {/* PUBLIC */}

              <label
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  formData.access === "public"
                    ? "border-[#30251F] bg-[#F7F3EE]"
                    : "border-[#30251F]/10 bg-white hover:border-[#30251F]/25"
                }`}
              >
                <input
                  type="radio"
                  name="access"
                  value="public"
                  checked={formData.access === "public"}
                  onChange={handleChange}
                  className="sr-only"
                />

                <p className="text-sm font-bold">Everyone</p>

                <p className="mt-1 text-xs leading-5 text-[#30251F]/50">
                  Anyone can view this post.
                </p>
              </label>

              {/* MEMBERS */}

              <label
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  formData.access === "members"
                    ? "border-[#30251F] bg-[#F7F3EE]"
                    : "border-[#30251F]/10 bg-white hover:border-[#30251F]/25"
                }`}
              >
                <input
                  type="radio"
                  name="access"
                  value="members"
                  checked={formData.access === "members"}
                  onChange={handleChange}
                  className="sr-only"
                />

                <p className="text-sm font-bold">Members only</p>

                <p className="mt-1 text-xs leading-5 text-[#30251F]/50">
                  Only your members can view this post.
                </p>
              </label>
            </div>
          </div>

          {/* SUBMIT */}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              to="/creator-dashboard"
              className="rounded-full border border-[#30251F]/15 px-6 py-3.5 text-center text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-7 py-3.5 text-sm font-bold text-[#30251F] transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Publishing..." : "Publish Post →"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreatePost;
