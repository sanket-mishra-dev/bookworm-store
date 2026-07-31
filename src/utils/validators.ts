import { z } from 'zod';

// ─── Auth Schemas ─────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// ─── Address Schema ───────────────────────────────────────────────────────────

export const addressSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  addressLine1: z.string().min(5, 'Address is required'),
  addressLine2: z.string().optional(),
  email: z.string().email('Invalid email'),
  city: z.string().min(1, 'City is required'),
  pin: z.string().regex(/^\d{6}$/, 'PIN must be 6 digits'),
  state: z.string().min(1, 'State is required'),
  country: z.string().min(1, 'Country is required'),
  phone: z.string().regex(/^\+?\d{10,13}$/, 'Enter a valid phone number'),
});

export type AddressFormData = z.infer<typeof addressSchema>;

// ─── Payment Schemas ──────────────────────────────────────────────────────────

export const creditCardSchema = z.object({
  cardNumber: z
    .string()
    .regex(/^\d{4}-\d{4}-\d{4}-\d{4}$/, 'Enter a valid 16-digit card number'),
  nameOnCard: z.string().min(2, 'Name is required'),
  cvv: z.string().regex(/^\d{3,4}$/, 'CVV must be 3 or 4 digits'),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{4}$/, 'Format must be MM/YYYY'),
});

export type CreditCardFormData = z.infer<typeof creditCardSchema>;

export const upiSchema = z.object({
  upiId: z.string().regex(/^[\w.\-_]{3,}@[a-zA-Z]{3,}$/, 'Enter a valid UPI ID'),
});

export type UPIFormData = z.infer<typeof upiSchema>;

export const walletSchema = z.object({
  walletProvider: z.string().min(1, 'Select a wallet provider'),
  phone: z.string().regex(/^\d{10}$/, 'Enter a valid 10-digit phone number'),
});

export type WalletFormData = z.infer<typeof walletSchema>;

// ─── Review Schema ────────────────────────────────────────────────────────────

export const reviewSchema = z.object({
  comment: z.string().min(10, 'Review must be at least 10 characters').max(500),
  rating: z.number().min(1, 'Please select a rating').max(5),
});

export type ReviewFormData = z.infer<typeof reviewSchema>;
