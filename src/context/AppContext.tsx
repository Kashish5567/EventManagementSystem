import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  ActivityEvent,
  Event,
  EventRegistration,
  AttendanceRecord,
  DigitalCertificate,
  StudentRecord,
  AuditLog,
  NotificationItem,
  OrganizationType,
  StudentUserRecord,
  AuthUserRecord,
  OfficerProfileRecord,
  OtpPurpose,
} from '../types';
import {
  mockUsers,
  initialAttendanceRecords,
  initialCertificates,
  sampleStudentsDirectory,
  initialAuditLogs,
  initialNotifications,
} from '../data/mockData';
import {
  getActiveSession,
  setActiveSession,
  clearActiveSession,
  updateOfficerProfile as updateOfficerProfileInDb,
} from '../services/authService';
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
  isRegistrationDeadlinePassed,
  getEventRegistrationCount,
  getEventAvailableSeats,
} from '../services/eventService';

export type AppView =
  | 'landing'
  | 'login'
  | 'login-otp'
  | 'register'
  | 'verify-email'
  | 'forgot-password'
  | 'reset-password'
  | 'student-home'
  | 'dashboard'
  | 'events'
  | 'event-detail'
  | 'registrations'
  | 'registration-detail'
  | 'attendance'
  | 'hours'
  | 'certificates'
  | 'profile'
  | 'notifications'
  | 'students'
  | 'reports'
  | 'audit-logs'
  | 'settings'
  | 'verify-public'
  // Officer Views
  | 'ncc-dashboard'
  | 'nss-dashboard'
  | 'ncc-events'
  | 'ncc-events-create'
  | 'ncc-events-detail'
  | 'ncc-events-edit'
  | 'nss-events'
  | 'nss-events-create'
  | 'nss-events-detail'
  | 'nss-events-edit'
  | 'ncc-registrations'
  | 'nss-registrations'
  | 'ncc-attendance'
  | 'nss-attendance'
  | 'ncc-certificates'
  | 'nss-certificates'
  | 'ncc-reports'
  | 'nss-reports'
  | 'officer-profile'
  | 'officer-notifications'
  | 'access-denied';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Authentication & Role
  currentUser: User;
  currentRole: UserRole;
  isAuthenticated: boolean;
  authenticatedStudent: StudentUserRecord | null;
  authenticatedUser: AuthUserRecord | null;
  pendingAuthEmail: string;
  setPendingAuthEmail: (email: string) => void;
  activeOtpNotice: { code: string; email: string; purpose: OtpPurpose } | null;
  setActiveOtpNotice: (notice: { code: string; email: string; purpose: OtpPurpose } | null) => void;
  setCurrentRole: (role: UserRole) => void;
  login: (role: UserRole, email?: string) => void;
  loginStudentSession: (student: StudentUserRecord | AuthUserRecord) => void;
  loginSession: (user: AuthUserRecord) => void;
  updateActiveOfficerProfile: (updates: {
    full_name?: string;
    mobile?: string;
    designation?: string;
    department?: string;
    profile_photo?: string;
  }) => void;
  logout: () => void;

  // View Navigation
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
  selectedRegistrationId: string | null;
  setSelectedRegistrationId: (id: string | null) => void;
  selectedCertificateId: string | null;
  setSelectedCertificateId: (id: string | null) => void;
  navigateToEventDetail: (eventId: string) => void;
  navigateToRegistrationDetail: (registrationId: string) => void;
  navigateToOfficerEventDetail: (eventId: string, org?: OrganizationType) => void;
  navigateToOfficerEventEdit: (eventId: string, org?: OrganizationType) => void;
  navigateToOfficerCreateEvent: (org?: OrganizationType) => void;
  navigateToOfficerEventsList: (org?: OrganizationType) => void;

  // Data Collections & Operations
  events: ActivityEvent[];
  registrations: EventRegistration[];
  attendanceRecords: AttendanceRecord[];
  certificates: DigitalCertificate[];
  students: StudentRecord[];
  auditLogs: AuditLog[];
  notifications: NotificationItem[];

  // Event Operations
  createEvent: (event: Omit<Event, 'id' | 'registeredCount' | 'attendedCount' | 'createdAt' | 'updatedAt'> | any) => Event;
  updateEvent: (id: string, updates: Partial<Event>) => Event | null;
  deleteEvent: (id: string) => boolean;
  publishEvent: (id: string) => Event | null;
  cancelEvent: (id: string) => Event | null;
  refreshEvents: () => void;

  // Registration Operations
  registerForEvent: (eventId: string) => { success: boolean; message: string; regNo?: string; registration?: EventRegistration };
  cancelRegistration: (registrationId: string) => void;

  // Attendance Operations
  markAttendanceQR: (eventId: string, qrCode: string) => { success: boolean; message: string; hours?: number };
  markAttendanceManual: (eventId: string, studentId: string, status: 'Present' | 'Absent') => void;

  // Certificate Operations
  issueCertificate: (eventId: string, studentId: string) => void;
  revokeCertificate: (certificateId: string, reason: string) => void;
  verifyCertificateById: (certId: string) => DigitalCertificate | null;

  // Student Operations
  toggleStudentStatus: (studentId: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // UI Modals & Toasts
  toasts: Toast[];
  addToast: (type: Toast['type'], title: string, message: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Active User & Authentication
  const [currentRole, setCurrentRoleState] = useState<UserRole>('STUDENT');
  const [currentUser, setCurrentUser] = useState<User>(mockUsers.student);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authenticatedStudent, setAuthenticatedStudent] = useState<StudentUserRecord | null>(null);
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUserRecord | null>(null);
  const [pendingAuthEmail, setPendingAuthEmailState] = useState<string>(() => {
    try {
      return sessionStorage.getItem('campus_seva_pending_auth_email') || '';
    } catch {
      return '';
    }
  });
  const [activeOtpNotice, setActiveOtpNotice] = useState<{ code: string; email: string; purpose: OtpPurpose } | null>(null);

  const setPendingAuthEmail = (email: string) => {
    const normalized = email.trim().toLowerCase();
    setPendingAuthEmailState(normalized);
    try {
      if (normalized) {
        sessionStorage.setItem('campus_seva_pending_auth_email', normalized);
      } else {
        sessionStorage.removeItem('campus_seva_pending_auth_email');
      }
    } catch {
      // ignore
    }
  };

  // Active View Navigation - default to landing
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedRegistrationId, setSelectedRegistrationId] = useState<string | null>(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState<string | null>(null);

  const navigateToEventDetail = (eventId: string) => {
    setSelectedEventId(eventId);
    setCurrentView('event-detail');
  };

  const navigateToRegistrationDetail = (registrationId: string) => {
    setSelectedRegistrationId(registrationId);
    setCurrentView('registration-detail');
  };

  const navigateToOfficerEventDetail = (eventId: string, org?: OrganizationType) => {
    setSelectedEventId(eventId);
    const isNcc = (org || (currentRole === 'NCC_OFFICER' ? 'NCC' : 'NSS')) === 'NCC';
    setCurrentView(isNcc ? 'ncc-events-detail' : 'nss-events-detail');
  };

  const navigateToOfficerEventEdit = (eventId: string, org?: OrganizationType) => {
    setSelectedEventId(eventId);
    const isNcc = (org || (currentRole === 'NCC_OFFICER' ? 'NCC' : 'NSS')) === 'NCC';
    setCurrentView(isNcc ? 'ncc-events-edit' : 'nss-events-edit');
  };

  const navigateToOfficerCreateEvent = (org?: OrganizationType) => {
    const isNcc = (org || (currentRole === 'NCC_OFFICER' ? 'NCC' : 'NSS')) === 'NCC';
    setCurrentView(isNcc ? 'ncc-events-create' : 'nss-events-create');
  };

  const navigateToOfficerEventsList = (org?: OrganizationType) => {
    const isNcc = (org || (currentRole === 'NCC_OFFICER' ? 'NCC' : 'NSS')) === 'NCC';
    setCurrentView(isNcc ? 'ncc-events' : 'nss-events');
  };

  // URL routing synchronization (supports direct navigation to /officer/ncc/events/:eventId, etc.)
  useEffect(() => {
    try {
      const pathname = window.location.pathname;
      if (pathname.startsWith('/officer/ncc/events/')) {
        const id = pathname.replace('/officer/ncc/events/', '').trim();
        if (id) {
          setSelectedEventId(id);
          setCurrentRoleState('NCC_OFFICER');
          setCurrentView('ncc-events-detail');
        }
      } else if (pathname.startsWith('/officer/nss/events/')) {
        const id = pathname.replace('/officer/nss/events/', '').trim();
        if (id) {
          setSelectedEventId(id);
          setCurrentRoleState('NSS_OFFICER');
          setCurrentView('nss-events-detail');
        }
      } else if (pathname === '/officer/ncc/events') {
        setCurrentRoleState('NCC_OFFICER');
        setCurrentView('ncc-events');
      } else if (pathname === '/officer/nss/events') {
        setCurrentRoleState('NSS_OFFICER');
        setCurrentView('nss-events');
      } else if (pathname.startsWith('/student/events/')) {
        const id = pathname.replace('/student/events/', '').trim();
        if (id) {
          setSelectedEventId(id);
          setCurrentView('event-detail');
        }
      } else if (pathname === '/student/events') {
        setCurrentView('events');
      }
    } catch {
      // ignore
    }
  }, []);

  // Update browser URL on view changes
  useEffect(() => {
    try {
      let targetPath = '';
      if (currentView === 'ncc-events-detail' && selectedEventId) {
        targetPath = `/officer/ncc/events/${selectedEventId}`;
      } else if (currentView === 'nss-events-detail' && selectedEventId) {
        targetPath = `/officer/nss/events/${selectedEventId}`;
      } else if (currentView === 'ncc-events') {
        targetPath = '/officer/ncc/events';
      } else if (currentView === 'nss-events') {
        targetPath = '/officer/nss/events';
      } else if (currentView === 'event-detail' && selectedEventId) {
        targetPath = `/student/events/${selectedEventId}`;
      } else if (currentView === 'events') {
        targetPath = '/student/events';
      }

      if (targetPath && window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    } catch {
      // ignore
    }
  }, [currentView, selectedEventId]);

  // Check persisted session on load
  useEffect(() => {
    const saved = getActiveSession();
    if (saved) {
      setAuthenticatedUser(saved);
      setAuthenticatedStudent(saved as StudentUserRecord);
      setIsAuthenticated(true);
      const role = (saved.role as UserRole) || 'STUDENT';
      setCurrentRoleState(role);

      if (role === 'NCC_OFFICER' || role === 'NSS_OFFICER') {
        const org = role === 'NCC_OFFICER' ? 'NCC' : 'NSS';
        setCurrentUser({
          id: saved.id,
          name: saved.full_name,
          email: saved.email,
          role: role,
          phone: saved.mobile,
          organization: org,
          unit: org,
          avatar: saved.officer_profile?.profile_photo,
          officerProfile: saved.officer_profile,
        });
      } else {
        setCurrentUser({
          id: saved.id,
          name: saved.full_name,
          email: saved.email,
          role: 'STUDENT',
          enrollmentNo: saved.enrollment_number,
          phone: saved.mobile,
          branch: saved.branch,
          year: saved.year,
          section: saved.section,
          organization: saved.organization === 'None' ? undefined : (saved.organization as OrganizationType),
        });
      }
    }
  }, []);

  // Core Data Stores (Section 49: No Fake Data - Real officer & student operations only)
  const [events, setEvents] = useState<ActivityEvent[]>(() => getAllEvents() as ActivityEvent[]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>(() => getAllRegistrations());
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [certificates, setCertificates] = useState<DigitalCertificate[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const refreshEvents = () => {
    setEvents(getAllEvents() as ActivityEvent[]);
  };

  // Add toast alert
  const addToast = (type: Toast['type'], title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Generic Role-based Session Login
  const loginSession = (user: AuthUserRecord) => {
    setActiveSession(user);
    setAuthenticatedUser(user);
    setAuthenticatedStudent(user as StudentUserRecord);
    setIsAuthenticated(true);
    const role = user.role || 'STUDENT';
    setCurrentRoleState(role);

    if (role === 'NCC_OFFICER') {
      setCurrentUser({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: 'NCC_OFFICER',
        phone: user.mobile,
        organization: 'NCC',
        unit: 'NCC',
        avatar: user.officer_profile?.profile_photo,
        officerProfile: user.officer_profile,
      });
      setCurrentView('ncc-dashboard');
      addToast('success', 'NCC Officer Verified', `Welcome back, ${user.full_name}`);
    } else if (role === 'NSS_OFFICER') {
      setCurrentUser({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: 'NSS_OFFICER',
        phone: user.mobile,
        organization: 'NSS',
        unit: 'NSS',
        avatar: user.officer_profile?.profile_photo,
        officerProfile: user.officer_profile,
      });
      setCurrentView('nss-dashboard');
      addToast('success', 'NSS Officer Verified', `Welcome back, ${user.full_name}`);
    } else {
      setCurrentUser({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: 'STUDENT',
        enrollmentNo: user.enrollment_number,
        phone: user.mobile,
        branch: user.branch,
        year: user.year,
        section: user.section,
        organization: user.organization === 'None' ? undefined : (user.organization as OrganizationType),
      });
      setCurrentView('dashboard');
      addToast('success', 'Login Verified', 'Authentication successful.');
    }
  };

  // Student Session Login (alias for loginSession)
  const loginStudentSession = (student: StudentUserRecord | AuthUserRecord) => {
    loginSession(student as AuthUserRecord);
  };

  // Update Officer Profile in active state & storage
  const updateActiveOfficerProfile = (updates: {
    full_name?: string;
    mobile?: string;
    designation?: string;
    department?: string;
    profile_photo?: string;
  }) => {
    if (!currentUser || !currentUser.id) return;
    const updated = updateOfficerProfileInDb(currentUser.id, updates);
    if (updated) {
      setAuthenticatedUser(updated);
      setAuthenticatedStudent(updated as StudentUserRecord);
      setCurrentUser((prev) => ({
        ...prev,
        name: updated.full_name,
        phone: updated.mobile,
        avatar: updated.officer_profile?.profile_photo || prev.avatar,
        officerProfile: updated.officer_profile || prev.officerProfile,
      }));
      addToast('success', 'Profile Updated', 'Your profile details have been saved successfully.');
    }
  };

  // Switch role seamlessly (for dev/testing)
  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    let targetUser: User;
    if (role === 'STUDENT') {
      targetUser = mockUsers.student;
      setCurrentView('dashboard');
    } else if (role === 'NCC_OFFICER' || role === 'NCC_COORDINATOR') {
      targetUser = {
        id: 'usr-ncc-officer-001',
        name: 'Lt. Col. Rajesh Sharma',
        email: 'ncc.officer@college.edu.in',
        role: 'NCC_OFFICER',
        phone: '9811223344',
        organization: 'NCC',
        unit: 'NCC',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        officerProfile: {
          id: 'prof-ncc-001',
          user_id: 'usr-ncc-officer-001',
          employee_id: 'NCC-EMP-001',
          designation: 'Associate NCC Officer (ANO)',
          department: 'Physical Education & Sports',
          organization: 'NCC',
          profile_photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          created_at: '2025-08-01T09:00:00.000Z',
          updated_at: '2026-08-20T10:00:00.000Z',
        },
      };
      setCurrentView('ncc-dashboard');
    } else if (role === 'NSS_OFFICER' || role === 'NSS_COORDINATOR') {
      targetUser = {
        id: 'usr-nss-officer-001',
        name: 'Dr. Sunita Deshmukh',
        email: 'nss.officer@college.edu.in',
        role: 'NSS_OFFICER',
        phone: '9877665544',
        organization: 'NSS',
        unit: 'NSS',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        officerProfile: {
          id: 'prof-nss-001',
          user_id: 'usr-nss-officer-001',
          employee_id: 'NSS-EMP-002',
          designation: 'NSS Programme Officer',
          department: 'Humanities & Social Sciences',
          organization: 'NSS',
          profile_photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
          created_at: '2025-08-01T09:00:00.000Z',
          updated_at: '2026-08-20T10:00:00.000Z',
        },
      };
      setCurrentView('nss-dashboard');
    } else {
      targetUser = mockUsers.admin;
      setCurrentView('dashboard');
    }

    setCurrentUser(targetUser);
    setIsAuthenticated(true);
    addToast('info', 'Active Role Switched', `Active role set to ${role}`);
  };

  const login = (role: UserRole, email?: string) => {
    setCurrentRole(role);
  };

  const logout = () => {
    clearActiveSession();
    setAuthenticatedStudent(null);
    setAuthenticatedUser(null);
    setIsAuthenticated(false);
    setCurrentRoleState('STUDENT');
    setCurrentView('landing');
    addToast('info', 'Session Ended', 'You have been logged out securely.');
  };

  // Add Audit Log Entry
  const logAudit = (action: string, target: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      user: currentUser.name,
      role: currentRole,
      action,
      target,
      details,
      ipAddress: '172.16.10.4',
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // 1. EVENT OPERATIONS (Powered by eventService & localStorage)
  const createEvent = (
    eventData: any
  ): Event => {
    // 47. CREATED BY: derived strictly from authenticated officer's user ID
    const officerId =
      currentUser.id ||
      authenticatedUser?.id ||
      (currentRole === 'NCC_OFFICER' ? 'usr-ncc-officer-001' : 'usr-nss-officer-001');

    // 47. The organization must be derived from authenticated officer role
    const derivedOrg: OrganizationType = currentRole === 'NCC_OFFICER' ? 'NCC' : 'NSS';

    const safeEventData = {
      ...eventData,
      createdBy: officerId,
      organization: derivedOrg,
    };

    const created = createEventInDb(safeEventData);
    setEvents((prev) => [created as ActivityEvent, ...prev.filter((e) => e.id !== created.id)]);
    logAudit('EVENT_CREATED', created.title, `Created ${created.organization} activity (${created.status}) with capacity ${created.maxParticipants || created.maxCapacity}.`);
    addToast(
      'success',
      created.status === 'PUBLISHED' ? 'Event Published' : 'Draft Saved',
      `"${created.title}" has been successfully ${created.status === 'PUBLISHED' ? 'published' : 'saved as draft'}.`
    );
    return created;
  };

  const updateEvent = (id: string, updates: Partial<Event>): Event | null => {
    const updated = updateEventInDb(id, updates);
    if (updated) {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === id ? ({ ...ev, ...updated } as ActivityEvent) : ev))
      );
      logAudit('EVENT_UPDATED', `Event ${updated.title}`, 'Updated event details and schedule.');
      addToast('info', 'Event Updated', 'Changes have been saved successfully.');
    } else {
      addToast('error', 'Update Not Permitted', 'This status transition or modification is not permitted.');
    }
    return updated;
  };

  const deleteEvent = (id: string): boolean => {
    const target = events.find((e) => e.id === id) || getEventById(id);
    const norm = target ? normalizeStatus(target.status) : '';
    if (norm !== 'DRAFT') {
      addToast('error', 'Cannot Delete', 'Only draft events can be deleted permanently.');
      return false;
    }
    const success = deleteDraftEventInDb(id);
    if (success) {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      logAudit('EVENT_DELETED', target?.title || id, 'Permanently deleted draft event.');
      addToast('warning', 'Draft Deleted', 'The draft event has been permanently removed.');
      return true;
    } else {
      addToast('error', 'Cannot Delete', 'Only draft events can be deleted permanently.');
      return false;
    }
  };

  const publishEvent = (id: string): Event | null => {
    const published = publishEventInDb(id);
    if (published) {
      setEvents((prev) =>
        prev.map((e) => (e.id === id ? ({ ...e, ...published, status: 'PUBLISHED' } as ActivityEvent) : e))
      );
      logAudit('EVENT_PUBLISHED', published.title || id, 'Published event to student catalog.');
      addToast('success', 'Event Published', 'Students can now discover and register for this event.');
    }
    return published;
  };

  const cancelEvent = (id: string): Event | null => {
    const cancelled = cancelEventInDb(id);
    if (cancelled) {
      setEvents((prev) =>
        prev.map((e) => (e.id === id ? ({ ...e, ...cancelled, status: 'CANCELLED' } as ActivityEvent) : e))
      );
      logAudit('EVENT_CANCELLED', cancelled.title || id, 'Event marked as cancelled.');
      addToast('warning', 'Event Cancelled', 'Event cancelled and notification broadcast to registered students.');
    }
    return cancelled;
  };

  // 2. REGISTRATION OPERATIONS
  const registerForEvent = (
    eventId: string
  ): { success: boolean; message: string; regNo?: string; registration?: EventRegistration } => {
    // Strictly find event by unique eventId
    const event = events.find((e) => e.id === eventId) || getEventById(eventId);
    if (!event) {
      return { success: false, message: 'Event not found in directory.' };
    }

    const normStatus = normalizeStatus(event.status);
    if (normStatus === 'DRAFT') {
      return { success: false, message: 'This event is not published yet.' };
    }

    if (normStatus === 'CANCELLED') {
      return { success: false, message: 'This event has been cancelled.' };
    }

    if (normStatus === 'COMPLETED') {
      return { success: false, message: 'This event is already completed.' };
    }

    // 1. Registration Deadline Check (Requirement 30)
    if (isRegistrationDeadlinePassed(event.registrationDeadline)) {
      return {
        success: false,
        message: 'Registration Closed',
      };
    }

    // 2. Student identity
    const currentStudentId = authenticatedStudent?.id || currentUser.id || 'usr-student-001';
    const currentStudentEmail = authenticatedStudent?.email || currentUser.email || 'student@college.edu.in';
    const currentStudentName = authenticatedStudent?.full_name || currentUser.name || 'Student';
    const currentStudentEnrollment = authenticatedStudent?.enrollment_number || currentUser.enrollmentNo || 'ENR-2026-001';
    const currentStudentBranch = authenticatedStudent?.branch || currentUser.branch || 'Computer Science & Engg';
    const currentStudentYear = authenticatedStudent?.year || currentUser.year || '3rd Year';
    const currentStudentCourse = (authenticatedStudent as any)?.course || (currentUser as any).course || 'B.Tech';
    const currentStudentOrg = authenticatedStudent?.organization || currentUser.organization;

    // 3. Event Eligibility Check (Requirement 28)
    const eligibilityCheck = checkEventEligibility(event.eligibility, currentStudentOrg);
    if (!eligibilityCheck.isEligible) {
      return {
        success: false,
        message: eligibilityCheck.message || 'You are not eligible for this activity.',
      };
    }

    // 4. Duplicate Registration Check (Requirement 27 & Section 52)
    const existing = registrations.find(
      (r) =>
        (r.eventId === event.id || (r as any).event_id === event.id) &&
        (r.studentId === currentStudentId ||
          (r as any).student_id === currentStudentId ||
          r.studentEmail === currentStudentEmail ||
          (r.studentEnrollment && r.studentEnrollment === currentStudentEnrollment) ||
          (currentStudentId === 'usr-student-001' && r.studentId === 'usr-std-001')) &&
        r.status === 'CONFIRMED'
    );
    if (existing) {
      return {
        success: false,
        message: 'Already Registered',
        regNo: existing.registrationNo,
        registration: existing,
      };
    }

    // 5. Dynamic Capacity Check (Requirement 29 & 26)
    const dynamicRegisteredCount = registrations.filter(
      (r) => (r.eventId === event.id || (r as any).event_id === event.id) && r.status === 'CONFIRMED'
    ).length;
    const maxCap = event.maxParticipants || event.maxCapacity || 100;
    if (dynamicRegisteredCount >= maxCap) {
      return { success: false, message: 'Event Full' };
    }

    // 6. Create Registration Record (Section 52: Uses event_id and student_id)
    const regNo = `${event.organization}-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const newReg: EventRegistration = {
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
      registeredAt: new Date().toISOString(),
      status: 'CONFIRMED',
      attendanceStatus: 'Pending',
      volunteerHoursCredited: event.volunteerHours,
    };

    setRegistrations((prev) => {
      const updated = [newReg, ...prev];
      saveRegistrations(updated);
      return updated;
    });

    // Increment registered count
    setEvents((prev) =>
      prev.map((e) => (e.id === event.id ? { ...e, registeredCount: dynamicRegisteredCount + 1 } : e))
    );

    logAudit('EVENT_REGISTRATION', event.title, `Registered with ID ${regNo}.`);
    addToast('success', 'Registration Confirmed!', `You are enrolled in "${event.title}". Pass #${regNo}`);

    return { success: true, message: 'Registration confirmed!', regNo, registration: newReg };
  };

  const cancelRegistration = (registrationId: string) => {
    const reg = registrations.find((r) => r.id === registrationId);
    if (!reg) return;

    setRegistrations((prev) => {
      const updated = prev.map((r) => (r.id === registrationId ? { ...r, status: 'CANCELLED' as const } : r));
      saveRegistrations(updated);
      return updated;
    });
    setEvents((prev) =>
      prev.map((e) =>
        e.id === reg.eventId ? { ...e, registeredCount: Math.max(0, (e.registeredCount || 1) - 1) } : e
      )
    );

    logAudit('REGISTRATION_CANCELLED', reg.eventTitle, `Cancelled pass #${reg.registrationNo}.`);
    addToast('info', 'Registration Cancelled', `Your pass #${reg.registrationNo} has been withdrawn.`);
  };

  // 3. ATTENDANCE OPERATIONS
  const markAttendanceQR = (
    eventId: string,
    qrCode: string
  ): { success: boolean; message: string; hours?: number } => {
    const event = events.find((e) => e.id === eventId);
    if (!event) {
      return { success: false, message: 'Invalid or expired event QR code.' };
    }

    const reg = registrations.find(
      (r) => r.eventId === eventId && r.studentId === currentUser.id
    );

    if (!reg) {
      return {
        success: false,
        message: 'You must be registered for this event before scanning attendance.',
      };
    }

    if (reg.attendanceStatus === 'Present') {
      return {
        success: false,
        message: 'Attendance already recorded for this session.',
      };
    }

    const checkInTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    // Update registration
    setRegistrations((prev) =>
      prev.map((r) =>
        r.id === reg.id
          ? {
              ...r,
              status: 'ATTENDED',
              attendanceStatus: 'Present',
              checkInTime: `${new Date().toISOString().split('T')[0]} ${checkInTime}`,
              attendanceMethod: 'QR',
            }
          : r
      )
    );

    // Add attendance record
    const newAtt: AttendanceRecord = {
      id: `att-${Date.now()}`,
      eventId: event.id,
      eventTitle: event.title,
      organization: event.organization,
      date: new Date().toISOString().split('T')[0],
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentEnrollment: currentUser.enrollmentNo,
      branch: currentUser.branch || 'CSE',
      year: currentUser.year || '3rd Year',
      status: 'Present',
      checkInTime,
      method: 'QR',
      hoursAwarded: event.volunteerHours,
    };
    setAttendanceRecords((prev) => [newAtt, ...prev]);

    // Update event attended count
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, attendedCount: e.attendedCount + 1 } : e))
    );

    logAudit('QR_ATTENDANCE_MARKED', event.title, `QR check-in at ${checkInTime} by ${currentUser.name}.`);
    addToast(
      'success',
      'Attendance Verified!',
      `Checked in to "${event.title}". +${event.volunteerHours} Volunteer Hours awarded.`
    );

    return {
      success: true,
      message: `Checked in successfully! +${event.volunteerHours} Volunteer Hours earned.`,
      hours: event.volunteerHours,
    };
  };

  const markAttendanceManual = (
    eventId: string,
    studentId: string,
    status: 'Present' | 'Absent'
  ) => {
    const event = events.find((e) => e.id === eventId);
    if (!event) return;

    const targetStudent = students.find((s) => s.id === studentId) || {
      id: studentId,
      name: 'Student',
      enrollmentNo: 'ENROLL-TEMP',
      branch: 'CSE',
      year: '3rd Year',
    };

    const checkInTime =
      status === 'Present'
        ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        : undefined;

    setAttendanceRecords((prev) => {
      const existing = prev.find((a) => a.eventId === eventId && a.studentId === studentId);
      if (existing) {
        return prev.map((a) =>
          a.id === existing.id
            ? {
                ...a,
                status,
                checkInTime,
                method: 'Manual',
                hoursAwarded: status === 'Present' ? event.volunteerHours : 0,
              }
            : a
        );
      }
      return [
        {
          id: `att-${Date.now()}`,
          eventId: event.id,
          eventTitle: event.title,
          organization: event.organization,
          date: new Date().toISOString().split('T')[0],
          studentId,
          studentName: targetStudent.name,
          studentEnrollment: targetStudent.enrollmentNo,
          branch: targetStudent.branch,
          year: targetStudent.year,
          status,
          checkInTime,
          method: 'Manual',
          hoursAwarded: status === 'Present' ? event.volunteerHours : 0,
        },
        ...prev,
      ];
    });

    logAudit('MANUAL_ATTENDANCE_UPDATE', event.title, `Marked ${targetStudent.name} as ${status}.`);
    addToast('info', 'Roster Updated', `${targetStudent.name} attendance marked as ${status}.`);
  };

  // 4. CERTIFICATE OPERATIONS
  const issueCertificate = (eventId: string, studentId: string) => {
    const event = events.find((e) => e.id === eventId);
    const targetStudent = students.find((s) => s.id === studentId);
    if (!event || !targetStudent) return;

    const certId = `${event.organization}-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const newCert: DigitalCertificate = {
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
      issueDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
      hoursAwarded: event.volunteerHours,
      coordinatorName: event.coordinator.name,
      coordinatorTitle: event.coordinator.designation,
      collegeName: 'Apex Institute of Technology & Management (University Campus)',
      status: 'VALID',
      qrHash: Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2),
    };

    setCertificates((prev) => [newCert, ...prev]);
    logAudit('CERTIFICATE_ISSUED', `${certId} for ${targetStudent.name}`, `Issued for ${event.title}.`);
    addToast('success', 'Certificate Issued', `Certificate #${certId} generated for ${targetStudent.name}.`);
  };

  const revokeCertificate = (certificateId: string, reason: string) => {
    setCertificates((prev) =>
      prev.map((c) =>
        c.certificateId === certificateId
          ? { ...c, status: 'REVOKED', revocationReason: reason }
          : c
      )
    );
    logAudit('CERTIFICATE_REVOKED', certificateId, `Reason: ${reason}`);
    addToast('warning', 'Certificate Revoked', `Certificate #${certificateId} marked as REVOKED.`);
  };

  const verifyCertificateById = (certId: string): DigitalCertificate | null => {
    const cleanId = certId.trim().toUpperCase();
    return certificates.find((c) => c.certificateId.toUpperCase() === cleanId) || null;
  };

  // 5. STUDENT OPERATIONS
  const toggleStudentStatus = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId
          ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' }
          : s
      )
    );
    addToast('info', 'Student Status Changed', 'Account status updated.');
  };

  // 6. NOTIFICATIONS
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast('info', 'Notifications Cleared', 'All notifications marked as read.');
  };

  return (
    <AppContext.Provider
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
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
