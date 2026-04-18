import { useQuery } from '@tanstack/react-query';
import { MOCK_PRODUCTS, Product } from '@/data/mockData';

/**
 * Hook to fetch products with TanStack Query.
 * Initially uses mock data but follows the pattern for API integration.
 */
export const useProducts = () => {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // In a real app, you would call fetchProductsApi() here
      // return fetchProductsApi();
      
      return MOCK_PRODUCTS;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
  });
};

/**
 * Hook to fetch a single product by ID.
 */
export const useProduct = (id: string) => {
  return useQuery<Product | undefined>({
    queryKey: ['product', id],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return MOCK_PRODUCTS.find((p) => p.id === id);
    },
    enabled: !!id,
  });
};
