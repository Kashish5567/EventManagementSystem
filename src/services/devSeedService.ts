/**
 * SEPARATE DEVELOPMENT SEED UTILITY (Section 50)
 *
 * NOTE: This utility is NOT automatically executed anywhere in production
 * or during normal application startup. It exists strictly for optional,
 * isolated developer/test workflows if sample data is explicitly requested.
 */

import { Event, EventRegistration, EventStatus } from '../types';
import { initialEvents, initialRegistrations } from '../data/mockData';
import { EVENTS_STORAGE_KEY, REGISTRATIONS_STORAGE_KEY, normalizeStatus } from './eventService';

/**
 * Manually seeds sample development events & registrations into localStorage.
 * WARNING: Must only be invoked explicitly by a developer test runner.
 */
export function seedDevelopmentDemoData(overwrite: boolean = false): {
  eventsCount: number;
  registrationsCount: number;
} {
  const existingRaw = localStorage.getItem(EVENTS_STORAGE_KEY);
  if (existingRaw && !overwrite) {
    try {
      const parsed = JSON.parse(existingRaw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return {
          eventsCount: parsed.length,
          registrationsCount: 0,
        };
      }
    } catch {
      // proceed with manual seed
    }
  }

  const sampleEvents: Event[] = initialEvents.map((evt) => {
    const norm = normalizeStatus(evt.status);
    const now = new Date().toISOString();
    return {
      ...evt,
      maxParticipants: evt.maxCapacity || 100,
      maxCapacity: evt.maxCapacity || 100,
      status: norm === 'PUBLISHED' ? 'PUBLISHED' : (norm as EventStatus),
      createdBy: evt.coordinator?.email || `${evt.organization.toLowerCase()}.officer@college.edu.in`,
      createdAt: evt.createdAt || now,
      updatedAt: now,
      publishedAt: norm === 'PUBLISHED' ? evt.createdAt || now : undefined,
    };
  });

  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(sampleEvents));
  localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(initialRegistrations));

  return {
    eventsCount: sampleEvents.length,
    registrationsCount: initialRegistrations.length,
  };
}

/**
 * Clears all event and registration data from localStorage.
 */
export function clearAllEventData(): void {
  localStorage.removeItem(EVENTS_STORAGE_KEY);
  localStorage.removeItem(REGISTRATIONS_STORAGE_KEY);
}
