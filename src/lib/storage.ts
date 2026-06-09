import type { HelpRequest, Volunteer } from '@/types';

const VOLUNTEERS_KEY = 'voh_volunteers';
const REQUESTS_KEY = 'voh_requests';
const SESSION_KEY = 'voh_session';

export function getVolunteers(): Volunteer[] {
  try {
    const data = localStorage.getItem(VOLUNTEERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveVolunteer(volunteer: Volunteer): void {
  const volunteers = getVolunteers();
  const existing = volunteers.findIndex((v) => v.id === volunteer.id);
  if (existing >= 0) {
    volunteers[existing] = volunteer;
  } else {
    volunteers.push(volunteer);
  }
  localStorage.setItem(VOLUNTEERS_KEY, JSON.stringify(volunteers));
}

export function findVolunteerByEmail(email: string): Volunteer | null {
  const volunteers = getVolunteers();
  return volunteers.find((v) => v.email.toLowerCase() === email.toLowerCase()) || null;
}

export function getHelpRequests(): HelpRequest[] {
  try {
    const data = localStorage.getItem(REQUESTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveHelpRequest(request: HelpRequest): void {
  const requests = getHelpRequests();
  requests.unshift(request);
  localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
}

export function getRequestsByVolunteer(volunteerId: string): HelpRequest[] {
  return getHelpRequests().filter((r) => r.volunteerId === volunteerId);
}

export function getSession(): Volunteer | null {
  try {
    const data = sessionStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setSession(volunteer: Volunteer): void {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(volunteer));
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}
