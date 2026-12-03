import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import api from "../api/axios";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    access: "public",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Get existing post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`/post/${id}`);

        const post = response.data.post;

        setFormData({
          title: post.title,
          content: post.content,
          access: post.access,
          image: null,
        });

        setImagePreview(post.image || "");
      } catch (error) {
        console.log("Failed to load post:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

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

    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("content", formData.content);
      data.append("access", formData.access);

      if (formData.image) {
        data.append("image", formData.image);
      }

      await api.put(`/post/${id}`, data);

      navigate("/creator-dashboard");
    } catch (error) {
      console.log("Post update failed:", error.response?.data);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE]">
        <p className="text-sm font-medium">Loading post...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
      {/* HEADER */}

      <header className="border-b border-[#30251F]/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-xl font-bold">
            CreatorHub
          </Link>

          <Link
            to="/creator-dashboard"
            className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      {/* FORM */}

      <main className="mx-auto max-w-3xl px-6 pb-24 pt-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#30251F]/40">
            Edit
          </p>

          <h1 className="mt-2 text-4xl font-bold">Update your post.</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-[#30251F]/10 bg-white p-6 shadow-sm sm:p-8"
        >
          {/* IMAGE */}

          <label className="text-sm font-bold">Cover image</label>

          {imagePreview && (
            <div className="mt-3 overflow-hidden rounded-3xl">
              <img
                src={imagePreview}
                alt="Post"
                className="h-72 w-full object-cover"
              />
            </div>
          )}

          <label className="mt-4 inline-flex cursor-pointer rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold">
            Change image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          {/* TITLE */}

          <div className="mt-7">
            <label htmlFor="title" className="text-sm font-bold">
              Title
            </label>

            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3.5 text-sm outline-none"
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
              rows={7}
              required
              className="mt-2 w-full resize-none rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3.5 text-sm outline-none"
            />
          </div>

          {/* ACCESS */}

          <div className="mt-6">
            <p className="text-sm font-bold">Who can see this?</p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="cursor-pointer rounded-2xl border border-[#30251F]/15 p-4">
                <input
                  type="radio"
                  name="access"
                  value="public"
                  checked={formData.access === "public"}
                  onChange={handleChange}
                />

                <span className="ml-3 text-sm font-semibold">Everyone</span>
              </label>

              <label className="cursor-pointer rounded-2xl border border-[#30251F]/15 p-4">
                <input
                  type="radio"
                  name="access"
                  value="members"
                  checked={formData.access === "members"}
                  onChange={handleChange}
                />

                <span className="ml-3 text-sm font-semibold">Members only</span>
              </label>
            </div>
          </div>

          {/* BUTTONS */}

          <div className="mt-8 flex justify-end gap-3">
            <Link
              to="/creator-dashboard"
              className="rounded-full border border-[#30251F]/15 px-6 py-3 text-sm font-semibold"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#30251F] px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditPost;
