export const EVENTS_STORAGE_KEY = "campus_seva_events_db_v1";
export const REGISTRATIONS_STORAGE_KEY = "campus_seva_registrations_db_v1";
export const ALLOWED_STATUS_TRANSITIONS = {
  DRAFT: ["PUBLISHED", "CANCELLED"],
  PUBLISHED: ["ONGOING", "CANCELLED"],
  ONGOING: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  // no further modification
  CANCELLED: []
  // no further modification
};
export function normalizeStatus(status) {
  const upper = String(status).toUpperCase();
  if (upper === "DRAFT") return "DRAFT";
  if (upper === "PUBLISHED" || upper === "UPCOMING") return "PUBLISHED";
  if (upper === "ONGOING") return "ONGOING";
  if (upper === "COMPLETED") return "COMPLETED";
  if (upper === "CANCELLED") return "CANCELLED";
  return "PUBLISHED";
}
export function canTransitionStatus(currentStatus, targetStatus) {
  const normCurrent = normalizeStatus(currentStatus);
  const normTarget = normalizeStatus(targetStatus);
  if (normCurrent === normTarget) {
    return { allowed: true };
  }
  if (normCurrent === "COMPLETED") {
    return { allowed: false, reason: "Completed events cannot be modified or transitioned to another status." };
  }
  if (normCurrent === "CANCELLED") {
    return { allowed: false, reason: "Cancelled events cannot be modified or transitioned to another status." };
  }
  const allowedList = ALLOWED_STATUS_TRANSITIONS[normCurrent] || [];
  if (!allowedList.includes(normTarget)) {
    return {
      allowed: false,
      reason: `Invalid status transition from ${normCurrent} to ${normTarget}. Allowed transitions: ${allowedList.join(", ")}.`
    };
  }
  return { allowed: true };
}
export function inferEventType(category, title) {
  const text = `${category || ""} ${title || ""}`.toUpperCase();
  if (text.includes("CAMP") || text.includes("CATC") || text.includes("RDC") || text.includes("ANNUAL")) return "CAMP";
  if (text.includes("DRILL") || text.includes("TRAINING") || text.includes("WEAPON") || text.includes("CADET")) return "TRAINING";
  if (text.includes("AWARENESS") || text.includes("DRIVE") || text.includes("CAMPAIGN") || text.includes("RALLY")) return "AWARENESS";
  if (text.includes("PLANTATION") || text.includes("BLOOD") || text.includes("CLEANLINESS") || text.includes("SERVICE") || text.includes("SWACCH")) return "COMMUNITY_SERVICE";
  if (text.includes("WORKSHOP") || text.includes("SEMINAR") || text.includes("SKILL")) return "WORKSHOP";
  return "OTHER";
}
export function getAllEvents() {
  try {
    const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((e) => !e.id?.startsWith("evt-ncc-") && !e.id?.startsWith("evt-nss-")).map((e) => ({
        ...e,
        maxParticipants: e.maxParticipants || e.maxCapacity || 100,
        maxCapacity: e.maxCapacity || e.maxParticipants || 100,
        registeredCount: e.registeredCount || 0,
        attendedCount: e.attendedCount || 0,
        eventType: e.eventType || inferEventType(e.category, e.title)
      }));
    }
    return [];
  } catch (err) {
    console.error("Error reading events from storage:", err);
    return [];
  }
}
export function saveEvents(events) {
  try {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
  } catch (err) {
    console.error("Error saving events to storage:", err);
  }
}
export function getEventById(id) {
  const events = getAllEvents();
  return events.find((e) => e.id === id);
}
export function getEventsByOrganization(organization) {
  const events = getAllEvents();
  return events.filter((e) => e.organization === organization);
}
export function getPublishedEvents() {
  const events = getAllEvents();
  return events.filter((e) => {
    const s = normalizeStatus(e.status);
    return s === "PUBLISHED" || s === "ONGOING" || s === "COMPLETED";
  });
}
export function getPublishedEventsByOrganization(organization) {
  const events = getEventsByOrganization(organization);
  return events.filter((e) => {
    const s = normalizeStatus(e.status);
    return s === "PUBLISHED" || s === "ONGOING" || s === "COMPLETED";
  });
}
export function generateEventId(org) {
  const randomPart = Math.random().toString(36).substring(2, 8);
  const timePart = Date.now().toString(36).slice(-4);
  return `event_${org.toLowerCase()}_${timePart}${randomPart}`;
}
export function createEvent(eventData) {
  const events = getAllEvents();
  const org = eventData.organization;
  const id = eventData.id || generateEventId(org);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const normStatus = normalizeStatus(eventData.status || "DRAFT");
  const maxP = Number(eventData.maxParticipants) || Number(eventData.maxCapacity) || 100;
  const newEvent = {
    ...eventData,
    id,
    title: eventData.title.trim(),
    description: eventData.description.trim(),
    organization: org,
    eventType: eventData.eventType || "COMMUNITY_SERVICE",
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
    eligibility: eventData.eligibility || "ALL_STUDENTS",
    volunteerHours: Number(eventData.volunteerHours) || 2,
    certificateEnabled: Boolean(eventData.certificateEnabled),
    status: normStatus === "PUBLISHED" ? "PUBLISHED" : normStatus,
    createdBy: eventData.createdBy || `${org.toLowerCase()}.officer@college.edu.in`,
    createdAt: now,
    updatedAt: now,
    publishedAt: normStatus === "PUBLISHED" ? now : void 0,
    bannerImage: eventData.bannerImage || (org === "NCC" ? "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80" : "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"),
    category: eventData.category || (org === "NCC" ? "National Defense & Drills" : "Community Service & Welfare"),
    highlights: eventData.highlights && eventData.highlights.length > 0 ? eventData.highlights : [
      `Verified activity credit of ${Number(eventData.volunteerHours) || 2} hours`,
      `Supervised by ${org === "NCC" ? "Associate NCC Officer (ANO)" : "NSS Programme Officer"}`,
      "Digital attendance and participation certificate upon completion"
    ],
    coordinator: eventData.coordinator || {
      id: `coord-${org.toLowerCase()}-01`,
      name: org === "NCC" ? "Lt. Col. Rajesh Sharma" : "Dr. Sunita Deshmukh",
      designation: org === "NCC" ? "Associate NCC Officer (ANO)" : "NSS Programme Officer",
      unit: org === "NCC" ? "1 MAH BN NCC" : "Unit-01 College Cell",
      email: `${org.toLowerCase()}.officer@college.edu.in`
    }
  };
  const updatedEvents = [newEvent, ...events];
  saveEvents(updatedEvents);
  return newEvent;
}
export function updateEvent(id, updates) {
  const events = getAllEvents();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null;
  const current = events[index];
  const currentNorm = normalizeStatus(current.status);
  if (currentNorm === "COMPLETED") {
    console.warn(`Event ${id} is COMPLETED and cannot be modified further.`);
    return null;
  }
  if (currentNorm === "CANCELLED") {
    console.warn(`Event ${id} is CANCELLED and cannot be modified further.`);
    return null;
  }
  let nextStatus = current.status;
  if (updates.status !== void 0) {
    const transitionCheck = canTransitionStatus(current.status, updates.status);
    if (!transitionCheck.allowed) {
      console.error(`Invalid status transition: ${transitionCheck.reason}`);
      return null;
    }
    nextStatus = normalizeStatus(updates.status);
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  let publishedAt = current.publishedAt;
  let cancelledAt = current.cancelledAt;
  if (nextStatus === "PUBLISHED" && !publishedAt) {
    publishedAt = now;
  }
  if (nextStatus === "CANCELLED" && !cancelledAt) {
    cancelledAt = now;
  }
  const maxP = updates.maxParticipants !== void 0 ? Number(updates.maxParticipants) : updates.maxCapacity !== void 0 ? Number(updates.maxCapacity) : current.maxParticipants;
  const updated = {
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
    updatedAt: now
  };
  events[index] = updated;
  saveEvents(events);
  return updated;
}
export function publishEvent(id) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  return updateEvent(id, {
    status: "PUBLISHED",
    publishedAt: now
  });
}
export function cancelEvent(id) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  return updateEvent(id, {
    status: "CANCELLED",
    cancelledAt: now
  });
}
export function deleteDraftEvent(id) {
  const events = getAllEvents();
  const target = events.find((e) => e.id === id);
  if (!target) return false;
  const norm = normalizeStatus(target.status);
  if (norm !== "DRAFT") {
    return false;
  }
  const filtered = events.filter((e) => e.id !== id);
  saveEvents(filtered);
  return true;
}
export function getAllRegistrations() {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((r) => !r.id?.startsWith("reg-mock-") && r.id !== "reg-001" && r.id !== "reg-002" && r.id !== "reg-003").map((r) => ({
        ...r,
        event_id: r.event_id || r.eventId,
        eventId: r.eventId || r.event_id
      }));
    }
    return [];
  } catch {
    return [];
  }
}
export function saveRegistrations(registrations) {
  try {
    localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(registrations));
  } catch (err) {
    console.error("Error saving registrations:", err);
  }
}
export function getEventRegistrationCount(eventId) {
  const registrations = getAllRegistrations();
  return registrations.filter(
    (r) => (r.eventId === eventId || r.event_id === eventId) && r.status === "CONFIRMED"
  ).length;
}
export function getEventAvailableSeats(eventId) {
  const event = getEventById(eventId);
  if (!event) return 0;
  const maxCap = event.maxParticipants || event.maxCapacity || 100;
  const registered = getEventRegistrationCount(eventId);
  return Math.max(0, maxCap - registered);
}
export function checkEventEligibility(eligibility, studentOrg) {
  if (!eligibility) return { isEligible: true };
  const raw = eligibility.toUpperCase().trim();
  const isNccOnly = raw === "NCC_ONLY" || raw === "NCC ONLY" || raw.includes("NCC") && !raw.includes("NSS") && !raw.includes("ALL");
  const isNssOnly = raw === "NSS_ONLY" || raw === "NSS ONLY" || raw.includes("NSS") && !raw.includes("NCC") && !raw.includes("ALL");
  const normStudentOrg = (studentOrg || "").toUpperCase().trim();
  if (isNccOnly) {
    const allowed = normStudentOrg === "NCC" || normStudentOrg === "BOTH";
    return {
      isEligible: allowed,
      message: allowed ? void 0 : "This event is only open to NCC Cadets."
    };
  }
  if (isNssOnly) {
    const allowed = normStudentOrg === "NSS" || normStudentOrg === "BOTH";
    return {
      isEligible: allowed,
      message: allowed ? void 0 : "This event is only open to NSS Volunteers."
    };
  }
  return { isEligible: true };
}
export function isRegistrationDeadlinePassed(registrationDeadline) {
  if (!registrationDeadline) return false;
  try {
    const deadlineDate = new Date(registrationDeadline);
    if (isNaN(deadlineDate.getTime())) return false;
    deadlineDate.setHours(23, 59, 59, 999);
    return Date.now() > deadlineDate.getTime();
  } catch {
    return false;
  }
}
export function getEventRegistrations(eventId) {
  const registrations = getAllRegistrations();
  return registrations.filter((r) => r.eventId === eventId || r.event_id === eventId);
}
