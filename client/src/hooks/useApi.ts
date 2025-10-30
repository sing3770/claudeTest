import { useState, useEffect } from 'react';
import { api, ApiError } from '../services/api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Hook for fetching data from the API
 *
 * Example usage:
 * ```tsx
 * const { data, loading, error } = useApi<User[]>('/users');
 * ```
 */
export function useApi<T>(endpoint: string | null, dependencies: unknown[] = []) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!endpoint) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    let cancelled = false;

    const fetchData = async () => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const data = await api.get<T>(endpoint);
        if (!cancelled) {
          setState({ data, loading: false, error: null });
        }
      } catch (err) {
        if (!cancelled) {
          const errorMessage =
            err instanceof ApiError
              ? `API Error (${err.status}): ${err.message}`
              : err instanceof Error
              ? err.message
              : 'Unknown error occurred';
          setState({ data: null, loading: false, error: errorMessage });
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, ...dependencies]);

  return state;
}
