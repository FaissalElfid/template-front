import { useQuery } from '@tanstack/react-query';
import { getProducts } from '@/lib/api';

/**
 * Hook to fetch products from the backend
 * @returns {Object} Query result with data, isLoading, error, etc.
 */
export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    cacheTime: 10 * 60 * 1000, // Keep unused data in cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
  });
}
