import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import { useAppDispatch, useAppSelector } from '@/store';
import { removeFromCart, updateQuantity, clearCart } from '@/store/slices/cartSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { calculateCartTotals } from '@/utils';
import QuantitySelector from '@/components/QuantitySelector';
import PriceTag from '@/components/PriceTag';
import EmptyState from '@/components/EmptyState';
import { ROUTES, buildRoute } from '@/routes/paths';
import type { BookFormat } from '@/types';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, couponDiscount } = useAppSelector((s) => s.cart);

  const subtotal = items.reduce((sum, i) => sum + i.book.price * i.quantity, 0);
  const { tax, deliveryCharges, total } = calculateCartTotals(subtotal, couponDiscount);

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <EmptyState
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Start browsing our catalogue!"
          actionLabel="Browse Books"
          onAction={() => navigate(ROUTES.CATALOGUE)}
        />
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Shopping Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
        </Typography>

        <Grid container spacing={3}>
          {/* ── Cart items ── */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {items.map((item) => (
                <Card
                  key={`${item.bookId}-${item.format}`}
                  sx={{
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                  }}
                  elevation={0}
                >
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      {/* Cover */}
                      <Box
                        component="img"
                        src={item.book.coverImage}
                        alt={item.book.title}
                        onClick={() => navigate(buildRoute.bookDetail(item.book.id))}
                        sx={{ width: 80, height: 110, objectFit: 'cover', borderRadius: 1, cursor: 'pointer', flexShrink: 0 }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://placehold.co/80x110/1c2128/e6edf3?text=Book`;
                        }}
                      />

                      {/* Info */}
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                              onClick={() => navigate(buildRoute.bookDetail(item.book.id))}
                            >
                              {item.book.title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'primary.main' }}>
                              by {item.book.author}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                              {item.format}
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
                              {item.book.categories.slice(0, 2).map((c, i) => (
                                <Typography key={c} variant="caption" sx={{ color: 'primary.main', fontSize: '0.68rem' }}>
                                  {c}{i < Math.min(1, item.book.categories.length - 1) ? ', ' : ''}
                                </Typography>
                              ))}
                            </Box>
                          </Box>
                          <IconButton
                            size="small"
                            onClick={() => {
                              dispatch(removeFromCart({ bookId: item.bookId, format: item.format as BookFormat }));
                              dispatch(showSnackbar({ message: 'Removed from cart', severity: 'info' }));
                            }}
                            aria-label="remove item"
                            sx={{ color: 'text.disabled', '&:hover': { color: 'error.main' }, alignSelf: 'flex-start' }}
                          >
                            <DeleteForeverIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Box>

                        {/* Quantity + price */}
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.5, flexWrap: 'wrap', gap: 1 }}>
                          <QuantitySelector
                            value={item.quantity}
                            onChange={(q) =>
                              dispatch(updateQuantity({ bookId: item.bookId, format: item.format as BookFormat, quantity: q }))
                            }
                          />
                          <PriceTag price={item.book.price * item.quantity} originalPrice={item.book.originalPrice ? item.book.originalPrice * item.quantity : undefined} size="medium" />
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>

            <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
              <Button
                variant="text"
                size="small"
                color="error"
                onClick={() => {
                  dispatch(clearCart());
                  dispatch(showSnackbar({ message: 'Cart cleared', severity: 'info' }));
                }}
                sx={{ textTransform: 'none' }}
              >
                Clear Cart
              </Button>
              <Button
                variant="text"
                size="small"
                onClick={() => navigate(ROUTES.CATALOGUE)}
                sx={{ textTransform: 'none', color: 'text.secondary' }}
              >
                ← Continue Shopping
              </Button>
            </Box>
          </Grid>

          {/* ── Order Summary ── */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card
              sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2, position: 'sticky', top: 80 }}
              elevation={0}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="body1" sx={{ fontWeight: 700, mb: 2 }}>
                  Order Summary
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Price ({items.length} items)</Typography>
                    <Typography variant="body2">₹{subtotal.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Tax (12%)</Typography>
                    <Typography variant="body2">₹{tax.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Delivery</Typography>
                    <Typography variant="body2" color={deliveryCharges === 0 ? 'success.main' : 'text.primary'}>
                      {deliveryCharges === 0 ? 'Free' : `₹${deliveryCharges}`}
                    </Typography>
                  </Box>
                  {couponDiscount > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">Discount</Typography>
                      <Typography variant="body2" color="success.main">-₹{couponDiscount}</Typography>
                    </Box>
                  )}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2.5 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>Total Amount</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'primary.main' }}>₹{total.toLocaleString('en-IN')}</Typography>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate(ROUTES.CHECKOUT)}
                  sx={{ py: 1, fontWeight: 600, textTransform: 'none' }}
                >
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
