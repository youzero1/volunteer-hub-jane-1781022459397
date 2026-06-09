import { useState, useCallback } from 'react';
import type { HelpRequest, HelpCategory } from '@/types';
import { getRequestsByVolunteer, saveHelpRequest, generateId } from '@/lib/storage';

export function useRequests(volunteerId: string): {
  requests: HelpRequest[];
  submitRequest: (data: { needyPersonName: string; category: HelpCategory; location: string; description: string }) => void;
  refreshRequests: () => void;
} {
  const [requests, setRequests] = useState<HelpRequest[]>(() =>
    volunteerId ? getRequestsByVolunteer(volunteerId) : []
  );

  const refreshRequests = useCallback(() => {
    if (volunteerId) {
      setRequests(getRequestsByVolunteer(volunteerId));
    }
  }, [volunteerId]);

  function submitRequest(data: { needyPersonName: string; category: HelpCategory; location: string; description: string }): void {
    const newRequest: HelpRequest = {
      id: generateId(),
      volunteerId,
      volunteerName: '',
      needyPersonName: data.needyPersonName,
      category: data.category,
      location: data.location,
      description: data.description,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    saveHelpRequest(newRequest);
    setRequests((prev) => [newRequest, ...prev]);
  }

  return { requests, submitRequest, refreshRequests };
}
