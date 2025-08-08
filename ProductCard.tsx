import { Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';
import { Product } from '@/features/products/types';
import { useTranslations } from 'next-intl';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
  onAddToFavorites: () => void;
  onViewDetails: () => void;
  isInCart: boolean;
  isInFavorites: boolean;
}

export const ProductCard = ({
  product,
  onAddToCart,
  onAddToFavorites,
  onViewDetails,
  isInCart,
  isInFavorites,
}: ProductCardProps) => {
  const t = useTranslations('common');
  
  return (
    <Card sx={{ maxWidth: 345, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="140"
        image={product.image}
        alt={product.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={onAddToCart}>
          {isInCart ? t('removeFromCart') : t('addToCart')}
        </Button>
        <Button size="small" onClick={onAddToFavorites}>
          {isInFavorites ? t('removeFromFavorites') : t('addToFavorites')}
        </Button>
        <Button size="small" onClick={onViewDetails}>
          {t('viewDetails')}
        </Button>
      </CardActions>
    </Card>
  );
};