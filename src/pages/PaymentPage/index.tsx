import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import { useAppDispatch, useAppSelector } from '@/store';
import { processPaymentThunk } from '@/store/slices/paymentSlice';
import { clearCart } from '@/store/slices/cartSlice';
import { resetCheckout } from '@/store/slices/checkoutSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { creditCardSchema, upiSchema, walletSchema } from '@/utils/validators';
import type { CreditCardFormData, UPIFormData, WalletFormData } from '@/utils/validators';
import type { PaymentMethod } from '@/types';
import { ROUTES } from '@/routes/paths';
import EmptyState from '@/components/EmptyState';

type TabId = 'credit_card' | 'debit_card' | 'upi' | 'wallet';

const PAYMENT_TABS: { id: TabId; label: string }[] = [
  { id: 'credit_card', label: 'Credit Card' },
  { id: 'debit_card', label: 'Debit card' },
  { id: 'upi', label: 'UPI' },
  { id: 'wallet', label: 'Wallet' },
];

// ─── Card form (Credit / Debit) ───────────────────────────────────────────────
function CardForm({
  onSubmit,
  loading,
}: {
  onSubmit: (data: CreditCardFormData) => void;
  loading: boolean;
}) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreditCardFormData>({ resolver: zodResolver(creditCardSchema) });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Controller name="cardNumber" control={control} render={({ field }) => (
        <TextField {...field} label="Card Number" size="small" fullWidth placeholder="XXXX-XXXX-XXXX-XXXX" error={Boolean(errors.cardNumber)} helperText={errors.cardNumber?.message} />
      )} />
      <Controller name="nameOnCard" control={control} render={({ field }) => (
        <TextField {...field} label="Name on Card" size="small" fullWidth placeholder="Name" error={Boolean(errors.nameOnCard)} helperText={errors.nameOnCard?.message} />
      )} />
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Controller name="cvv" control={control} render={({ field }) => (
          <TextField {...field} label="CVV" size="small" fullWidth placeholder="XXX" error={Boolean(errors.cvv)} helperText={errors.cvv?.message} />
        )} />
        <Controller name="expiryDate" control={control} render={({ field }) => (
          <TextField {...field} label="Date of Expiry" size="small" fullWidth placeholder="MM/YYYY" error={Boolean(errors.expiryDate)} helperText={errors.expiryDate?.message} />
        )} />
      </Box>
      <Button type="submit" variant="contained" fullWidth disabled={loading} sx={{ py: 1, fontWeight: 600, textTransform: 'none' }}>
        {loading ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Pay Now 🔒'}
      </Button>
    </Box>
  );
}

// ─── UPI form ─────────────────────────────────────────────────────────────────
function UPIForm({
  onSubmit,
  loading,
}: {
  onSubmit: (data: UPIFormData) => void;
  loading: boolean;
}) {
  const { control, handleSubmit, formState: { errors } } = useForm<UPIFormData>({ resolver: zodResolver(upiSchema) });
  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Controller name="upiId" control={control} render={({ field }) => (
        <TextField {...field} label="UPI ID" size="small" fullWidth placeholder="name@upi" error={Boolean(errors.upiId)} helperText={errors.upiId?.message} />
      )} />
      <Button type="submit" variant="contained" fullWidth disabled={loading} sx={{ py: 1, fontWeight: 600, textTransform: 'none' }}>
        {loading ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Pay Now 🔒'}
      </Button>
    </Box>
  );
}

// ─── Wallet form ──────────────────────────────────────────────────────────────
function WalletForm({
  onSubmit,
  loading,
}: {
  onSubmit: (data: WalletFormData) => void;
  loading: boolean;
}) {
  const { control, handleSubmit, formState: { errors } } = useForm<WalletFormData>({ resolver: zodResolver(walletSchema) });
  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Controller name="walletProvider" control={control} render={({ field }) => (
        <TextField {...field} select label="Wallet Provider" size="small" fullWidth error={Boolean(errors.walletProvider)} helperText={errors.walletProvider?.message}>
          {['Paytm', 'PhonePe', 'Google Pay', 'Amazon Pay'].map((w) => (
            <option key={w} value={w}>{w}</option>
          ))}
        </TextField>
      )} />
      <Controller name="phone" control={control} render={({ field }) => (
        <TextField {...field} label="Mobile Number" size="small" fullWidth error={Boolean(errors.phone)} helperText={errors.phone?.message} />
      )} />
      <Button type="submit" variant="contained" fullWidth disabled={loading} sx={{ py: 1, fontWeight: 600, textTransform: 'none' }}>
        {loading ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Pay Now 🔒'}
      </Button>
    </Box>
  );
}

// ─── PaymentPage ──────────────────────────────────────────────────────────────
export default function PaymentPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>('credit_card');

  const { items } = useAppSelector((s) => s.cart);
  const { address, couponDiscount } = useAppSelector((s) => s.checkout);
  const { amount, loading, status, error } = useAppSelector((s) => s.payment);
  const { user } = useAppSelector((s) => s.auth);

  const subtotal = items.reduce((sum, i) => sum + i.book.price * i.quantity, 0);
  const payable = amount > 0 ? amount : subtotal;

  const processPayment = async (method: PaymentMethod, details: unknown) => {
    const result = await dispatch(
      processPaymentThunk({
        method,
        amount: payable,
        details,
        orderPayload: {
          userId: user?.id ?? 'guest',
          items,
          address: address!,
          subtotal,
          tax: Math.round(subtotal * 0.12),
          deliveryCharges: subtotal >= 500 ? 0 : 50,
          discount: couponDiscount,
          total: payable,
        },
      }),
    );

    if (processPaymentThunk.fulfilled.match(result)) {
      dispatch(clearCart());
      dispatch(resetCheckout());
      navigate(ROUTES.CONFIRMATION, { state: { items, transactionId: result.payload.transactionId } });
    } else {
      dispatch(showSnackbar({ message: error ?? 'Payment failed. Please try again.', severity: 'error' }));
    }
  };

  if (!address && items.length > 0) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <EmptyState
          title="No delivery address"
          description="Please complete the checkout form first."
          actionLabel="Go to Checkout"
          onAction={() => navigate(ROUTES.CHECKOUT)}
        />
      </Container>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'primary.dark',
        backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(30,70,160,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(100,50,20,0.3) 0%, transparent 50%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        px: 2,
      }}
    >
      <Card
        sx={{
          bgcolor: 'background.elevated',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          width: '100%',
          maxWidth: 580,
        }}
        elevation={0}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>Complete Payment</Typography>
            <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
              Payable Amount: ₹{payable.toLocaleString('en-IN')}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 0, minHeight: 300 }}>
            {/* ── Payment method tabs ── */}
            <Box
              sx={{
                width: 120,
                flexShrink: 0,
                borderRight: '1px solid',
                borderColor: 'divider',
                pr: 1,
              }}
            >
              <List dense disablePadding>
                {PAYMENT_TABS.map((tab) => (
                  <ListItemButton
                    key={tab.id}
                    selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    sx={{
                      borderRadius: 1,
                      mb: 0.5,
                      '&.Mui-selected': { bgcolor: 'action.selected', color: 'primary.main' },
                    }}
                  >
                    <ListItemText
                      primary={<Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{tab.label}</Typography>}
                    />
                  </ListItemButton>
                ))}
              </List>
            </Box>

            <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />

            {/* ── Active form ── */}
            <Box sx={{ flex: 1, pt: 0.5 }}>
              {(activeTab === 'credit_card' || activeTab === 'debit_card') && (
                <CardForm
                  loading={loading}
                  onSubmit={(data) => processPayment(activeTab as PaymentMethod, data)}
                />
              )}
              {activeTab === 'upi' && (
                <UPIForm loading={loading} onSubmit={(data) => processPayment('upi', data)} />
              )}
              {activeTab === 'wallet' && (
                <WalletForm loading={loading} onSubmit={(data) => processPayment('wallet', data)} />
              )}
            </Box>
          </Box>

          {status === 'failed' && (
            <Box sx={{ mt: 2, bgcolor: 'error.dark', px: 2, py: 1, borderRadius: 1 }}>
              <Typography variant="body2" sx={{ color: 'error.contrastText' }}>{error ?? 'Payment failed'}</Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
