import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import PrivateRoute from "@/components/_shared/PrivateRoute";
import Spinner from "@/components/ui/Spinner";
import { authStore } from "@/mobx_stores/RootStore";
import { WALLET_ENABLED } from "@/lib/features";

// Route-level code splitting: marketing visitors no longer download the
// dashboard, and dashboard users no longer download every landing page.
const Home = lazy(() => import("../pages/landing/Home"));
const AboutUs = lazy(() => import("../pages/landing/AboutUs"));
const Business = lazy(() => import("../pages/landing/Business"));
const Finance = lazy(() => import("../pages/landing/Finance"));
// Savings & investment is hidden for now; the page stays in pages/landing for later.
const ContactUs = lazy(() => import("../components/landingSections/ContactUs"));
const Blog = lazy(() => import("../pages/landing/Blog"));
const TermsandCondition = lazy(() => import("../components/landingSections/TermsandCondition"));
const PrivacyPolicy = lazy(() => import("../components/landingSections/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("../components/landingSections/CookiePolicy"));
const BlogMain = lazy(() => import("../pages/landing/BlogMain"));
const FAQ = lazy(() => import("@/pages/landing/FAQ"));
const Dashboard = lazy(() => import("@/components/_shared/Dashboard"));
const Overview = lazy(() => import("@/pages/dashboard/Overview"));
const Settings = lazy(() => import("@/pages/dashboard/Settings"));
const Loans = lazy(() => import("@/pages/dashboard/Loans"));
const RepaymentCallback = lazy(() => import("@/pages/dashboard/RepaymentCallback"));
const Onboarding = lazy(() => import("@/pages/dashboard/Onboarding"));
const Wallet = lazy(() => import("@/pages/dashboard/Wallet"));
const Invest = lazy(() => import("@/pages/dashboard/Invest"));
const Guarantors = lazy(() => import("@/pages/dashboard/Guarantors"));
const GuarantorDetails = lazy(() => import("@/components/dashboard/guarantor/GuarantorDetails"));
const AddGuarantorForm = lazy(() => import("@/components/dashboard/guarantor/AddGuarantorForm"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const VerifyEmailSuccessful = lazy(() => import("@/pages/auth/VerifyEmailSuccessful"));
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const SignupPage = lazy(() => import("@/pages/auth/SignupPage"));
const ForgotPasswordPage = lazy(() => import("@/pages/auth/ForgotPasswordPage"));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner />
      <span className="sr-only">Loading page</span>
    </div>
  );
}

export default function MainRoutes() {
  // Initialise scroll animations once, and skip them for visitors who ask
  // their OS for reduced motion.
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 600,
      easing: "ease-out-cubic",
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/verify-email" element={<VerifyEmailSuccessful />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signup/:step" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        {/* Placeholder pages ("This is Products page") replaced by their real destinations. */}
        <Route path="/products" element={<Navigate to="/finance" replace />} />
        <Route path="/business" element={<Business />} />
        <Route path="/support" element={<Navigate to="/contact-us" replace />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/Saving-Investment" element={<Navigate to="/finance" replace />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/blog" element={<Blog />} />

        <Route path="/faq" element={<FAQ />} />
        <Route path="/T&C" element={<TermsandCondition />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/news" element={<BlogMain />} />

        {/* Protected dashboard routes */}
        <Route element={<PrivateRoute activeUser={authStore.isActiveUser} />}>
          <Route path="dashboard/" element={<Dashboard />}>
            <Route index element={<Overview />} />

            <Route path="onboarding" element={<Onboarding />} />
            <Route path="loans" element={<Loans />} />
            <Route path="loans/repay/callback" element={<RepaymentCallback />} />
            <Route path="guarantors" element={<Guarantors />} />
            <Route path="guarantors/:id" element={<GuarantorDetails />} />
            <Route path="guarantors/add" element={<AddGuarantorForm />} />
            {WALLET_ENABLED && <Route path="invest" element={<Invest />} />}
            {WALLET_ENABLED && <Route path="wallet" element={<Wallet />} />}

            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
