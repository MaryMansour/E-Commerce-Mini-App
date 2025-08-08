import { useQuery } from '@tanstack/react-query';
import { getProductById } from '@/lib/api/client';
import { Product } from '../types';

export const useGetProduct = (productId: number) => {
  return useQuery<Product>({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId),
    enabled: !!productId,
  });
};