import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import GridViewIcon from '@mui/icons-material/GridView';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';

import { loginSchema, type LoginFormData } from '@/utils/validators';
import { useAppDispatch, useAppSelector } from '@/store';
import { loginThunk, loginAsGuestThunk, clearError } from '@/store/slices/authSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { ROUTES } from '@/routes/paths';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useAppSelector((s) => s.auth);

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? ROUTES.HOME;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'demo@bookworm.com', password: 'password' },
  });

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
    return () => { dispatch(clearError()); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const onSubmit = async (data: LoginFormData) => {
    const result = await dispatch(loginThunk({ email: data.email, password: data.password }));
    if (loginThunk.fulfilled.match(result)) {
      dispatch(showSnackbar({ message: 'Welcome back!', severity: 'success' }));
    }
  };

  const handleGuestLogin = async () => {
    await dispatch(loginAsGuestThunk());
    dispatch(showSnackbar({ message: 'Browsing as guest', severity: 'info' }));
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        bgcolor: 'background.default',
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 420,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
        }}
        elevation={0}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {/* Header */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <GridViewIcon sx={{ color: 'primary.main', fontSize: 28 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Book Worm
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Sign in to your account
            </Typography>
          </Box>

          {/* Error */}
          {error && (
            <Box
              sx={{
                bgcolor: 'error.main',
                color: '#fff',
                px: 2,
                py: 1,
                borderRadius: 1,
                mb: 2,
              }}
            >
              <Typography variant="body2">{error}</Typography>
            </Box>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  type="email"
                  fullWidth
                  size="small"
                  error={Boolean(errors.email)}
                  helperText={errors.email?.message}
                  autoComplete="email"
                  sx={{ mb: 2 }}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Password"
                  type="password"
                  fullWidth
                  size="small"
                  error={Boolean(errors.password)}
                  helperText={errors.password?.message}
                  autoComplete="current-password"
                  sx={{ mb: 3 }}
                />
              )}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{ py: 1, mb: 2, fontSize: '0.9rem', fontWeight: 600 }}
            >
              {loading ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : 'Sign In'}
            </Button>
          </Box>

          <Divider sx={{ my: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>OR</Typography>
          </Divider>

          {/* Guest */}
          <Button
            variant="outlined"
            fullWidth
            onClick={handleGuestLogin}
            disabled={loading}
            startIcon={<PersonOutlineIcon />}
            sx={{ py: 0.75, textTransform: 'none', fontSize: '0.875rem' }}
          >
            Continue as Guest
          </Button>

          <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block', textAlign: 'center', mt: 3 }}>
            Demo credentials: demo@bookworm.com / password
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
