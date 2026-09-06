import mongoose from 'mongoose';

// 1. User Schema
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['STUDENT', 'NCC_OFFICER', 'NSS_OFFICER', 'COORDINATOR', 'ADMIN'],
      default: 'STUDENT',
    },
    rollNo: { type: String, trim: true },
    department: { type: String, trim: true },
    phone: { type: String, trim: true },
    wing: { type: String, enum: ['NCC', 'NSS', 'BOTH', 'NONE'], default: 'NONE' },
    avatar: { type: String },
    volunteerHours: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// 2. Event Schema
const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    organization: { type: String, enum: ['NCC', 'NSS'], required: true },
    category: { type: String, required: true },
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'ONGOING', 'COMPLETED', 'CANCELLED'],
      default: 'PUBLISHED',
    },
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    venue: { type: String, required: true },
    maxCapacity: { type: Number, default: 100 },
    bannerUrl: { type: String },
    coordinatorName: { type: String },
    coordinatorContact: { type: String },
    eligibility: { type: String, default: 'All enrolled students' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// 3. Registration Schema
const registrationSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    rollNo: { type: String },
    department: { type: String },
    organization: { type: String, enum: ['NCC', 'NSS'], required: true },
    status: {
      type: String,
      enum: ['CONFIRMED', 'WAITLIST', 'CANCELLED'],
      default: 'CONFIRMED',
    },
    emergencyContact: { type: String },
    ticketQrCode: { type: String },
    registeredAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);
// Ensure one active registration per user per event
registrationSchema.index({ eventId: 1, userId: 1 }, { unique: true });

// 4. Attendance Schema
const attendanceSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    rollNo: { type: String },
    checkInTime: { type: Date, default: Date.now },
    checkInMethod: { type: String, enum: ['QR_SCAN', 'MANUAL'], default: 'QR_SCAN' },
    verifiedBy: { type: String, default: 'Coordinator' },
    status: { type: String, enum: ['PRESENT', 'ABSENT'], default: 'PRESENT' },
  },
  { timestamps: true }
);

// 5. Certificate Schema
const certificateSchema = new mongoose.Schema(
  {
    certificateNo: { type: String, required: true, unique: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    eventTitle: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    recipientName: { type: String, required: true },
    organization: { type: String, enum: ['NCC', 'NSS'], required: true },
    issueDate: { type: String, required: true },
    hoursCredited: { type: Number, default: 4 },
    status: { type: String, enum: ['ACTIVE', 'REVOKED'], default: 'ACTIVE' },
    revocationReason: { type: String },
    verificationQrHash: { type: String, required: true },
  },
  { timestamps: true }
);

// 6. Audit Log Schema
const auditLogSchema = new mongoose.Schema(
  {
    actorName: { type: String, required: true },
    actorRole: { type: String, required: true },
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String },
    details: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const Event = mongoose.models.Event || mongoose.model('Event', eventSchema);
export const Registration = mongoose.models.Registration || mongoose.model('Registration', registrationSchema);
export const Attendance = mongoose.models.Attendance || mongoose.model('Attendance', attendanceSchema);
export const Certificate = mongoose.models.Certificate || mongoose.model('Certificate', certificateSchema);
export const AuditLog = mongoose.models.AuditLog || mongoose.model('AuditLog', auditLogSchema);
