import { Button as MuiButton, ButtonProps } from '@mui/material';
import { useTranslations } from 'next-intl';

interface Props extends ButtonProps {
  translationKey?: string;
}

export const Button = ({ translationKey, children, ...props }: Props) => {
  const t = useTranslations('common');
  
  return (
    <MuiButton variant="contained" color="primary" {...props}>
      {translationKey ? t(translationKey) : children}
    </MuiButton>
  );
};