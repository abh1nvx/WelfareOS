import { useEffect, useState } from 'react';
import { getSupabaseStatus } from '../services/supabaseService';

export function useSupabaseStatus() {
  const [status, setStatus] = useState<{ url: string | null; configured: boolean } | null>(null);

  useEffect(() => {
    getSupabaseStatus().then(setStatus);
  }, []);

  return status;
}
