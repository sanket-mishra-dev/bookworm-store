import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  size?: 'small' | 'medium' | 'large';
}

const sizeMap = {
  small: { price: 'body2', original: 'caption' },
  medium: { price: 'body1', original: 'body2' },
  large: { price: 'h5', original: 'body1' },
} as const;

export default function PriceTag({ price, originalPrice, size = 'medium' }: PriceTagProps) {
  const { price: priceVariant, original: originalVariant } = sizeMap[size];
  const hasDiscount = originalPrice !== undefined && originalPrice > price;

  return (
    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75 }}>
      <Typography
        variant={priceVariant}
        sx={{ color: 'text.primary', fontWeight: 700 }}
      >
        ₹{price.toLocaleString('en-IN')}
      </Typography>
      {hasDiscount && (
        <Typography
          variant={originalVariant}
          sx={{
            color: 'text.disabled',
            textDecoration: 'line-through',
          }}
        >
          ₹{originalPrice!.toLocaleString('en-IN')}
        </Typography>
      )}
    </Box>
  );
}
