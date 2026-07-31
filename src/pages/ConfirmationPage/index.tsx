import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import type { CartItem } from '@/types';
import { ROUTES, buildRoute } from '@/routes/paths';
import PriceTag from '@/components/PriceTag';
import DeliveryBadge from '@/components/DeliveryBadge';

interface LocationState {
  items?: CartItem[];
  transactionId?: string;
}

export default function ConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = (location.state ?? {}) as LocationState;
  const { items = [], transactionId } = state;

  // If landed here without state, redirect home
  useEffect(() => {
    if (!transactionId) {
      const timer = setTimeout(() => navigate(ROUTES.HOME), 3000);
      return () => clearTimeout(timer);
    }
  }, [transactionId, navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'primary.dark',
        backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(30,70,160,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(100,50,20,0.3) 0%, transparent 50%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        px: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: 'background.elevated',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          p: { xs: 3, sm: 4 },
          width: '100%',
          maxWidth: 560,
          textAlign: 'center',
        }}
      >
        {/* Success icon */}
        <CheckCircleIcon sx={{ fontSize: 56, color: 'success.main', mb: 2 }} />

        <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 700 }}>
          Your purchase of the
        </Typography>
        <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 700 }}>
          following reads is successful
        </Typography>

        {transactionId && (
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 3 }}>
            Transaction ID: {transactionId}
          </Typography>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Purchased books */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
          {items.map((item) => (
            <Box
              key={`${item.bookId}-${item.format}`}
              sx={{
                display: 'flex',
                gap: 1.5,
                textAlign: 'left',
                p: 1.5,
                bgcolor: 'background.paper',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box
                component="img"
                src={item.book.coverImage}
                alt={item.book.title}
                sx={{ width: 64, height: 90, objectFit: 'cover', borderRadius: 1, flexShrink: 0, cursor: 'pointer' }}
                onClick={() => navigate(buildRoute.bookDetail(item.book.id))}
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x90/1c2128/e6edf3?text=Book'; }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.book.title}</Typography>
                <Typography variant="caption" sx={{ color: 'primary.main' }}>by {item.book.author}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>{item.format}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
                  {item.book.categories.slice(0, 2).map((c, i) => (
                    <Typography key={c} variant="caption" sx={{ color: 'primary.main', fontSize: '0.67rem' }}>
                      {c}{i < Math.min(1, item.book.categories.length - 1) ? ', ' : ''}
                    </Typography>
                  ))}
                </Box>
                <PriceTag price={item.book.price} size="small" />
                <DeliveryBadge deliveryDate={item.book.deliveryDate} />
              </Box>
            </Box>
          ))}
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Button
            variant="contained"
            endIcon={<span>🛒</span>}
            onClick={() => navigate(ROUTES.CATALOGUE)}
            sx={{ py: 1, fontWeight: 600, textTransform: 'none' }}
          >
            Continue your Shopping
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate(ROUTES.ORDERS)}
            sx={{ textTransform: 'none' }}
          >
            View My Orders
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
