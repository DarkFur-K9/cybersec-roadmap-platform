'use client';

import { useEffect, useState } from 'react';
import { UserResourceProgress } from './types';

const STORAGE_KEY = 'cybersec-os-resource-progress-v1';

const DEFAULT_STATE: UserResourceProgress = {
  status: 'not_started',
  bookmarked: false,
  notes: '',
};

export function useResourceProgress() {
  const [map, setMap] = useState<Record<string, UserResourceProgress>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setMap(JSON.parse(raw));
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setLoaded(true);
    }
  }, []);

  function persist(next: Record<string, UserResourceProgress>) {
    setMap(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }

  function getState(resourceId: string): UserResourceProgress {
    return map[resourceId] ?? DEFAULT_STATE;
  }

  function updateResource(resourceId: string, patch: Partial<UserResourceProgress>) {
    const prev = getState(resourceId);
    const next = {
      ...map,
      [resourceId]: {
        ...prev,
        ...patch,
      },
    };
    persist(next);
  }

  function markAccessed(resourceId: string) {
    updateResource(resourceId, { lastAccessedAt: new Date().toISOString() });
  }

  return { map, loaded, getState, updateResource, markAccessed };
}
