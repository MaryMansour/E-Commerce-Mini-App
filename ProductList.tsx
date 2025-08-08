import { Grid } from '@mui/material';
import { ProductCard } from '@/components/atoms/ProductCard';
import { Product } from '@/features/products/types';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onAddToFavorites: (product: Product) => void;
  onViewDetails: (productId: number) => void;
  cartItems: { id: number }[];
  favoriteItems: { id: number }[];
}

export const ProductList = ({
  products,
  onAddToCart,
  onAddToFavorites,
  onViewDetails,
  cartItems,
  favoriteItems,
}: ProductListProps) => {
  return (
    <Grid container spacing={4}>
      {products.map((product) => (
        <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
          <ProductCard
            product={product}
            onAddToCart={() => onAddToCart(product)}
            onAddToFavorites={() => onAddToFavorites(product)}
            onViewDetails={() => onViewDetails(product.id)}
            isInCart={cartItems.some((item) => item.id === product.id)}
            isInFavorites={favoriteItems.some((item) => item.id === product.id)}
          />
        </Grid>
      ))}
    </Grid>
  );
};