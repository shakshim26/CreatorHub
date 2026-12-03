import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";

const CreateMembership = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    benefits: [""],
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBenefitChange = (index, value) => {
    const updatedBenefits = [...formData.benefits];

    updatedBenefits[index] = value;

    setFormData((prev) => ({
      ...prev,
      benefits: updatedBenefits,
    }));
  };

  const addBenefit = () => {
    setFormData((prev) => ({
      ...prev,
      benefits: [...prev.benefits, ""],
    }));
  };

  const removeBenefit = (index) => {
    setFormData((prev) => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const cleanedBenefits = formData.benefits.filter(
        (benefit) => benefit.trim() !== "",
      );

      const data = {
        name: formData.name,
        price: Number(formData.price),
        description: formData.description,
        benefits: cleanedBenefits,
      };

      const response = await api.post("/membership", data);

      console.log("Membership created:", response.data);

      navigate("/creator-dashboard");
    } catch (error) {
      console.log("Membership creation failed:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
      {/* HEADER */}

      <header className="border-b border-[#30251F]/10 bg-[#F7F3EE]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5 sm:px-8">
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
            Membership
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Create your membership.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#30251F]/55 sm:text-base">
            Give your community a reason to join and support your creative work.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-[#30251F]/10 bg-white p-6 shadow-sm sm:p-8"
        >
          {/* PLAN NAME */}

          <div>
            <label htmlFor="name" className="text-sm font-bold">
              Plan name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Premium Member"
              required
              className="mt-2 w-full rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3.5 text-sm outline-none transition placeholder:text-[#30251F]/30 focus:border-[#30251F]/40"
            />
          </div>

          {/* PRICE */}

          <div className="mt-6">
            <label htmlFor="price" className="text-sm font-bold">
              Price per month
            </label>

            <div className="relative mt-2">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#30251F]/50">
                ₹
              </span>

              <input
                id="price"
                name="price"
                type="number"
                min="1"
                value={formData.price}
                onChange={handleChange}
                placeholder="299"
                required
                className="w-full rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 py-3.5 pl-9 pr-4 text-sm outline-none transition placeholder:text-[#30251F]/30 focus:border-[#30251F]/40"
              />
            </div>
          </div>

          {/* DESCRIPTION */}

          <div className="mt-6">
            <label htmlFor="description" className="text-sm font-bold">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell people what they get by becoming a member..."
              rows={5}
              required
              className="mt-2 w-full resize-none rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3.5 text-sm leading-6 outline-none transition placeholder:text-[#30251F]/30 focus:border-[#30251F]/40"
            />
          </div>

          {/* BENEFITS */}

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Membership benefits</p>

                <p className="mt-1 text-xs text-[#30251F]/45">
                  Add what members will receive.
                </p>
              </div>

              <button
                type="button"
                onClick={addBenefit}
                className="rounded-full border border-[#30251F]/15 px-4 py-2 text-xs font-semibold transition hover:bg-[#30251F] hover:text-white"
              >
                + Add benefit
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {formData.benefits.map((benefit, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={benefit}
                    onChange={(e) => handleBenefitChange(index, e.target.value)}
                    placeholder={`Benefit ${index + 1}`}
                    className="w-full rounded-2xl border border-[#30251F]/15 bg-[#F7F3EE]/40 px-4 py-3 text-sm outline-none transition placeholder:text-[#30251F]/30 focus:border-[#30251F]/40"
                  />

                  {formData.benefits.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBenefit(index)}
                      className="rounded-2xl border border-red-200 px-4 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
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
              {loading ? "Creating..." : "Create Membership →"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateMembership;
