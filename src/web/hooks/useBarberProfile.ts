import { useState, useEffect } from 'react';
import type { BarberProfile } from '../types';

const PROFILE_KEY = 'visio_barber_profile';

export function useBarberProfile() {
  const [profile, setProfile] = useState<BarberProfile | null>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const saveProfile = (p: BarberProfile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    setProfile(p);
  };

  return { profile, saveProfile };
}
