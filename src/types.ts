export type AccountStatus = 'PENDING_VERIFICATION' | 'ACTIVE' | 'SUSPENDED';

export type OtpPurpose = 'EMAIL_VERIFICATION' | 'LOGIN' | 'PASSWORD_RESET';

export type StudentOrganization = 'NCC' | 'NSS' | 'None';

export type OrganizationType = 'NCC' | 'NSS';

export type UserRole = 'STUDENT' | 'NCC_OFFICER' | 'NSS_OFFICER' | 'NCC_COORDINATOR' | 'NSS_COORDINATOR' | 'ADMIN';

export interface OfficerProfileRecord {
  id: string;
  user_id: string;
  employee_id: string;
  designation: string;
  department: string;
  organization: OrganizationType;
  profile_photo?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentUserRecord {
  id: string;
  full_name: string;
  email: string;
  mobile: string;
  role: UserRole;
  enrollment_number: string;
  date_of_birth: string;
  gender: string;
  profile_photo?: string;
  course: string;
  branch: string;
  year: string;
  semester: string;
  section: string;
  organization: StudentOrganization;
  membership_id?: string;
  password_hash: string;
  email_verified: boolean;
  account_status: AccountStatus;
  created_at: string;
  updated_at: string;
  last_login?: string;
  officer_profile?: OfficerProfileRecord;
}

export interface AuthUserRecord {
  id: string;
  full_name: string;
  email: string;
  mobile: string;
  role: UserRole;
  password_hash: string;
  email_verified: boolean;
  account_status: AccountStatus;
  created_at: string;
  updated_at: string;
  last_login?: string;
  // Student optional fields
  enrollment_number?: string;
  date_of_birth?: string;
  gender?: string;
  profile_photo?: string;
  course?: string;
  branch?: string;
  year?: string;
  semester?: string;
  section?: string;
  organization?: StudentOrganization;
  membership_id?: string;
  // Officer profile
  officer_profile?: OfficerProfileRecord;
}

export interface EmailOtpRecord {
  id: string;
  user_id: string;
  email: string;
  otp_hash: string;
  purpose: OtpPurpose;
  expires_at: string;
  attempt_count: number;
  is_verified: boolean;
  created_at: string;
}

export type EventType =
  | 'TRAINING'
  | 'CAMP'
  | 'AWARENESS'
  | 'COMMUNITY_SERVICE'
  | 'WORKSHOP'
  | 'OTHER';

export type EventEligibility = 'ALL_STUDENTS' | 'NCC_ONLY' | 'NSS_ONLY' | string;

export type EventStatus =
  | 'DRAFT'
  | 'PUBLISHED'
  | 'ONGOING'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'Draft'
  | 'Upcoming'
  | 'Ongoing'
  | 'Completed'
  | 'Cancelled';

export type AttendanceStatus = 'Present' | 'Absent' | 'Pending';

export type AttendanceMethod = 'QR' | 'Manual';

export type CertificateStatus = 'VALID' | 'PENDING' | 'REVOKED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  enrollmentNo?: string;
  phone?: string;
  branch?: string;
  year?: string;
  section?: string;
  organization?: OrganizationType | 'BOTH';
  unit?: string;
  avatar?: string;
  officerProfile?: OfficerProfileRecord;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  organization: OrganizationType;
  eventType?: EventType;
  venue: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  registrationDeadline: string;
  maxParticipants?: number;
  eligibility: EventEligibility;
  volunteerHours: number;
  certificateEnabled: boolean;
  status: EventStatus;
  createdBy?: string;
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;
  cancelledAt?: string;

  // Compatibility & UI fields
  category?: string;
  highlights?: string[];
  bannerImage?: string;
  maxCapacity?: number;
  registeredCount?: number;
  attendedCount?: number;
  coordinator?: {
    id: string;
    name: string;
    designation: string;
    unit: string;
    email: string;
  };
}

export interface ActivityEvent extends Event {
  category: string;
  highlights: string[];
  bannerImage: string;
  maxCapacity: number;
  registeredCount: number;
  attendedCount: number;
  coordinator: {
    id: string;
    name: string;
    designation: string;
    unit: string;
    email: string;
  };
}

export interface EventRegistration {
  id: string;
  registrationNo: string;
  eventId: string;
  event_id?: string;
  eventTitle: string;
  organization: OrganizationType;
  studentId: string;
  student_id?: string;
  studentName: string;
  studentEnrollment: string;
  studentEmail: string;
  studentBranch: string;
  studentYear: string;
  studentCourse?: string;
  course?: string;
  branch?: string;
  year?: string;
  enrollmentNo?: string;
  registrationNumber?: string;
  registeredAt: string;
  status: 'CONFIRMED' | 'CANCELLED' | 'ATTENDED';
  attendanceStatus: AttendanceStatus;
  checkInTime?: string;
  attendanceMethod?: AttendanceMethod;
  volunteerHoursCredited: number;
}

export interface AttendanceRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  organization: OrganizationType;
  date: string;
  studentId: string;
  studentName: string;
  studentEnrollment: string;
  branch: string;
  year: string;
  status: AttendanceStatus;
  checkInTime?: string;
  method?: AttendanceMethod;
  hoursAwarded: number;
}

export interface VolunteerRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  organization: OrganizationType;
  date: string;
  hours: number;
  status: 'Completed' | 'Approved' | 'Pending';
  verifiedBy: string;
}

export interface DigitalCertificate {
  id: string;
  certificateId: string;
  eventId: string;
  eventTitle: string;
  organization: OrganizationType;
  studentId: string;
  studentName: string;
  studentEnrollment: string;
  studentBranch: string;
  date: string;
  issueDate: string;
  hoursAwarded: number;
  coordinatorName: string;
  coordinatorTitle: string;
  collegeName: string;
  status: CertificateStatus;
  revocationReason?: string;
  qrHash: string;
}

export interface VerifiedCertificate {
  id: string;
  certificateId: string;
  studentName: string;
  studentEnrollment: string;
  studentDepartment: string;
  studentBatch: string;
  activityTitle: string;
  organization: OrganizationType;
  activityCategory: string;
  activityDate: string;
  issueDate: string;
  volunteerHours: number;
  leadOfficer: string;
  leadOfficerDesignation: string;
  status: 'VALID' | 'PENDING' | 'REVOKED';
  verificationCode: string;
  sealAuthority: string;
}

export type StudentUser = StudentRecord;


export interface StudentRecord {
  id: string;
  name: string;
  enrollmentNo: string;
  email: string;
  phone: string;
  branch: string;
  year: string;
  section: string;
  organization: OrganizationType | 'BOTH';
  unit: string;
  registeredEventsCount: number;
  attendedEventsCount: number;
  volunteerHours: number;
  certificatesCount: number;
  attendanceRate?: number;
  avatar?: string;
  status: 'Active' | 'Inactive';
  joinedDate: string;
}


export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  target: string;
  details: string;
  ipAddress: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'event' | 'attendance' | 'certificate' | 'system';
  targetRole?: UserRole | 'ALL';
}
