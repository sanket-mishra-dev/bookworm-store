import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  size?: 'small' | 'medium';
}

export default function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  size = 'small',
}: QuantitySelectorProps) {
  const btnSize = size === 'small' ? 24 : 32;

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        overflow: 'hidden',
      }}
    >
      <IconButton
        size="small"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        sx={{ width: btnSize, height: btnSize, borderRadius: 0 }}
        aria-label="decrease quantity"
      >
        <RemoveIcon sx={{ fontSize: 14 }} />
      </IconButton>

      <Typography
        variant="body2"
        sx={{
          minWidth: btnSize,
          textAlign: 'center',
          fontWeight: 600,
          lineHeight: `${btnSize}px`,
          px: 0.5,
        }}
      >
        {value}
      </Typography>

      <IconButton
        size="small"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        sx={{ width: btnSize, height: btnSize, borderRadius: 0 }}
        aria-label="increase quantity"
      >
        <AddIcon sx={{ fontSize: 14 }} />
      </IconButton>
    </Box>
  );
}
