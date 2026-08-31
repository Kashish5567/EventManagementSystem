import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ImpactStats } from "./components/ImpactStats";
import { NccNssSplitSection } from "./components/NccNssSplitSection";
import { UpcomingEvents } from "./components/UpcomingEvents";
import { HowItWorks } from "./components/HowItWorks";
import { FeaturesGrid } from "./components/FeaturesGrid";
import { CertificateShowcase } from "./components/CertificateShowcase";
import { CertificateVerification } from "./components/CertificateVerification";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { EventModal } from "./components/EventModal";
import { QrScannerModal } from "./components/QrScannerModal";
import { LoginView } from "./components/auth/LoginView";
import { LoginOtpView } from "./components/auth/LoginOtpView";
import { RegisterView } from "./components/auth/RegisterView";
import { VerifyEmailView } from "./components/auth/VerifyEmailView";
import { ForgotPasswordView } from "./components/auth/ForgotPasswordView";
import { ResetPasswordView } from "./components/auth/ResetPasswordView";
import { PublicVerifyView } from "./components/public/PublicVerifyView";
import { StudentPortalLayout } from "./components/student/StudentPortalLayout";
import { OfficerPortalLayout } from "./components/officer/OfficerPortalLayout";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
function MainRouter() {
  const {
    currentRole,
    currentView,
    setCurrentView,
    isAuthenticated,
    events,
    toasts,
    removeToast
  } = useApp();
  const studentViews = [
    "dashboard",
    "events",
    "event-detail",
    "registrations",
    "registration-detail",
    "attendance",
    "hours",
    "certificates",
    "profile",
    "notifications",
    "settings",
    "student-home"
  ];
  const officerViews = [
    "ncc-dashboard",
    "nss-dashboard",
    "ncc-events",
    "ncc-events-create",
    "ncc-events-edit",
    "ncc-events-detail",
    "nss-events",
    "nss-events-create",
    "nss-events-edit",
    "nss-events-detail",
    "ncc-registrations",
    "nss-registrations",
    "ncc-attendance",
    "nss-attendance",
    "ncc-certificates",
    "nss-certificates",
    "ncc-reports",
    "nss-reports",
    "officer-profile",
    "officer-notifications",
    "access-denied"
  ];
  React.useEffect(() => {
    if (!isAuthenticated) {
      if (studentViews.includes(currentView) || officerViews.includes(currentView)) {
        setCurrentView("login");
      }
    }
  }, [currentView, isAuthenticated, setCurrentView]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [qrScannerOpen, setQrScannerOpen] = useState(false);
  const [verificationIdToTest, setVerificationIdToTest] = useState("CS-2026-NSS-0841");
  const handleNavigateToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  const handleSelectCategoryFromSection = (org) => {
    setSelectedCategory(org);
    handleNavigateToSection("events");
  };
  const handleOpenEventDetails = (event) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };
  const handleRegisterEvent = (event) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };
  const handleConfirmRegistration = () => {
    setIsEventModalOpen(false);
  };
  const handleTestVerifyCert = (certId) => {
    setVerificationIdToTest(certId);
    handleNavigateToSection("verify");
  };
  const handleOpenAuth = (mode) => {
    if (mode === "login") {
      setCurrentView("login");
    } else {
      setCurrentView("register");
    }
  };
  const handleScanQrSuccess = (scannedCertId) => {
    setVerificationIdToTest(scannedCertId);
    handleNavigateToSection("verify");
  };
  if (currentView === "landing") {
    return <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#111827] selection:bg-[#1E3A5F] selection:text-white font-sans">
        
        <Navbar
      onOpenAuth={handleOpenAuth}
      onNavigateToSection={handleNavigateToSection}
    />

        <main className="flex-1">
          <HeroSection
      onExploreEvents={() => handleNavigateToSection("events")}
      onGetStarted={() => setCurrentView("register")}
      onQuickVerify={() => handleTestVerifyCert("CS-2026-NSS-0841")}
    />

          <ImpactStats />

          <NccNssSplitSection
      onSelectCategory={handleSelectCategoryFromSection}
    />

          <UpcomingEvents
      events={events}
      selectedCategory={selectedCategory}
      onSelectCategory={setSelectedCategory}
      onOpenEventDetails={handleOpenEventDetails}
      onRegisterEvent={handleRegisterEvent}
    />

          <HowItWorks />

          <FeaturesGrid />

          <CertificateShowcase
      onTestVerify={handleTestVerifyCert}
      onExploreFeatures={() => handleNavigateToSection("features")}
    />

          <CertificateVerification
      key={verificationIdToTest}
      initialId={verificationIdToTest}
      onOpenQrScanner={() => setQrScannerOpen(true)}
    />

          <FinalCta
      onExploreEvents={() => handleNavigateToSection("events")}
      onCreateAccount={() => setCurrentView("register")}
    />
        </main>

        <Footer
      onNavigateToSection={handleNavigateToSection}
      onFilterOrg={handleSelectCategoryFromSection}
      onOpenAuth={handleOpenAuth}
    />

        {
      /* Event Detail Modal */
    }
        <EventModal
      event={selectedEvent}
      isOpen={isEventModalOpen}
      onClose={() => setIsEventModalOpen(false)}
      onConfirmRegistration={handleConfirmRegistration}
    />

        <QrScannerModal
      isOpen={qrScannerOpen}
      onClose={() => setQrScannerOpen(false)}
      onScanSuccess={handleScanQrSuccess}
    />

        {
      /* Global Floating Toasts */
    }
        {renderToasts(toasts, removeToast)}
      </div>;
  }
  if (currentView === "login") {
    return <>
        <LoginView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentView === "login-otp") {
    return <>
        <LoginOtpView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentView === "register") {
    return <>
        <RegisterView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentView === "verify-email") {
    return <>
        <VerifyEmailView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentView === "forgot-password") {
    return <>
        <ForgotPasswordView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentView === "reset-password") {
    return <>
        <ResetPasswordView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentView === "verify-public") {
    return <>
        <PublicVerifyView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentRole === "NCC_OFFICER" || currentRole === "NSS_OFFICER" || officerViews.includes(currentView)) {
    if (isAuthenticated) {
      return <>
          <OfficerPortalLayout />
          {renderToasts(toasts, removeToast)}
        </>;
    }
    return <>
        <LoginView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  if (currentRole === "STUDENT" || studentViews.includes(currentView) || isAuthenticated) {
    if (isAuthenticated) {
      return <>
          <StudentPortalLayout />
          {renderToasts(toasts, removeToast)}
        </>;
    }
    return <>
        <LoginView />
        {renderToasts(toasts, removeToast)}
      </>;
  }
  return <>
      <LoginView />
      {renderToasts(toasts, removeToast)}
    </>;
}
function renderToasts(toasts, removeToast) {
  if (!toasts || toasts.length === 0) return null;
  return <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => <div
    key={toast.id}
    className="pointer-events-auto bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700 flex items-start gap-3 animate-in slide-in-from-bottom-5 duration-300"
  >
          <div
    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${toast.type === "success" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : toast.type === "error" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "bg-blue-500/20 text-blue-400 border border-blue-500/30"}`}
  >
            {toast.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : toast.type === "error" ? <AlertTriangle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
          </div>

          <div className="space-y-0.5 flex-1 min-w-0">
            <h5 className="text-xs font-bold text-white leading-tight">{toast.title}</h5>
            <p className="text-[11px] text-slate-300 leading-snug break-words">
              {toast.message}
            </p>
          </div>

          <button
    onClick={() => removeToast(toast.id)}
    className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
  >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>)}
    </div>;
}
export default function App() {
  return <AppProvider>
      <MainRouter />
    </AppProvider>;
}
