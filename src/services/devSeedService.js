import { initialEvents, initialRegistrations } from "../data/mockData";
import { EVENTS_STORAGE_KEY, REGISTRATIONS_STORAGE_KEY, normalizeStatus } from "./eventService";
export function seedDevelopmentDemoData(overwrite = false) {
  const existingRaw = localStorage.getItem(EVENTS_STORAGE_KEY);
  if (existingRaw && !overwrite) {
    try {
      const parsed = JSON.parse(existingRaw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return {
          eventsCount: parsed.length,
          registrationsCount: 0
        };
      }
    } catch {
    }
  }
  const sampleEvents = initialEvents.map((evt) => {
    const norm = normalizeStatus(evt.status);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    return {
      ...evt,
      maxParticipants: evt.maxCapacity || 100,
      maxCapacity: evt.maxCapacity || 100,
      status: norm === "PUBLISHED" ? "PUBLISHED" : norm,
      createdBy: evt.coordinator?.email || `${evt.organization.toLowerCase()}.officer@college.edu.in`,
      createdAt: evt.createdAt || now,
      updatedAt: now,
      publishedAt: norm === "PUBLISHED" ? evt.createdAt || now : void 0
    };
  });
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(sampleEvents));
  localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(initialRegistrations));
  return {
    eventsCount: sampleEvents.length,
    registrationsCount: initialRegistrations.length
  };
}
export function clearAllEventData() {
  localStorage.removeItem(EVENTS_STORAGE_KEY);
  localStorage.removeItem(REGISTRATIONS_STORAGE_KEY);
}
