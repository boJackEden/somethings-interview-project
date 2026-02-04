import { useQuery } from '@tanstack/react-query';
import { fetchMatchedMentor } from '../services/mentorApi';

/**
 * Query key for mentor data - used for caching and invalidation.
 */
export const mentorQueryKey = ['mentor', 'matched'] as const;

/**
 * Custom hook for fetching and managing mentor data using React Query.
 *
 * Benefits over manual useState/useEffect:
 * - Automatic caching (won't refetch if data is fresh)
 * - Automatic background refetching on window focus
 * - Built-in retry logic
 * - Deduplication of concurrent requests
 * - Easy cache invalidation
 */
export function useMentor() {
  const {
    data: mentor,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: mentorQueryKey,
    queryFn: fetchMatchedMentor,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    retry: 2, // Retry failed requests twice
  });

  return {
    mentor: mentor ?? null,
    isLoading,
    error: isError ? (error instanceof Error ? error.message : 'An error occurred') : null,
    refetch,
  };
}
