import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

import { useAppDispatch, useAppSelector } from '@/store';
import { fetchOrdersThunk, cancelOrderThunk } from '@/store/slices/ordersSlice';
import { addToCart } from '@/store/slices/cartSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import EmptyState from '@/components/EmptyState';
import type { Order, OrderStatus } from '@/types';
import { ROUTES } from '@/routes/paths';

const STATUS_COLOR: Record<OrderStatus, 'default' | 'primary' | 'success' | 'error' | 'warning'> = {
  pending: 'warning',
  confirmed: 'primary',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'error',
  returned: 'default',
};

export default function OrdersPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { orders, loading } = useAppSelector((s) => s.orders);
  const { user } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (user?.id) dispatch(fetchOrdersThunk(user.id));
  }, [dispatch, user]);

  const handleBuyAgain = (order: Order) => {
    order.items.forEach((item) => dispatch(addToCart({ book: item.book, format: item.format })));
    dispatch(showSnackbar({ message: `${order.items.length} item(s) added to cart`, severity: 'success' }));
    navigate(ROUTES.CART);
  };

  const handleCancel = async (orderId: string) => {
    const result = await dispatch(cancelOrderThunk(orderId));
    if (cancelOrderThunk.fulfilled.match(result)) {
      dispatch(showSnackbar({ message: 'Order cancelled', severity: 'info' }));
    } else {
      dispatch(showSnackbar({ message: 'Cannot cancel this order', severity: 'error' }));
    }
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
          My Orders
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} variant="rectangular" height={120} sx={{ borderRadius: 2, bgcolor: 'background.paper' }} />
            ))}
          </Box>
        ) : orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="When you place orders they will appear here."
            actionLabel="Browse Books"
            onAction={() => navigate(ROUTES.CATALOGUE)}
          />
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {orders.map((order) => (
              <Card
                key={order.id}
                sx={{
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                }}
                elevation={0}
              >
                <CardContent sx={{ p: 2.5 }}>
                  {/* Order header */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>Order #{order.id}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        color={STATUS_COLOR[order.status]}
                        size="small"
                        sx={{ textTransform: 'capitalize' }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        ₹{order.total.toLocaleString('en-IN')}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Items */}
                  <Grid container spacing={1.5} sx={{ mb: 2 }}>
                    {order.items.map((item) => (
                      <Grid key={`${item.bookId}-${item.format}`} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Box sx={{ display: 'flex', gap: 1.5 }}>
                          <Box
                            component="img"
                            src={item.book.coverImage}
                            alt={item.book.title}
                            sx={{ width: 48, height: 68, objectFit: 'cover', borderRadius: 1, flexShrink: 0 }}
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/48x68/1c2128/e6edf3?text=Book'; }}
                          />
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.book.title}</Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>by {item.book.author}</Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>Qty: {item.quantity} · {item.format}</Typography>
                          </Box>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  <Divider sx={{ mb: 2 }} />

                  {/* Actions */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<ShoppingCartOutlinedIcon />}
                      onClick={() => handleBuyAgain(order)}
                      sx={{ textTransform: 'none', fontWeight: 600 }}
                    >
                      Buy Again
                    </Button>
                    {order.canCancel && (
                      <Button
                        variant="outlined"
                        size="small"
                        color="error"
                        onClick={() => handleCancel(order.id)}
                        sx={{ textTransform: 'none' }}
                      >
                        Cancel Order
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}
