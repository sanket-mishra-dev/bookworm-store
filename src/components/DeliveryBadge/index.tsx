import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

interface DeliveryBadgeProps {
  deliveryDate: string;
  size?: 'small' | 'medium';
}

export default function DeliveryBadge({ deliveryDate, size = 'small' }: DeliveryBadgeProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <LocalShippingOutlinedIcon
        sx={{ fontSize: size === 'small' ? 12 : 16, color: 'text.secondary' }}
      />
      <Typography
        variant="caption"
        sx={{ color: 'text.secondary', fontSize: size === 'small' ? '0.7rem' : '0.75rem' }}
      >
        Delivery by {deliveryDate}
      </Typography>
    </Box>
  );
}
