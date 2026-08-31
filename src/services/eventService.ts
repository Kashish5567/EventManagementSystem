import { Event, EventType, EventStatus, OrganizationType, EventRegistration } from '../types';

export const EVENTS_STORAGE_KEY = 'campus_seva_events_db_v1';
export const REGISTRATIONS_STORAGE_KEY = 'campus_seva_registrations_db_v1';

// 46. STATUS TRANSITIONS: Allowed states
export type AllowedEventStatus = 'DRAFT' | 'PUBLISHED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';

// Allowed transitions definition (Section 46)
export const ALLOWED_STATUS_TRANSITIONS: Record<AllowedEventStatus, AllowedEventStatus[]> = {
  DRAFT: ['PUBLISHED', 'CANCELLED'],
  PUBLISHED: ['ONGOING', 'CANCELLED'],
  ONGOING: ['COMPLETED', 'CANCELLED'],
  COMPLETED: [], // no further modification
  CANCELLED: [], // no further modification
};

// Normalize status helper for consistent comparison
export function normalizeStatus(status: EventStatus): AllowedEventStatus {
  const upper = String(status).toUpperCase();
  if (upper === 'DRAFT') return 'DRAFT';
  if (upper === 'PUBLISHED' || upper === 'UPCOMING') return 'PUBLISHED';
  if (upper === 'ONGOING') return 'ONGOING';
  if (upper === 'COMPLETED') return 'COMPLETED';
  if (upper === 'CANCELLED') return 'CANCELLED';
  return 'PUBLISHED';
}

// Check whether a status transition is permitted (Section 46)
export function canTransitionStatus(
  currentStatus: EventStatus,
  targetStatus: EventStatus
): { allowed: boolean; reason?: string } {
  const normCurrent = normalizeStatus(currentStatus);
  const normTarget = normalizeStatus(targetStatus);

  if (normCurrent === normTarget) {
    return { allowed: true };
  }

  if (normCurrent === 'COMPLETED') {
    return { allowed: false, reason: 'Completed events cannot be modified or transitioned to another status.' };
  }

  if (normCurrent === 'CANCELLED') {
    return { allowed: false, reason: 'Cancelled events cannot be modified or transitioned to another status.' };
  }

  const allowedList = ALLOWED_STATUS_TRANSITIONS[normCurrent] || [];
  if (!allowedList.includes(normTarget)) {
    return {
      allowed: false,
      reason: `Invalid status transition from ${normCurrent} to ${normTarget}. Allowed transitions: ${allowedList.join(', ')}.`,
    };
  }

  return { allowed: true };
}

// Convert category to EventType
export function inferEventType(category?: string, title?: string): EventType {
  const text = `${category || ''} ${title || ''}`.toUpperCase();
  if (text.includes('CAMP') || text.includes('CATC') || text.includes('RDC') || text.includes('ANNUAL')) return 'CAMP';
  if (text.includes('DRILL') || text.includes('TRAINING') || text.includes('WEAPON') || text.includes('CADET')) return 'TRAINING';
  if (text.includes('AWARENESS') || text.includes('DRIVE') || text.includes('CAMPAIGN') || text.includes('RALLY')) return 'AWARENESS';
  if (text.includes('PLANTATION') || text.includes('BLOOD') || text.includes('CLEANLINESS') || text.includes('SERVICE') || text.includes('SWACCH')) return 'COMMUNITY_SERVICE';
  if (text.includes('WORKSHOP') || text.includes('SEMINAR') || text.includes('SKILL')) return 'WORKSHOP';
  return 'OTHER';
}

// Helper to load raw events from localStorage (Section 49: NO FAKE DATA AUTO-SEEDING)
export function getAllEvents(): Event[] {
  try {
    const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) {
      // 49. Do not add fake events automatically. Starts empty for real UI demo creation.
      return [];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      // Exclude legacy mock seeds if any were previously saved
      return parsed
        .filter((e: any) => !e.id?.startsWith('evt-ncc-') && !e.id?.startsWith('evt-nss-'))
        .map((e: any) => ({
          ...e,
          maxParticipants: e.maxParticipants || e.maxCapacity || 100,
          maxCapacity: e.maxCapacity || e.maxParticipants || 100,
          registeredCount: e.registeredCount || 0,
          attendedCount: e.attendedCount || 0,
          eventType: e.eventType || inferEventType(e.category, e.title),
        }));
    }
    return [];
  } catch (err) {
    console.error('Error reading events from storage:', err);
    return [];
  }
}

// Helper to save events to localStorage
export function saveEvents(events: Event[]): void {
  try {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
  } catch (err) {
    console.error('Error saving events to storage:', err);
  }
}

// Get single event by ID
export function getEventById(id: string): Event | undefined {
  const events = getAllEvents();
  return events.find((e) => e.id === id);
}

// Get events by Organization (Strict Isolation)
export function getEventsByOrganization(organization: OrganizationType): Event[] {
  const events = getAllEvents();
  return events.filter((e) => e.organization === organization);
}

// Get published events (for students and public catalog)
export function getPublishedEvents(): Event[] {
  const events = getAllEvents();
  return events.filter((e) => {
    const s = normalizeStatus(e.status);
    return s === 'PUBLISHED' || s === 'ONGOING' || s === 'COMPLETED';
  });
}

// Get published events by organization
export function getPublishedEventsByOrganization(organization: OrganizationType): Event[] {
  const events = getEventsByOrganization(organization);
  return events.filter((e) => {
    const s = normalizeStatus(e.status);
    return s === 'PUBLISHED' || s === 'ONGOING' || s === 'COMPLETED';
  });
}

// Helper to generate a stable, unique event ID
export function generateEventId(org: OrganizationType): string {
  const randomPart = Math.random().toString(36).substring(2, 8);
  const timePart = Date.now().toString(36).slice(-4);
  return `event_${org.toLowerCase()}_${timePart}${randomPart}`;
}

// Create Event (Draft or Published)
export function createEvent(
  eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt'> & {
    id?: string;
    highlights?: string[];
    bannerImage?: string;
    category?: string;
  }
): Event {
  const events = getAllEvents();
  const org = eventData.organization;
  const id = eventData.id || generateEventId(org);
  const now = new Date().toISOString();

  const normStatus = normalizeStatus(eventData.status || 'DRAFT');
  const maxP = Number(eventData.maxParticipants) || Number(eventData.maxCapacity) || 100;

  const newEvent: Event = {
    ...eventData,
    id,
    title: eventData.title.trim(),
    description: eventData.description.trim(),
    organization: org,
    eventType: eventData.eventType || 'COMMUNITY_SERVICE',
    venue: eventData.venue.trim(),
    startDate: eventData.startDate,
    startTime: eventData.startTime,
    endDate: eventData.endDate || eventData.startDate,
    endTime: eventData.endTime,
    registrationDeadline: eventData.registrationDeadline || eventData.startDate,
    maxParticipants: maxP,
    maxCapacity: maxP,
    registeredCount: 0,
    attendedCount: 0,
    eligibility: eventData.eligibility || 'ALL_STUDENTS',
    volunteerHours: Number(eventData.volunteerHours) || 2,
    certificateEnabled: Boolean(eventData.certificateEnabled),
    status: normStatus === 'PUBLISHED' ? 'PUBLISHED' : (normStatus as EventStatus),
    createdBy: eventData.createdBy || `${org.toLowerCase()}.officer@college.edu.in`,
    createdAt: now,
    updatedAt: now,
    publishedAt: normStatus === 'PUBLISHED' ? now : undefined,
    bannerImage:
      eventData.bannerImage ||
      (org === 'NCC'
        ? 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80'
        : 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'),
    category: eventData.category || (org === 'NCC' ? 'National Defense & Drills' : 'Community Service & Welfare'),
    highlights:
      eventData.highlights && eventData.highlights.length > 0
        ? eventData.highlights
        : [
            `Verified activity credit of ${Number(eventData.volunteerHours) || 2} hours`,
            `Supervised by ${org === 'NCC' ? 'Associate NCC Officer (ANO)' : 'NSS Programme Officer'}`,
            'Digital attendance and participation certificate upon completion',
          ],
    coordinator: eventData.coordinator || {
      id: `coord-${org.toLowerCase()}-01`,
      name: org === 'NCC' ? 'Lt. Col. Rajesh Sharma' : 'Dr. Sunita Deshmukh',
      designation: org === 'NCC' ? 'Associate NCC Officer (ANO)' : 'NSS Programme Officer',
      unit: org === 'NCC' ? '1 MAH BN NCC' : 'Unit-01 College Cell',
      email: `${org.toLowerCase()}.officer@college.edu.in`,
    },
  };

  const updatedEvents = [newEvent, ...events];
  saveEvents(updatedEvents);
  return newEvent;
}

// Update existing event (Section 46: Status Transitions & Section 48: Audit Info)
export function updateEvent(id: string, updates: Partial<Event>): Event | null {
  const events = getAllEvents();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null;

  const current = events[index];
  const currentNorm = normalizeStatus(current.status);

  // 46. STATUS TRANSITIONS: COMPLETED & CANCELLED -> no further modification
  if (currentNorm === 'COMPLETED') {
    console.warn(`Event ${id} is COMPLETED and cannot be modified further.`);
    return null;
  }
  if (currentNorm === 'CANCELLED') {
    console.warn(`Event ${id} is CANCELLED and cannot be modified further.`);
    return null;
  }

  // 46. Validate status transition if status is being updated
  let nextStatus = current.status;
  if (updates.status !== undefined) {
    const transitionCheck = canTransitionStatus(current.status, updates.status);
    if (!transitionCheck.allowed) {
      console.error(`Invalid status transition: ${transitionCheck.reason}`);
      return null;
    }
    nextStatus = normalizeStatus(updates.status) as EventStatus;
  }

  // 48. AUDIT INFORMATION: ISO timestamps
  const now = new Date().toISOString();
  let publishedAt = current.publishedAt;
  let cancelledAt = current.cancelledAt;

  if (nextStatus === 'PUBLISHED' && !publishedAt) {
    publishedAt = now;
  }
  if (nextStatus === 'CANCELLED' && !cancelledAt) {
    cancelledAt = now;
  }

  const maxP = updates.maxParticipants !== undefined
    ? Number(updates.maxParticipants)
    : updates.maxCapacity !== undefined
    ? Number(updates.maxCapacity)
    : current.maxParticipants;

  const updated: Event = {
    ...current,
    ...updates,
    id: current.id,
    organization: current.organization,
    createdBy: current.createdBy,
    createdAt: current.createdAt,
    maxParticipants: maxP,
    maxCapacity: maxP,
    status: nextStatus,
    publishedAt,
    cancelledAt,
    updatedAt: now,
  };

  events[index] = updated;
  saveEvents(events);
  return updated;
}

// Publish an event (DRAFT -> PUBLISHED)
export function publishEvent(id: string): Event | null {
  const now = new Date().toISOString();
  return updateEvent(id, {
    status: 'PUBLISHED',
    publishedAt: now,
  });
}

// Cancel an event (DRAFT/PUBLISHED/ONGOING -> CANCELLED)
export function cancelEvent(id: string): Event | null {
  const now = new Date().toISOString();
  return updateEvent(id, {
    status: 'CANCELLED',
    cancelledAt: now,
  });
}

// Delete a draft event (only draft events can be deleted)
export function deleteDraftEvent(id: string): boolean {
  const events = getAllEvents();
  const target = events.find((e) => e.id === id);
  if (!target) return false;

  const norm = normalizeStatus(target.status);
  if (norm !== 'DRAFT') {
    // Only draft events can be deleted permanently
    return false;
  }

  const filtered = events.filter((e) => e.id !== id);
  saveEvents(filtered);
  return true;
}

// Helper to get registrations table from localStorage (Section 49 & 52)
export function getAllRegistrations(): EventRegistration[] {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      // Exclude legacy mock registrations
      return parsed
        .filter((r: any) => !r.id?.startsWith('reg-mock-') && r.id !== 'reg-001' && r.id !== 'reg-002' && r.id !== 'reg-003')
        .map((r: any) => ({
          ...r,
          event_id: r.event_id || r.eventId,
          eventId: r.eventId || r.event_id,
        }));
    }
    return [];
  } catch {
    return [];
  }
}

export function saveRegistrations(registrations: EventRegistration[]): void {
  try {
    localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(registrations));
  } catch (err) {
    console.error('Error saving registrations:', err);
  }
}

// Get registration count for an event (Section 52: Supports event_id and eventId)
export function getEventRegistrationCount(eventId: string): number {
  const registrations = getAllRegistrations();
  return registrations.filter(
    (r) => (r.eventId === eventId || (r as any).event_id === eventId) && r.status === 'CONFIRMED'
  ).length;
}

// Get dynamic available seats for an event
export function getEventAvailableSeats(eventId: string): number {
  const event = getEventById(eventId);
  if (!event) return 0;
  const maxCap = event.maxParticipants || event.maxCapacity || 100;
  const registered = getEventRegistrationCount(eventId);
  return Math.max(0, maxCap - registered);
}

// Helper to check event eligibility against student organization
export function checkEventEligibility(
  eligibility?: string,
  studentOrg?: string
): { isEligible: boolean; message?: string } {
  if (!eligibility) return { isEligible: true };
  const raw = eligibility.toUpperCase().trim();
  const isNccOnly =
    raw === 'NCC_ONLY' ||
    raw === 'NCC ONLY' ||
    (raw.includes('NCC') && !raw.includes('NSS') && !raw.includes('ALL'));
  const isNssOnly =
    raw === 'NSS_ONLY' ||
    raw === 'NSS ONLY' ||
    (raw.includes('NSS') && !raw.includes('NCC') && !raw.includes('ALL'));

  const normStudentOrg = (studentOrg || '').toUpperCase().trim();

  if (isNccOnly) {
    const allowed = normStudentOrg === 'NCC' || normStudentOrg === 'BOTH';
    return {
      isEligible: allowed,
      message: allowed ? undefined : 'This event is only open to NCC Cadets.',
    };
  }

  if (isNssOnly) {
    const allowed = normStudentOrg === 'NSS' || normStudentOrg === 'BOTH';
    return {
      isEligible: allowed,
      message: allowed ? undefined : 'This event is only open to NSS Volunteers.',
    };
  }

  // ALL_STUDENTS or open to any
  return { isEligible: true };
}

// Helper to check if registration deadline has passed
export function isRegistrationDeadlinePassed(registrationDeadline?: string): boolean {
  if (!registrationDeadline) return false;
  try {
    const deadlineDate = new Date(registrationDeadline);
    if (isNaN(deadlineDate.getTime())) return false;
    // Treats deadline as end of that calendar day 23:59:59.999
    deadlineDate.setHours(23, 59, 59, 999);
    return Date.now() > deadlineDate.getTime();
  } catch {
    return false;
  }
}

// Get list of registered students for an event (Section 52: Supports event_id and eventId)
export function getEventRegistrations(eventId: string): EventRegistration[] {
  const registrations = getAllRegistrations();
  return registrations.filter((r) => r.eventId === eventId || (r as any).event_id === eventId);
}
