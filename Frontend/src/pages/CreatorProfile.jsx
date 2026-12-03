import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";

const CreatorProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    bio: "",
    profileImage: "",
    category: "",
    socialLinks: {
      instagram: "",
      youtube: "",
    },
  });

  const [imagePreview, setImagePreview] = useState("");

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

    if (!file.type.startsWith("image/")) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
    }));

    const imageUrl = URL.createObjectURL(file);

    setImagePreview(imageUrl);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
    }));

    const imageUrl = URL.createObjectURL(file);

    setImagePreview(imageUrl);
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("bio", formData.bio);
      data.append("category", formData.category);
      data.append("instagram", formData.socialLinks.instagram);
      data.append("youtube", formData.socialLinks.youtube);

      if (formData.profileImage) {
        data.append("image", formData.profileImage);
      }

      const response = await api.post("/creators/profile", data);

      console.log("Creator profile created:", response.data);

      navigate("/creator-dashboard");
    } catch (error) {
      console.log("Creator profile creation failed:", error.response?.data);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EE] px-4 py-4 text-[#30251F] sm:px-6 lg:px-8">
      <div className="mx-auto min-h-[calc(100vh-2rem)] max-w-[1500px] overflow-hidden rounded-3xl bg-white shadow-xl">
        {/* HEADER */}

        <header className="flex items-center justify-between border-b border-[#30251F]/10 px-6 py-5 sm:px-10 lg:px-12">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            CreatorHub
          </Link>

          <Link
            to="/"
            className="text-sm font-medium text-[#30251F]/60 transition hover:text-[#30251F]"
          >
            ← Back to home
          </Link>
        </header>

        {/* MAIN CONTENT */}

        <main className="px-6 py-12 sm:px-10 sm:py-16 lg:px-20 lg:py-20">
          {/* PAGE INTRO */}

          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#30251F]/50">
              BUILD YOUR SPACE
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Tell people what you create.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#30251F]/60">
              Set up your creator profile and give your community a place to
              discover you.
            </p>
          </div>

          {/* PROFILE CONTENT */}

          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT - PROFILE IMAGE */}

            <div className="h-130 rounded-3xl bg-[#C8D7E8] p-6 sm:p-8">
              <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#30251F]/60">
                PROFILE IMAGE
              </p>

              {/* IMAGE UPLOAD AREA */}

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                }}
                onDrop={handleDrop}
                className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#30251F]/20 bg-white/30 p-8 text-center"
              >
                {/* IMAGE / PLUS */}

                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile preview"
                    className="mb-6 h-32 w-32 rounded-full object-cover"
                  />
                ) : (
                  <label
                    htmlFor="profile-image"
                    className="mb-6 flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-[#30251F]/10 transition hover:bg-[#30251F]/20"
                  >
                    <span className="text-3xl text-[#30251F]/40">+</span>
                  </label>
                )}

                {/* TITLE */}

                <h2 className="text-xl font-bold">
                  {imagePreview
                    ? "Profile photo selected"
                    : "Add your profile photo"}
                </h2>

                {/* DESCRIPTION */}

                <p className="mt-3 max-w-xs text-sm leading-6 text-[#30251F]/60">
                  Drag & drop an image here or choose one from your device.
                </p>

                {/* UPLOAD BUTTON */}

                <label
                  htmlFor="profile-image"
                  className="mt-7 cursor-pointer rounded-full border border-[#30251F]/20 px-6 py-3 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
                >
                  {imagePreview ? "Change image" : "Upload image"}
                </label>

                {/* HIDDEN FILE INPUT */}

                <input
                  id="profile-image"
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />

                {/* FILE TYPES */}

                <p className="mt-4 text-xs text-[#30251F]/40">
                  PNG, JPG or WEBP
                </p>
              </div>
            </div>

            {/* RIGHT - FORM */}

            <div className="rounded-3xl border border-[#30251F]/10 bg-white p-7 sm:p-10">
              <div className="mb-8">
                <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#30251F]/50">
                  PROFILE INFORMATION
                </p>

                <h2 className="text-2xl font-bold sm:text-3xl">
                  Make it yours.
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* BIO */}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="bio" className="text-sm font-semibold">
                      Bio
                    </label>

                    <span className="text-xs text-[#30251F]/40">
                      {formData.bio.length}/500
                    </span>
                  </div>

                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    maxLength={500}
                    rows={6}
                    placeholder="Tell your community about yourself and what you create..."
                    className="w-full resize-none rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm leading-6 outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                  />
                </div>

                {/* CATEGORY */}

                <div>
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Category
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                  >
                    <option value="">Select your category</option>

                    <option value="Podcaster">Podcaster</option>

                    <option value="Video Creator">Video Creator</option>

                    <option value="Musician">Musician</option>

                    <option value="Artist">Artist</option>

                    <option value="Game Developer">Game Developer</option>
                  </select>
                </div>

                {/* SOCIAL LINKS */}

                <div>
                  <p className="mb-4 text-sm font-semibold">Social links</p>

                  <div className="space-y-4">
                    {/* INSTAGRAM */}

                    <div>
                      <label
                        htmlFor="instagram"
                        className="mb-2 block text-xs font-semibold text-[#30251F]/60"
                      >
                        Instagram
                      </label>

                      <input
                        id="instagram"
                        name="instagram"
                        type="url"
                        value={formData.socialLinks.instagram}
                        onChange={handleSocialChange}
                        placeholder="https://instagram.com/yourname"
                        className="w-full rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                      />
                    </div>

                    {/* YOUTUBE */}

                    <div>
                      <label
                        htmlFor="youtube"
                        className="mb-2 block text-xs font-semibold text-[#30251F]/60"
                      >
                        YouTube
                      </label>

                      <input
                        id="youtube"
                        name="youtube"
                        type="url"
                        value={formData.socialLinks.youtube}
                        onChange={handleSocialChange}
                        placeholder="https://youtube.com/@yourname"
                        className="w-full rounded-xl border border-[#30251F]/15 bg-[#F7F3EE] px-4 py-4 text-sm outline-none transition placeholder:text-[#30251F]/35 focus:border-[#30251F]/50 focus:bg-white focus:ring-2 focus:ring-[#30251F]/5"
                      />
                    </div>
                  </div>
                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-6 py-4 text-sm font-bold text-[#30251F] transition duration-300 hover:scale-[1.01] hover:shadow-lg"
                >
                  Save profile →
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreatorProfile;
