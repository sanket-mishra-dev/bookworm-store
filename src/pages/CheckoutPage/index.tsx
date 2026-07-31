import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import PaymentIcon from '@mui/icons-material/Payment';

import { useAppDispatch, useAppSelector } from '@/store';
import { setAddress, setUseSavedAddress, validateCouponThunk, removeCoupon } from '@/store/slices/checkoutSlice';
import { setPaymentAmount } from '@/store/slices/paymentSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { calculateCartTotals } from '@/utils';
import { addressSchema, type AddressFormData } from '@/utils/validators';
import QuantitySelector from '@/components/QuantitySelector';
import { updateQuantity } from '@/store/slices/cartSlice';
import EmptyState from '@/components/EmptyState';
import { ROUTES, buildRoute } from '@/routes/paths';
import type { BookFormat } from '@/types';
import { useState } from 'react';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Karnataka', 'Kerala', 'Maharashtra', 'Tamil Nadu',
  'Telangana', 'Uttar Pradesh', 'West Bengal', 'Gujarat', 'Rajasthan',
  'Madhya Pradesh', 'Punjab', 'Haryana', 'Bihar', 'Delhi',
];

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const { items } = useAppSelector((s) => s.cart);
  const { useSavedAddress, couponCode, couponDiscount, loading } = useAppSelector((s) => s.checkout);
  const { user } = useAppSelector((s) => s.auth);

  const subtotal = items.reduce((sum, i) => sum + i.book.price * i.quantity, 0);
  const { tax, deliveryCharges, total } = calculateCartTotals(subtotal, couponDiscount);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      addressLine1: '',
      email: '',
      city: '',
      pin: '',
      state: '',
      country: 'India',
      phone: '',
    },
  });

  // Prefill saved address
  useEffect(() => {
    if (useSavedAddress && user?.savedAddress) {
      const addr = user.savedAddress;
      Object.entries(addr).forEach(([key, value]) => {
        setValue(key as keyof AddressFormData, value as string);
      });
    }
  }, [useSavedAddress, user?.savedAddress, setValue]);

  const onSubmit = (data: AddressFormData) => {
    dispatch(setAddress(data));
    dispatch(setPaymentAmount(total));
    navigate(ROUTES.PAYMENT);
  };

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    const result = await dispatch(validateCouponThunk({ code: couponInput, subtotal }));
    if (validateCouponThunk.fulfilled.match(result)) {
      dispatch(showSnackbar({ message: `Coupon applied! You save ₹${result.payload.discount}`, severity: 'success' }));
    } else {
      dispatch(showSnackbar({ message: (result.payload as string) ?? 'Invalid coupon', severity: 'error' }));
    }
  };

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <EmptyState
          title="No items to checkout"
          description="Add some books to your cart first."
          actionLabel="Browse Books"
          onAction={() => navigate(ROUTES.CATALOGUE)}
        />
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
          Shopping Cart
        </Typography>

        {/* Cart items preview */}
        <Box sx={{ display: 'flex', gap: 2, mb: 3, overflowX: 'auto', pb: 1 }}>
          {items.map((item) => (
            <Box
              key={`${item.bookId}-${item.format}`}
              sx={{
                display: 'flex',
                gap: 1.5,
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: 1.5,
                minWidth: 280,
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={item.book.coverImage}
                alt={item.book.title}
                onClick={() => navigate(buildRoute.bookDetail(item.book.id))}
                sx={{ width: 70, height: 100, objectFit: 'cover', borderRadius: 1, cursor: 'pointer', flexShrink: 0 }}
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/70x100/1c2128/e6edf3?text=Book'; }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.book.title}</Typography>
                <Typography variant="caption" sx={{ color: 'primary.main', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>by {item.book.author}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>{item.format}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
                  {item.book.categories.slice(0, 2).map((c, i) => (
                    <Typography key={c} variant="caption" sx={{ color: 'primary.main', fontSize: '0.67rem' }}>
                      {c}{i < Math.min(1, item.book.categories.length - 1) ? ', ' : ''}
                    </Typography>
                  ))}
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>₹{item.book.price}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>Delivery by {item.book.deliveryDate}</Typography>
                <Box sx={{ mt: 0.5 }}>
                  <QuantitySelector
                    value={item.quantity}
                    onChange={(q) => dispatch(updateQuantity({ bookId: item.bookId, format: item.format as BookFormat, quantity: q }))}
                  />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Grid container spacing={3}>
          {/* ── Address Form ── */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Card sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2 }} elevation={0}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body1" sx={{ mb: 2, fontWeight: 700 }}>Address</Typography>

                {user?.savedAddress && (
                  <FormControlLabel
                    control={
                      <Checkbox
                        size="small"
                        checked={useSavedAddress}
                        onChange={(e) => dispatch(setUseSavedAddress(e.target.checked))}
                      />
                    }
                    label={<Typography variant="body2">Use Saved Address</Typography>}
                    sx={{ mb: 2 }}
                  />
                )}

                <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="firstName" control={control} render={({ field }) => (
                        <TextField {...field} label="First Name" size="small" fullWidth error={Boolean(errors.firstName)} helperText={errors.firstName?.message} />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="lastName" control={control} render={({ field }) => (
                        <TextField {...field} label="Last Name" size="small" fullWidth error={Boolean(errors.lastName)} helperText={errors.lastName?.message} />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="addressLine1" control={control} render={({ field }) => (
                        <TextField {...field} label="Address" size="small" fullWidth error={Boolean(errors.addressLine1)} helperText={errors.addressLine1?.message} />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="email" control={control} render={({ field }) => (
                        <TextField {...field} label="e-mail" type="email" size="small" fullWidth error={Boolean(errors.email)} helperText={errors.email?.message} />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="city" control={control} render={({ field }) => (
                        <TextField {...field} label="City" size="small" fullWidth error={Boolean(errors.city)} helperText={errors.city?.message} />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="pin" control={control} render={({ field }) => (
                        <TextField {...field} label="Pin" size="small" fullWidth error={Boolean(errors.pin)} helperText={errors.pin?.message} placeholder="000000" />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 5 }}>
                      <Controller name="phone" control={control} render={({ field }) => (
                        <TextField
                          {...field}
                          label="Phone Number"
                          size="small"
                          fullWidth
                          error={Boolean(errors.phone)}
                          helperText={errors.phone?.message}
                          slotProps={{ input: { startAdornment: <InputAdornment position="start"><Typography variant="caption">+95</Typography></InputAdornment> } }}
                        />
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Controller name="state" control={control} render={({ field }) => (
                        <FormControl size="small" fullWidth error={Boolean(errors.state)}>
                          <InputLabel>State</InputLabel>
                          <Select {...field} label="State">
                            {INDIAN_STATES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                          </Select>
                        </FormControl>
                      )} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 3 }}>
                      <Controller name="country" control={control} render={({ field }) => (
                        <FormControl size="small" fullWidth>
                          <InputLabel>Country</InputLabel>
                          <Select {...field} label="Country">
                            <MenuItem value="India">India</MenuItem>
                          </Select>
                        </FormControl>
                      )} />
                    </Grid>
                  </Grid>

                  <Button
                    type="submit"
                    variant="contained"
                    endIcon={<PaymentIcon />}
                    fullWidth
                    sx={{ mt: 3, py: 1, fontWeight: 600, textTransform: 'none' }}
                  >
                    Pay Now
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* ── Grand Total ── */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2, position: 'sticky', top: 80 }} elevation={0}>
              <CardContent sx={{ p: 3 }}>
                {/* Decorative books image */}
                <Box
                  sx={{
                    bgcolor: 'primary.dark',
                    borderRadius: 2,
                    height: 120,
                    mb: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <Typography variant="h3" sx={{ opacity: 0.3 }}>📚</Typography>
                </Box>

                <Typography variant="body1" sx={{ mb: 2, fontWeight: 700 }}>Grand Total</Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Price ({items.length} items)</Typography>
                    <Typography variant="body2">₹{subtotal.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Tax</Typography>
                    <Typography variant="body2">₹{tax.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Delivery Charges</Typography>
                    <Typography variant="body2" sx={{ color: deliveryCharges === 0 ? 'success.main' : undefined }}>
                      {deliveryCharges === 0 ? 'Free' : `₹${deliveryCharges}`}
                    </Typography>
                  </Box>
                </Box>

                {/* Coupon */}
                <Box sx={{ display: 'flex', gap: 1, my: 2 }}>
                  <TextField
                    size="small"
                    fullWidth
                    placeholder="Apply Coupon"
                    value={couponCode || couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    disabled={Boolean(couponCode)}
                    sx={{ '& input': { fontSize: '0.8rem' } }}
                  />
                  {couponCode ? (
                    <Button
                      variant="outlined"
                      size="small"
                      color="error"
                      onClick={() => { dispatch(removeCoupon()); setCouponInput(''); }}
                      sx={{ textTransform: 'none', flexShrink: 0 }}
                    >
                      Remove
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={handleApplyCoupon}
                      disabled={loading}
                      sx={{ textTransform: 'none', flexShrink: 0 }}
                    >
                      {loading ? <CircularProgress size={14} /> : 'Apply'}
                    </Button>
                  )}
                </Box>

                {couponDiscount > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" sx={{ color: 'success.main' }}>Discount</Typography>
                    <Typography variant="body2" sx={{ color: 'success.main' }}>-₹{couponDiscount}</Typography>
                  </Box>
                )}

                <Divider sx={{ my: 1.5 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>Total Amount</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'primary.main' }}>₹{total.toLocaleString('en-IN')}</Typography>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  endIcon={<PaymentIcon />}
                  onClick={handleSubmit(onSubmit)}
                  sx={{ py: 1, fontWeight: 600, textTransform: 'none' }}
                >
                  Pay Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
