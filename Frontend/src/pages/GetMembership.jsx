// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";

// import api from "../api/axios";

// const GetMembership = () => {
//   const { creatorId } = useParams();

//   const [creator, setCreator] = useState(null);
//   const [membership, setMembership] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchMembershipData = async () => {
//       try {
//         const [creatorResponse, membershipResponse] = await Promise.all([
//           api.get(`/creators/${creatorId}`),
//           api.get(`/membership/${creatorId}`),
//         ]);

//         setCreator(creatorResponse.data.creator);
//         setMembership(membershipResponse.data.membership);
//       } catch (error) {
//         console.log("Failed to load membership:", error.response?.data);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMembershipData();
//   }, [creatorId]);

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] text-[#30251F]">
//         <p className="text-sm font-medium">Loading membership...</p>
//       </div>
//     );
//   }

//   if (!creator || !membership) {
//     return (
//       <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F3EE] px-6 text-center text-[#30251F]">
//         <h1 className="text-2xl font-bold">Membership unavailable</h1>

//         <p className="mt-2 max-w-md text-sm leading-6 text-[#30251F]/50">
//           This creator does not have a membership plan available yet.
//         </p>

//         <Link
//           to={`/creator/${creatorId}`}
//           className="mt-6 rounded-full bg-[#30251F] px-6 py-3 text-sm font-semibold text-white"
//         >
//           ← Back to Profile
//         </Link>
//       </div>
//     );
//   }

//   const creatorName = creator.user?.name || "Creator";

//   return (
//     <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
//       {/* HEADER */}

//       <header className="border-b border-[#30251F]/10 bg-[#F7F3EE]">
//         <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
//           <Link to="/" className="text-xl font-bold tracking-tight">
//             CreatorHub
//           </Link>

//           <Link
//             to={`/creator/${creatorId}`}
//             className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
//           >
//             ← Back to Profile
//           </Link>
//         </div>
//       </header>

//       {/* MAIN */}

//       <main className="mx-auto max-w-5xl px-6 pb-24 pt-12 sm:px-8">
//         {/* INTRO */}

//         <section className="text-center">
//           <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#30251F]/40">
//             Become a Member
//           </p>

//           <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
//             Support {creatorName}'s creative journey.
//           </h1>

//           <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#30251F]/55 sm:text-base">
//             Join this creator's community and get access to exclusive content
//             and member benefits.
//           </p>
//         </section>

//         {/* CREATOR */}

//         <section className="mt-10 flex flex-col items-center text-center">
//           <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-[#C8D7E8] shadow-sm">
//             {creator.profileImage ? (
//               <img
//                 src={creator.profileImage}
//                 alt={creatorName}
//                 className="h-full w-full object-cover"
//               />
//             ) : (
//               <div className="flex h-full w-full items-center justify-center text-2xl font-bold">
//                 {creatorName.charAt(0)}
//               </div>
//             )}
//           </div>

//           <h2 className="mt-4 text-xl font-bold">{creatorName}</h2>

//           <p className="mt-1 text-sm text-[#30251F]/50">
//             {creator.category || "Creator"}
//           </p>
//         </section>

//         {/* MEMBERSHIP CARD */}

//         <section className="mx-auto mt-10 max-w-xl">
//           <div className="overflow-hidden rounded-[2rem] border border-[#30251F]/10 bg-white shadow-sm">
//             {/* CARD HEADER */}

//             <div className="bg-[#30251F] px-7 py-8 text-white sm:px-9">
//               <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
//                 Creator Membership
//               </p>

//               <h2 className="mt-3 text-2xl font-bold">{membership.name}</h2>

//               <div className="mt-5 flex items-end gap-2">
//                 <span className="text-4xl font-bold">₹{membership.price}</span>

//                 <span className="pb-1 text-sm text-white/50">/ month</span>
//               </div>
//             </div>

//             {/* CARD BODY */}

//             <div className="px-7 py-8 sm:px-9">
//               {/* DESCRIPTION */}

//               {membership.description && (
//                 <p className="text-sm leading-7 text-[#30251F]/60">
//                   {membership.description}
//                 </p>
//               )}

//               {/* BENEFITS */}

//               {membership.benefits?.length > 0 && (
//                 <div className="mt-7">
//                   <p className="text-sm font-bold">What you'll get</p>

//                   <div className="mt-4 space-y-3">
//                     {membership.benefits.map((benefit, index) => (
//                       <div key={index} className="flex items-start gap-3">
//                         <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8D7E8] text-xs font-bold">
//                           ✓
//                         </span>

//                         <p className="text-sm leading-6 text-[#30251F]/65">
//                           {benefit}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* MEMBER BUTTON */}

//               <button
//                 type="button"
//                 className="mt-8 w-full rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-6 py-4 text-sm font-bold text-[#30251F] transition hover:-translate-y-0.5 hover:shadow-lg"
//               >
//                 Become a Member →
//               </button>

//               {/* NOTE */}

//               <p className="mt-4 text-center text-xs text-[#30251F]/35">
//                 Secure payment • Cancel anytime
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* BACK TO PROFILE */}

//         <div className="mt-8 text-center">
//           <Link
//             to={`/creator/${creatorId}`}
//             className="text-sm font-semibold text-[#30251F]/50 transition hover:text-[#30251F]"
//           >
//             ← Continue browsing {creatorName}'s profile
//           </Link>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default GetMembership;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import logo from "../assets/images/heroSection/logo.png";

const GetMembership = () => {
  const { creatorId } = useParams();

  const [creator, setCreator] = useState(null);
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchMembershipData = async () => {
      try {
        const [creatorResponse, membershipResponse] = await Promise.all([
          api.get(`/creators/${creatorId}`),
          api.get(`/membership/${creatorId}`),
        ]);

        setCreator(creatorResponse.data.creator);
        setMembership(membershipResponse.data.membership);
      } catch (error) {
        console.log("Failed to load membership:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchMembershipData();
  }, [creatorId]);

  // Load Razorpay Checkout SDK
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // Payment Handler
  const handlePayment = async () => {
    setPaying(true);
    setErrorMessage("");

    try {
      const loaded = await loadRazorpay();

      if (!loaded) {
        throw new Error("Unable to load payment gateway.");
      }

      const { data } = await api.post("/payment/create-order", {
        membershipId: membership._id,
        creatorId: creatorId,
      });

      const options = {
        key: data.keyId,
        amount: data.order.amount,
        currency: data.order.currency,
        order_id: data.order.id,

        name: "CreatorHub",
        description: "Basic Membership",

        theme: {
          color: "#30251F",
        },

        handler: async (response) => {
          try {
            const verification = await api.post("/payment/verify", {
              razorpay_order_id: response.razorpay_order_id,

              razorpay_payment_id: response.razorpay_payment_id,

              razorpay_signature: response.razorpay_signature,
            });

            if (verification.data.success) {
              setSuccess(true);
            } else {
              setErrorMessage("Membership activation could not be confirmed.");
            }
          } catch (error) {
            setErrorMessage(
              "Payment verification could not be confirmed. Please contact support before paying again.",
            );
          } finally {
            setPaying(false);
          }
        },

        modal: {
          ondismiss: () => {
            setPaying(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", () => {
        setErrorMessage("Payment failed. Please try again.");
        setPaying(false);
      });

      razorpay.open();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong.",
      );

      setPaying(false);
    }
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] text-[#30251F]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#30251F]/10 border-t-[#30251F]" />

          <p className="mt-4 text-sm font-medium">Loading membership...</p>
        </div>
      </div>
    );
  }

  // Membership Unavailable
  if (!creator || !membership) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F3EE] px-6 text-center text-[#30251F]">
        <img
          src={logo}
          alt="Creator-logo"
          className="mb-6 h-20 w-20 object-contain"
        />

        <h1 className="text-2xl font-bold">Membership unavailable</h1>

        <p className="mt-3 text-sm text-[#30251F]/60">
          This creator has not created a membership yet.
        </p>

        <Link
          to={`/creator/${creatorId}`}
          className="mt-6 rounded-full bg-[#30251F] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Profile
        </Link>
      </div>
    );
  }

  const creatorName = creator.user?.username || "Creator";

  const benefits = membership.benefits?.length
    ? membership.benefits
    : [
        "Access exclusive posts",
        "Members-only content",
        "Support your favourite creator",
      ];

  // Payment Success
  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EE] px-6">
        <div className="w-full max-w-md rounded-[2rem] bg-white p-10 text-center shadow-lg">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
            ✓
          </div>

          <h1 className="mt-6 text-3xl font-bold text-[#30251F]">
            You're a Member!
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#30251F]/60">
            Your payment has been verified and your Basic Membership is now
            active.
          </p>

          <Link
            to={`/creator/${creatorId}`}
            className="mt-7 block rounded-full bg-[#30251F] px-6 py-4 text-sm font-bold text-white"
          >
            Explore Exclusive Content
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#30251F]">
      {/* ORIGINAL LOGO HEADER */}

      <header className="border-b border-[#30251F]/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Creator-logo"
              className="h-15 w-15 object-contain"
            />
          </Link>

          <Link
            to={`/creator/${creatorId}`}
            className="rounded-full border border-[#30251F]/15 px-5 py-2.5 text-sm font-semibold transition hover:bg-[#30251F] hover:text-white"
          >
            ← Back to Profile
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* INTRO SECTION */}

        <section className="text-center">
          <span className="inline-block rounded-full bg-[#F4A3C0]/20 px-5 py-2 text-xs font-bold uppercase tracking-widest">
            Creator Membership
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Support creativity.
            <span className="mt-2 block text-[#D78675]">Become a Member.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#30251F]/60 sm:text-base">
            Join {creatorName}'s community and unlock exclusive content while
            supporting their creative journey.
          </p>
        </section>

        {/* MAIN MEMBERSHIP SECTION */}

        <section className="mx-auto mt-12 grid max-w-5xl items-center gap-10 md:grid-cols-2">
          {/* CREATOR INFORMATION */}

          <div className="rounded-[2rem] border border-[#30251F]/10 bg-white/60 p-8 text-center">
            <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-[#C8D7E8] shadow-md">
              {creator.profileImage ? (
                <img
                  src={creator.profileImage}
                  alt={creatorName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-4xl font-bold">
                  {creatorName.charAt(0)}
                </div>
              )}
            </div>

            <h2 className="mt-5 text-2xl font-bold">{creatorName}</h2>

            <p className="mt-2 text-sm text-[#30251F]/50">
              {creator.category || "Creator"}
            </p>

            <div className="my-6 border-t border-[#30251F]/10" />

            <h3 className="text-lg font-bold">Why become a member?</h3>

            <p className="mt-3 text-sm leading-7 text-[#30251F]/60">
              Your membership helps this creator continue creating amazing
              content. Become part of their community and enjoy exclusive
              updates.
            </p>

            <Link
              to={`/creator/${creatorId}`}
              className="mt-6 inline-block text-sm font-semibold underline"
            >
              View Creator Profile
            </Link>
          </div>

          {/* BASIC MEMBERSHIP CARD */}

          <div className="overflow-hidden rounded-[2rem] border border-[#30251F]/10 bg-white shadow-xl">
            <div className="bg-[#30251F] px-8 py-8 text-white">
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold">
                BASIC PLAN
              </span>

              <h2 className="mt-5 text-2xl font-bold">Basic Membership</h2>

              <div className="mt-5 flex items-end gap-2">
                <span className="text-5xl font-bold">₹{membership.price}</span>

                <span className="pb-2 text-sm text-white/50">/ 30 days</span>
              </div>

              <p className="mt-3 text-xs text-white/50">
                One-time payment. No automatic renewal.
              </p>
            </div>

            <div className="p-8">
              {membership.description && (
                <p className="text-sm leading-7 text-[#30251F]/65">
                  {membership.description}
                </p>
              )}

              <h3 className="mt-5 text-base font-bold">Membership Benefits</h3>

              <div className="mt-5 space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700">
                      ✓
                    </span>

                    <p className="text-sm leading-6 text-[#30251F]/70">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              {errorMessage && (
                <div className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {errorMessage}
                </div>
              )}

              {/* PAYMENT BUTTON */}

              <button
                type="button"
                onClick={handlePayment}
                disabled={paying}
                className="mt-8 w-full rounded-full bg-gradient-to-r from-[#F4A3C0] to-[#F5A623] px-6 py-4 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {paying
                  ? "Processing Payment..."
                  : `Become a Member — ₹${membership.price}`}
              </button>

              <p className="mt-4 text-center text-xs text-[#30251F]/45">
                Secure checkout powered by Razorpay
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {["UPI", "Cards", "Net Banking"].map((method) => (
                  <span
                    key={method}
                    className="rounded-lg border border-[#30251F]/10 px-3 py-2 text-xs font-semibold"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}

        <p className="mt-12 text-center text-xs text-[#30251F]/40">
          CreatorHub • Supporting creators and their communities
        </p>
      </main>
    </div>
  );
};

export default GetMembership;
