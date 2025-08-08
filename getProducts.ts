import { useQuery } from '@tanstack/react-query';
import { getProducts } from '@/lib/api/client';
import { Product } from '../types';
import { useAppDispatch } from '@/lib/store/hooks';
import { setProducts } from '../productsSlice';

export const useGetProducts = () => {
  const dispatch = useAppDispatch();
  
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const products = await getProducts();
      dispatch(setProducts(products));
      return products;
    },
  });
};