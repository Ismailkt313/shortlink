import { z } from 'zod';

export const nameSchema = z
  .string()
  .min(1, 'Name is required.')
  .transform((val) => val.trim())
  .refine((val) => val.length > 0, 'Name cannot contain only spaces.')
  .refine((val) => val.length >= 2, 'Name must contain at least 2 characters.')
  .refine((val) => val.length <= 50, 'Name cannot exceed 50 characters.')
  .refine((val) => !/\d/.test(val), 'Numbers are not allowed.')
  .refine((val) => /^[a-zA-Z\s]+$/.test(val), 'Special characters are not allowed.')
  .refine((val) => !/\s{2,}/.test(val), 'Multiple consecutive spaces are not allowed.');

export const emailSchema = z
  .string()
  .min(1, 'Email is required.')
  .transform((val) => val.trim().toLowerCase())
  .pipe(
    z
      .string()
      .email('Enter a valid email address.')
      .refine(
        (val) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val),
        'Enter a valid email address.',
      ),
  );

export const passwordSchema = z
  .string()
  .min(1, 'Password is required.')
  .min(8, 'Password must be at least 8 characters.')
  .max(64, 'Password cannot exceed 64 characters.')
  .refine((val) => /[A-Z]/.test(val), 'Password must contain at least one uppercase letter.')
  .refine((val) => /[a-z]/.test(val), 'Password must contain at least one lowercase letter.')
  .refine((val) => /[0-9]/.test(val), 'Password must contain at least one number.')
  .refine(
    (val) => /[^A-Za-z0-9]/.test(val),
    'Password must contain at least one special character.',
  );

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required.'),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
