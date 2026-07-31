import MuiRating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import { palette } from '@/theme/tokens';

interface RatingProps {
  value: number;
  readOnly?: boolean;
  onChange?: (value: number | null) => void;
  size?: 'small' | 'medium' | 'large';
  showCount?: boolean;
  count?: number;
}

export default function Rating({
  value,
  readOnly = true,
  onChange,
  size = 'small',
  showCount = false,
  count,
}: RatingProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <MuiRating
        value={value}
        readOnly={readOnly}
        onChange={(_, v) => onChange?.(v)}
        precision={0.5}
        size={size}
        icon={<StarRoundedIcon fontSize="inherit" sx={{ color: palette.starFilled }} />}
        emptyIcon={<StarBorderRoundedIcon fontSize="inherit" sx={{ color: palette.starEmpty }} />}
      />
      {showCount && count !== undefined && (
        <Typography variant="caption" color="text.secondary">
          ({count})
        </Typography>
      )}
    </Box>
  );
}
