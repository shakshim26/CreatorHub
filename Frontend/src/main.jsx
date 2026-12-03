import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AOS from "aos";
import "aos/dist/aos.css";
import App from "./App.jsx";

AOS.init();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Public Creator Profile → ⭐ aesthetic
// Creator Dashboard → ⭐ aesthetic
// Membership → ⭐ aesthetic
// Members-only experience → ⭐ aesthetic
// Razorpay/payment UI → ⭐ aesthetic
// Baaki CRUD/forms → simple & clean, jaldi finish.
