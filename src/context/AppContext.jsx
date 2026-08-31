import { createContext, useContext, useState, useEffect } from "react";
import {
  mockUsers
} from "../data/mockData";
import {
  getActiveSession,
  setActiveSession,
  clearActiveSession,
  updateOfficerProfile as updateOfficerProfileInDb
} from "../services/authService";
import {
  getAllEvents,
  getEventById,
  createEvent as createEventInDb,
  updateEvent as updateEventInDb,
  publishEvent as publishEventInDb,
  cancelEvent as cancelEventInDb,
  deleteDraftEvent as deleteDraftEventInDb,
  getAllRegistrations,
  saveRegistrations,
  normalizeStatus,
  checkEventEligibility,
  isRegistrationDeadlinePassed
} from "../services/eventService";
const AppContext = createContext(void 0);
export const AppProvider = ({ children }) => {
  const [currentRole, setCurrentRoleState] = useState("STUDENT");
  const [currentUser, setCurrentUser] = useState(mockUsers.student);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authenticatedStudent, setAuthenticatedStudent] = useState(null);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [pendingAuthEmail, setPendingAuthEmailState] = useState(() => {
    try {
      return sessionStorage.getItem("campus_seva_pending_auth_email") || "";
    } catch {
      return "";
    }
  });
  const [activeOtpNotice, setActiveOtpNotice] = useState(null);
  const setPendingAuthEmail = (email) => {
    const normalized = email.trim().toLowerCase();
    setPendingAuthEmailState(normalized);
    try {
      if (normalized) {
        sessionStorage.setItem("campus_seva_pending_auth_email", normalized);
      } else {
        sessionStorage.removeItem("campus_seva_pending_auth_email");
      }
    } catch {
    }
  };
  const [currentView, setCurrentView] = useState("landing");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [selectedRegistrationId, setSelectedRegistrationId] = useState(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState(null);
  const navigateToEventDetail = (eventId) => {
    setSelectedEventId(eventId);
    setCurrentView("event-detail");
  };
  const navigateToRegistrationDetail = (registrationId) => {
    setSelectedRegistrationId(registrationId);
    setCurrentView("registration-detail");
  };
  const navigateToOfficerEventDetail = (eventId, org) => {
    setSelectedEventId(eventId);
    const isNcc = (org || (currentRole === "NCC_OFFICER" ? "NCC" : "NSS")) === "NCC";
    setCurrentView(isNcc ? "ncc-events-detail" : "nss-events-detail");
  };
  const navigateToOfficerEventEdit = (eventId, org) => {
    setSelectedEventId(eventId);
    const isNcc = (org || (currentRole === "NCC_OFFICER" ? "NCC" : "NSS")) === "NCC";
    setCurrentView(isNcc ? "ncc-events-edit" : "nss-events-edit");
  };
  const navigateToOfficerCreateEvent = (org) => {
    const isNcc = (org || (currentRole === "NCC_OFFICER" ? "NCC" : "NSS")) === "NCC";
    setCurrentView(isNcc ? "ncc-events-create" : "nss-events-create");
  };
  const navigateToOfficerEventsList = (org) => {
    const isNcc = (org || (currentRole === "NCC_OFFICER" ? "NCC" : "NSS")) === "NCC";
    setCurrentView(isNcc ? "ncc-events" : "nss-events");
  };
  useEffect(() => {
    try {
      const pathname = window.location.pathname;
      if (pathname.startsWith("/officer/ncc/events/")) {
        const id = pathname.replace("/officer/ncc/events/", "").trim();
        if (id) {
          setSelectedEventId(id);
          setCurrentRoleState("NCC_OFFICER");
          setCurrentView("ncc-events-detail");
        }
      } else if (pathname.startsWith("/officer/nss/events/")) {
        const id = pathname.replace("/officer/nss/events/", "").trim();
        if (id) {
          setSelectedEventId(id);
          setCurrentRoleState("NSS_OFFICER");
          setCurrentView("nss-events-detail");
        }
      } else if (pathname === "/officer/ncc/events") {
        setCurrentRoleState("NCC_OFFICER");
        setCurrentView("ncc-events");
      } else if (pathname === "/officer/nss/events") {
        setCurrentRoleState("NSS_OFFICER");
        setCurrentView("nss-events");
      } else if (pathname.startsWith("/student/events/")) {
        const id = pathname.replace("/student/events/", "").trim();
        if (id) {
          setSelectedEventId(id);
          setCurrentView("event-detail");
        }
      } else if (pathname === "/student/events") {
        setCurrentView("events");
      }
    } catch {
    }
  }, []);
  useEffect(() => {
    try {
      let targetPath = "";
      if (currentView === "ncc-events-detail" && selectedEventId) {
        targetPath = `/officer/ncc/events/${selectedEventId}`;
      } else if (currentView === "nss-events-detail" && selectedEventId) {
        targetPath = `/officer/nss/events/${selectedEventId}`;
      } else if (currentView === "ncc-events") {
        targetPath = "/officer/ncc/events";
      } else if (currentView === "nss-events") {
        targetPath = "/officer/nss/events";
      } else if (currentView === "event-detail" && selectedEventId) {
        targetPath = `/student/events/${selectedEventId}`;
      } else if (currentView === "events") {
        targetPath = "/student/events";
      }
      if (targetPath && window.location.pathname !== targetPath) {
        window.history.pushState(null, "", targetPath);
      }
    } catch {
    }
  }, [currentView, selectedEventId]);
  useEffect(() => {
    const saved = getActiveSession();
    if (saved) {
      setAuthenticatedUser(saved);
      setAuthenticatedStudent(saved);
      setIsAuthenticated(true);
      const role = saved.role || "STUDENT";
      setCurrentRoleState(role);
      if (role === "NCC_OFFICER" || role === "NSS_OFFICER") {
        const org = role === "NCC_OFFICER" ? "NCC" : "NSS";
        setCurrentUser({
          id: saved.id,
          name: saved.full_name,
          email: saved.email,
          role,
          phone: saved.mobile,
          organization: org,
          unit: org,
          avatar: saved.officer_profile?.profile_photo,
          officerProfile: saved.officer_profile
        });
      } else {
        setCurrentUser({
          id: saved.id,
          name: saved.full_name,
          email: saved.email,
          role: "STUDENT",
          enrollmentNo: saved.enrollment_number,
          phone: saved.mobile,
          branch: saved.branch,
          year: saved.year,
          section: saved.section,
          organization: saved.organization === "None" ? void 0 : saved.organization
        });
      }
    }
  }, []);
  const [events, setEvents] = useState(() => getAllEvents());
  const [registrations, setRegistrations] = useState(() => getAllRegistrations());
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [students, setStudents] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);
  const refreshEvents = () => {
    setEvents(getAllEvents());
  };
  const addToast = (type, title, message) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  const loginSession = (user) => {
    setActiveSession(user);
    setAuthenticatedUser(user);
    setAuthenticatedStudent(user);
    setIsAuthenticated(true);
    const role = user.role || "STUDENT";
    setCurrentRoleState(role);
    if (role === "NCC_OFFICER") {
      setCurrentUser({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: "NCC_OFFICER",
        phone: user.mobile,
        organization: "NCC",
        unit: "NCC",
        avatar: user.officer_profile?.profile_photo,
        officerProfile: user.officer_profile
      });
      setCurrentView("ncc-dashboard");
      addToast("success", "NCC Officer Verified", `Welcome back, ${user.full_name}`);
    } else if (role === "NSS_OFFICER") {
      setCurrentUser({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: "NSS_OFFICER",
        phone: user.mobile,
        organization: "NSS",
        unit: "NSS",
        avatar: user.officer_profile?.profile_photo,
        officerProfile: user.officer_profile
      });
      setCurrentView("nss-dashboard");
      addToast("success", "NSS Officer Verified", `Welcome back, ${user.full_name}`);
    } else {
      setCurrentUser({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: "STUDENT",
        enrollmentNo: user.enrollment_number,
        phone: user.mobile,
        branch: user.branch,
        year: user.year,
        section: user.section,
        organization: user.organization === "None" ? void 0 : user.organization
      });
      setCurrentView("dashboard");
      addToast("success", "Login Verified", "Authentication successful.");
    }
  };
  const loginStudentSession = (student) => {
    loginSession(student);
  };
  const updateActiveOfficerProfile = (updates) => {
    if (!currentUser || !currentUser.id) return;
    const updated = updateOfficerProfileInDb(currentUser.id, updates);
    if (updated) {
      setAuthenticatedUser(updated);
      setAuthenticatedStudent(updated);
      setCurrentUser((prev) => ({
        ...prev,
        name: updated.full_name,
        phone: updated.mobile,
        avatar: updated.officer_profile?.profile_photo || prev.avatar,
        officerProfile: updated.officer_profile || prev.officerProfile
      }));
      addToast("success", "Profile Updated", "Your profile details have been saved successfully.");
    }
  };
  const setCurrentRole = (role) => {
    setCurrentRoleState(role);
    let targetUser;
    if (role === "STUDENT") {
      targetUser = mockUsers.student;
      setCurrentView("dashboard");
    } else if (role === "NCC_OFFICER" || role === "NCC_COORDINATOR") {
      targetUser = {
        id: "usr-ncc-officer-001",
        name: "Lt. Col. Rajesh Sharma",
        email: "ncc.officer@college.edu.in",
        role: "NCC_OFFICER",
        phone: "9811223344",
        organization: "NCC",
        unit: "NCC",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
        officerProfile: {
          id: "prof-ncc-001",
          user_id: "usr-ncc-officer-001",
          employee_id: "NCC-EMP-001",
          designation: "Associate NCC Officer (ANO)",
          department: "Physical Education & Sports",
          organization: "NCC",
          profile_photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
          created_at: "2025-08-01T09:00:00.000Z",
          updated_at: "2026-08-20T10:00:00.000Z"
        }
      };
      setCurrentView("ncc-dashboard");
    } else if (role === "NSS_OFFICER" || role === "NSS_COORDINATOR") {
      targetUser = {
        id: "usr-nss-officer-001",
        name: "Dr. Sunita Deshmukh",
        email: "nss.officer@college.edu.in",
        role: "NSS_OFFICER",
        phone: "9877665544",
        organization: "NSS",
        unit: "NSS",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        officerProfile: {
          id: "prof-nss-001",
          user_id: "usr-nss-officer-001",
          employee_id: "NSS-EMP-002",
          designation: "NSS Programme Officer",
          department: "Humanities & Social Sciences",
          organization: "NSS",
          profile_photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
          created_at: "2025-08-01T09:00:00.000Z",
          updated_at: "2026-08-20T10:00:00.000Z"
        }
      };
      setCurrentView("nss-dashboard");
    } else {
      targetUser = mockUsers.admin;
      setCurrentView("dashboard");
    }
    setCurrentUser(targetUser);
    setIsAuthenticated(true);
    addToast("info", "Active Role Switched", `Active role set to ${role}`);
  };
  const login = (role, email) => {
    setCurrentRole(role);
  };
  const logout = () => {
    clearActiveSession();
    setAuthenticatedStudent(null);
    setAuthenticatedUser(null);
    setIsAuthenticated(false);
    setCurrentRoleState("STUDENT");
    setCurrentView("landing");
    addToast("info", "Session Ended", "You have been logged out securely.");
  };
  const logAudit = (action, target, details) => {
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      user: currentUser.name,
      role: currentRole,
      action,
      target,
      details,
      ipAddress: "172.16.10.4"
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };
  const createEvent = (eventData) => {
    const officerId = currentUser.id || authenticatedUser?.id || (currentRole === "NCC_OFFICER" ? "usr-ncc-officer-001" : "usr-nss-officer-001");
    const derivedOrg = currentRole === "NCC_OFFICER" ? "NCC" : "NSS";
    const safeEventData = {
      ...eventData,
      createdBy: officerId,
      organization: derivedOrg
    };
    const created = createEventInDb(safeEventData);
    setEvents((prev) => [created, ...prev.filter((e) => e.id !== created.id)]);
    logAudit("EVENT_CREATED", created.title, `Created ${created.organization} activity (${created.status}) with capacity ${created.maxParticipants || created.maxCapacity}.`);
    addToast(
      "success",
      created.status === "PUBLISHED" ? "Event Published" : "Draft Saved",
      `"${created.title}" has been successfully ${created.status === "PUBLISHED" ? "published" : "saved as draft"}.`
    );
    return created;
  };
  const updateEvent = (id, updates) => {
    const updated = updateEventInDb(id, updates);
    if (updated) {
      setEvents(
        (prev) => prev.map((ev) => ev.id === id ? { ...ev, ...updated } : ev)
      );
      logAudit("EVENT_UPDATED", `Event ${updated.title}`, "Updated event details and schedule.");
      addToast("info", "Event Updated", "Changes have been saved successfully.");
    } else {
      addToast("error", "Update Not Permitted", "This status transition or modification is not permitted.");
    }
    return updated;
  };
  const deleteEvent = (id) => {
    const target = events.find((e) => e.id === id) || getEventById(id);
    const norm = target ? normalizeStatus(target.status) : "";
    if (norm !== "DRAFT") {
      addToast("error", "Cannot Delete", "Only draft events can be deleted permanently.");
      return false;
    }
    const success = deleteDraftEventInDb(id);
    if (success) {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      logAudit("EVENT_DELETED", target?.title || id, "Permanently deleted draft event.");
      addToast("warning", "Draft Deleted", "The draft event has been permanently removed.");
      return true;
    } else {
      addToast("error", "Cannot Delete", "Only draft events can be deleted permanently.");
      return false;
    }
  };
  const publishEvent = (id) => {
    const published = publishEventInDb(id);
    if (published) {
      setEvents(
        (prev) => prev.map((e) => e.id === id ? { ...e, ...published, status: "PUBLISHED" } : e)
      );
      logAudit("EVENT_PUBLISHED", published.title || id, "Published event to student catalog.");
      addToast("success", "Event Published", "Students can now discover and register for this event.");
    }
    return published;
  };
  const cancelEvent = (id) => {
    const cancelled = cancelEventInDb(id);
    if (cancelled) {
      setEvents(
        (prev) => prev.map((e) => e.id === id ? { ...e, ...cancelled, status: "CANCELLED" } : e)
      );
      logAudit("EVENT_CANCELLED", cancelled.title || id, "Event marked as cancelled.");
      addToast("warning", "Event Cancelled", "Event cancelled and notification broadcast to registered students.");
    }
    return cancelled;
  };
  const registerForEvent = (eventId) => {
    const event = events.find((e) => e.id === eventId) || getEventById(eventId);
    if (!event) {
      return { success: false, message: "Event not found in directory." };
    }
    const normStatus = normalizeStatus(event.status);
    if (normStatus === "DRAFT") {
      return { success: false, message: "This event is not published yet." };
    }
    if (normStatus === "CANCELLED") {
      return { success: false, message: "This event has been cancelled." };
    }
    if (normStatus === "COMPLETED") {
      return { success: false, message: "This event is already completed." };
    }
    if (isRegistrationDeadlinePassed(event.registrationDeadline)) {
      return {
        success: false,
        message: "Registration Closed"
      };
    }
    const currentStudentId = authenticatedStudent?.id || currentUser.id || "usr-student-001";
    const currentStudentEmail = authenticatedStudent?.email || currentUser.email || "student@college.edu.in";
    const currentStudentName = authenticatedStudent?.full_name || currentUser.name || "Student";
    const currentStudentEnrollment = authenticatedStudent?.enrollment_number || currentUser.enrollmentNo || "ENR-2026-001";
    const currentStudentBranch = authenticatedStudent?.branch || currentUser.branch || "Computer Science & Engg";
    const currentStudentYear = authenticatedStudent?.year || currentUser.year || "3rd Year";
    const currentStudentCourse = authenticatedStudent?.course || currentUser.course || "B.Tech";
    const currentStudentOrg = authenticatedStudent?.organization || currentUser.organization;
    const eligibilityCheck = checkEventEligibility(event.eligibility, currentStudentOrg);
    if (!eligibilityCheck.isEligible) {
      return {
        success: false,
        message: eligibilityCheck.message || "You are not eligible for this activity."
      };
    }
    const existing = registrations.find(
      (r) => (r.eventId === event.id || r.event_id === event.id) && (r.studentId === currentStudentId || r.student_id === currentStudentId || r.studentEmail === currentStudentEmail || r.studentEnrollment && r.studentEnrollment === currentStudentEnrollment || currentStudentId === "usr-student-001" && r.studentId === "usr-std-001") && r.status === "CONFIRMED"
    );
    if (existing) {
      return {
        success: false,
        message: "Already Registered",
        regNo: existing.registrationNo,
        registration: existing
      };
    }
    const dynamicRegisteredCount = registrations.filter(
      (r) => (r.eventId === event.id || r.event_id === event.id) && r.status === "CONFIRMED"
    ).length;
    const maxCap = event.maxParticipants || event.maxCapacity || 100;
    if (dynamicRegisteredCount >= maxCap) {
      return { success: false, message: "Event Full" };
    }
    const regNo = `${event.organization}-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e4 + Math.random() * 9e4)}`;
    const newReg = {
      id: `reg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      registrationNo: regNo,
      eventId: event.id,
      event_id: event.id,
      eventTitle: event.title,
      organization: event.organization,
      studentId: currentStudentId,
      student_id: currentStudentId,
      studentName: currentStudentName,
      studentEnrollment: currentStudentEnrollment,
      studentEmail: currentStudentEmail,
      studentBranch: currentStudentBranch,
      studentYear: currentStudentYear,
      studentCourse: currentStudentCourse,
      course: currentStudentCourse,
      branch: currentStudentBranch,
      year: currentStudentYear,
      enrollmentNo: currentStudentEnrollment,
      registrationNumber: regNo,
      registeredAt: (/* @__PURE__ */ new Date()).toISOString(),
      status: "CONFIRMED",
      attendanceStatus: "Pending",
      volunteerHoursCredited: event.volunteerHours
    };
    setRegistrations((prev) => {
      const updated = [newReg, ...prev];
      saveRegistrations(updated);
      return updated;
    });
    setEvents(
      (prev) => prev.map((e) => e.id === event.id ? { ...e, registeredCount: dynamicRegisteredCount + 1 } : e)
    );
    logAudit("EVENT_REGISTRATION", event.title, `Registered with ID ${regNo}.`);
    addToast("success", "Registration Confirmed!", `You are enrolled in "${event.title}". Pass #${regNo}`);
    return { success: true, message: "Registration confirmed!", regNo, registration: newReg };
  };
  const cancelRegistration = (registrationId) => {
    const reg = registrations.find((r) => r.id === registrationId);
    if (!reg) return;
    setRegistrations((prev) => {
      const updated = prev.map((r) => r.id === registrationId ? { ...r, status: "CANCELLED" } : r);
      saveRegistrations(updated);
      return updated;
    });
    setEvents(
      (prev) => prev.map(
        (e) => e.id === reg.eventId ? { ...e, registeredCount: Math.max(0, (e.registeredCount || 1) - 1) } : e
      )
    );
    logAudit("REGISTRATION_CANCELLED", reg.eventTitle, `Cancelled pass #${reg.registrationNo}.`);
    addToast("info", "Registration Cancelled", `Your pass #${reg.registrationNo} has been withdrawn.`);
  };
  const markAttendanceQR = (eventId, qrCode) => {
    const event = events.find((e) => e.id === eventId);
    if (!event) {
      return { success: false, message: "Invalid or expired event QR code." };
    }
    const reg = registrations.find(
      (r) => r.eventId === eventId && r.studentId === currentUser.id
    );
    if (!reg) {
      return {
        success: false,
        message: "You must be registered for this event before scanning attendance."
      };
    }
    if (reg.attendanceStatus === "Present") {
      return {
        success: false,
        message: "Attendance already recorded for this session."
      };
    }
    const checkInTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
    setRegistrations(
      (prev) => prev.map(
        (r) => r.id === reg.id ? {
          ...r,
          status: "ATTENDED",
          attendanceStatus: "Present",
          checkInTime: `${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]} ${checkInTime}`,
          attendanceMethod: "QR"
        } : r
      )
    );
    const newAtt = {
      id: `att-${Date.now()}`,
      eventId: event.id,
      eventTitle: event.title,
      organization: event.organization,
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentEnrollment: currentUser.enrollmentNo,
      branch: currentUser.branch || "CSE",
      year: currentUser.year || "3rd Year",
      status: "Present",
      checkInTime,
      method: "QR",
      hoursAwarded: event.volunteerHours
    };
    setAttendanceRecords((prev) => [newAtt, ...prev]);
    setEvents(
      (prev) => prev.map((e) => e.id === eventId ? { ...e, attendedCount: e.attendedCount + 1 } : e)
    );
    logAudit("QR_ATTENDANCE_MARKED", event.title, `QR check-in at ${checkInTime} by ${currentUser.name}.`);
    addToast(
      "success",
      "Attendance Verified!",
      `Checked in to "${event.title}". +${event.volunteerHours} Volunteer Hours awarded.`
    );
    return {
      success: true,
      message: `Checked in successfully! +${event.volunteerHours} Volunteer Hours earned.`,
      hours: event.volunteerHours
    };
  };
  const markAttendanceManual = (eventId, studentId, status) => {
    const event = events.find((e) => e.id === eventId);
    if (!event) return;
    const targetStudent = students.find((s) => s.id === studentId) || {
      id: studentId,
      name: "Student",
      enrollmentNo: "ENROLL-TEMP",
      branch: "CSE",
      year: "3rd Year"
    };
    const checkInTime = status === "Present" ? (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }) : void 0;
    setAttendanceRecords((prev) => {
      const existing = prev.find((a) => a.eventId === eventId && a.studentId === studentId);
      if (existing) {
        return prev.map(
          (a) => a.id === existing.id ? {
            ...a,
            status,
            checkInTime,
            method: "Manual",
            hoursAwarded: status === "Present" ? event.volunteerHours : 0
          } : a
        );
      }
      return [
        {
          id: `att-${Date.now()}`,
          eventId: event.id,
          eventTitle: event.title,
          organization: event.organization,
          date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
          studentId,
          studentName: targetStudent.name,
          studentEnrollment: targetStudent.enrollmentNo,
          branch: targetStudent.branch,
          year: targetStudent.year,
          status,
          checkInTime,
          method: "Manual",
          hoursAwarded: status === "Present" ? event.volunteerHours : 0
        },
        ...prev
      ];
    });
    logAudit("MANUAL_ATTENDANCE_UPDATE", event.title, `Marked ${targetStudent.name} as ${status}.`);
    addToast("info", "Roster Updated", `${targetStudent.name} attendance marked as ${status}.`);
  };
  const issueCertificate = (eventId, studentId) => {
    const event = events.find((e) => e.id === eventId);
    const targetStudent = students.find((s) => s.id === studentId);
    if (!event || !targetStudent) return;
    const certId = `${event.organization}-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e4 + Math.random() * 9e4)}`;
    const newCert = {
      id: `cert-${Date.now()}`,
      certificateId: certId,
      eventId: event.id,
      eventTitle: event.title,
      organization: event.organization,
      studentId: targetStudent.id,
      studentName: targetStudent.name,
      studentEnrollment: targetStudent.enrollmentNo,
      studentBranch: targetStudent.branch,
      date: event.startDate,
      issueDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
      hoursAwarded: event.volunteerHours,
      coordinatorName: event.coordinator.name,
      coordinatorTitle: event.coordinator.designation,
      collegeName: "Apex Institute of Technology & Management (University Campus)",
      status: "VALID",
      qrHash: Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2)
    };
    setCertificates((prev) => [newCert, ...prev]);
    logAudit("CERTIFICATE_ISSUED", `${certId} for ${targetStudent.name}`, `Issued for ${event.title}.`);
    addToast("success", "Certificate Issued", `Certificate #${certId} generated for ${targetStudent.name}.`);
  };
  const revokeCertificate = (certificateId, reason) => {
    setCertificates(
      (prev) => prev.map(
        (c) => c.certificateId === certificateId ? { ...c, status: "REVOKED", revocationReason: reason } : c
      )
    );
    logAudit("CERTIFICATE_REVOKED", certificateId, `Reason: ${reason}`);
    addToast("warning", "Certificate Revoked", `Certificate #${certificateId} marked as REVOKED.`);
  };
  const verifyCertificateById = (certId) => {
    const cleanId = certId.trim().toUpperCase();
    return certificates.find((c) => c.certificateId.toUpperCase() === cleanId) || null;
  };
  const toggleStudentStatus = (studentId) => {
    setStudents(
      (prev) => prev.map(
        (s) => s.id === studentId ? { ...s, status: s.status === "Active" ? "Inactive" : "Active" } : s
      )
    );
    addToast("info", "Student Status Changed", "Account status updated.");
  };
  const markNotificationRead = (id) => {
    setNotifications(
      (prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n)
    );
  };
  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast("info", "Notifications Cleared", "All notifications marked as read.");
  };
  return <AppContext.Provider
    value={{
      currentUser,
      currentRole,
      isAuthenticated,
      authenticatedStudent,
      pendingAuthEmail,
      setPendingAuthEmail,
      activeOtpNotice,
      setActiveOtpNotice,
      setCurrentRole,
      login,
      loginStudentSession,
      loginSession,
      updateActiveOfficerProfile,
      authenticatedUser,
      logout,
      currentView,
      setCurrentView,
      selectedEventId,
      setSelectedEventId,
      selectedRegistrationId,
      setSelectedRegistrationId,
      selectedCertificateId,
      setSelectedCertificateId,
      navigateToEventDetail,
      navigateToRegistrationDetail,
      navigateToOfficerEventDetail,
      navigateToOfficerEventEdit,
      navigateToOfficerCreateEvent,
      navigateToOfficerEventsList,
      refreshEvents,
      events,
      registrations,
      attendanceRecords,
      certificates,
      students,
      auditLogs,
      notifications,
      createEvent,
      updateEvent,
      deleteEvent,
      publishEvent,
      cancelEvent,
      registerForEvent,
      cancelRegistration,
      markAttendanceQR,
      markAttendanceManual,
      issueCertificate,
      revokeCertificate,
      verifyCertificateById,
      toggleStudentStatus,
      markNotificationRead,
      markAllNotificationsRead,
      toasts,
      addToast,
      removeToast
    }}
  >
      {children}
    </AppContext.Provider>;
};
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
