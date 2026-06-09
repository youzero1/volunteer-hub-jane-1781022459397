import { useState, useEffect } from 'react';
import type { Volunteer, AuthState } from '@/types';
import { getSession, setSession, clearSession, saveVolunteer, findVolunteerByEmail, generateId } from '@/lib/storage';

export function useAuth(): {
  authState: AuthState;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (data: { fullName: string; email: string; phone: string; city: string; password: string }) => { success: boolean; error?: string };
  logout: () => void;
} {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    volunteer: null,
  });

  useEffect(() => {
    const session = getSession();
    if (session) {
      setAuthState({ isLoggedIn: true, volunteer: session });
    }
  }, []);

  function login(email: string, _password: string): { success: boolean; error?: string } {
    const volunteer = findVolunteerByEmail(email);
    if (!volunteer) {
      return { success: false, error: 'No account found with this email. Please register first.' };
    }
    setSession(volunteer);
    setAuthState({ isLoggedIn: true, volunteer });
    return { success: true };
  }

  function register(data: { fullName: string; email: string; phone: string; city: string; password: string }): { success: boolean; error?: string } {
    const existing = findVolunteerByEmail(data.email);
    if (existing) {
      return { success: false, error: 'An account with this email already exists. Please log in.' };
    }
    const newVolunteer: Volunteer = {
      id: generateId(),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      city: data.city,
      joinedAt: new Date().toISOString(),
    };
    saveVolunteer(newVolunteer);
    setSession(newVolunteer);
    setAuthState({ isLoggedIn: true, volunteer: newVolunteer });
    return { success: true };
  }

  function logout(): void {
    clearSession();
    setAuthState({ isLoggedIn: false, volunteer: null });
  }

  return { authState, login, register, logout };
}
