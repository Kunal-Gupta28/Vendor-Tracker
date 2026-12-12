'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/store/store';
import { EventState, hydrateEvent } from '@/store/eventSlice';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const storageKey = 'vendor-tracker-event';
    let saved: Partial<EventState> = {};
    try {
      const serialized = localStorage.getItem(storageKey);
      if (serialized) saved = JSON.parse(serialized) as Partial<EventState>;
    } catch {
      localStorage.removeItem(storageKey);
    }
    store.dispatch(hydrateEvent(saved));
    const unsubscribe = store.subscribe(() => {
      try {
        const { hydrated: _hydrated, ...event } = store.getState().event;
        localStorage.setItem(storageKey, JSON.stringify(event));
      } catch {
        // The workflow still works for this session when browser storage is unavailable.
      }
    });
    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
