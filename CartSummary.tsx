import { Box, Typography, Button, Divider, List, ListItem, ListItemText } from '@mui/material';
import { useTranslations } from 'next-intl';

interface CartSummaryProps {
  items: { id: number; title: string; price: number; quantity: number }[];
  total: number;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export const CartSummary = ({
  items,
  total,
  onCheckout,
  onContinueShopping,
}: CartSummaryProps) => {
  const t = useTranslations('common');
  
  return (
    <Box sx={{ width: '100%', maxWidth: 500, bgcolor: 'background.paper', p: 3 }}>
      <Typography variant="h5" gutterBottom>
        {t('cart')}
      </Typography>
      <Divider />
      <List>
        {items.map((item) => (
          <ListItem key={item.id}>
            <ListItemText
              primary={item.title}
              secondary={`${item.quantity} x $${item.price.toFixed(2)}`}
            />
            <Typography>${(item.price * item.quantity).toFixed(2)}</Typography>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
        <Typography variant="h6">{t('total')}</Typography>
        <Typography variant="h6">${total.toFixed(2)}</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button variant="outlined" onClick={onContinueShopping}>
          {t('continueShopping')}
        </Button>
        <Button variant="contained" onClick={onCheckout}>
          {t('checkout')}
        </Button>
      </Box>
    </Box>
  );
};