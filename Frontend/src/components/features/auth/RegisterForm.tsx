import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { FormField } from '../../common/ui/FormField';
import { Input } from '../../common/ui/Input';
import { AuthHeader } from './AuthHeader';
import { AuthSubmitButton } from './AuthSubmitButton';
import { PasswordChecklist } from './PasswordChecklist';
import { registerSchema, type RegisterFormData } from '../../../lib/validation/auth.schema';

export interface RegisterFormProps {
  onSwitchToLogin?: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin }) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const { register: registerAuth } = useAuth();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const watchPassword = useWatch({ control, name: 'password' }) || '';

  const onSubmit = async (data: RegisterFormData) => {
    setServerError(null);
    try {
      await registerAuth({ name: data.name, email: data.email, password: data.password });
      setIsSuccess(true);
    } catch (err: any) {
      setServerError(err.message || 'Registration failed. Please check your information.');
    }
  };

  return (
    <div>
      <AuthHeader
        title="Create your account"
        subtitle="Start shortening links and tracking metrics today."
      />

      {/* Inline Server Error Banner */}
      {serverError && (
        <div className="saas-auth-server-error" role="alert">
          <AlertCircle size={16} />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="saas-form-group" noValidate>
        <FormField label="Full Name" required error={errors.name?.message}>
          <Input
            type="text"
            placeholder="John Doe"
            leftIcon={<User size={16} />}
            error={Boolean(errors.name)}
            isValid={Boolean(dirtyFields.name && !errors.name)}
            disabled={isSubmitting}
            {...register('name')}
          />
        </FormField>

        <FormField label="Email Address" required error={errors.email?.message}>
          <Input
            type="email"
            placeholder="you@example.com"
            leftIcon={<Mail size={16} />}
            error={Boolean(errors.email)}
            isValid={Boolean(dirtyFields.email && !errors.email)}
            disabled={isSubmitting}
            {...register('email')}
          />
        </FormField>

        <FormField label="Password" required error={errors.password?.message}>
          <Input
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock size={16} />}
            error={Boolean(errors.password)}
            isValid={Boolean(dirtyFields.password && !errors.password)}
            disabled={isSubmitting}
            {...register('password')}
          />
          <PasswordChecklist password={watchPassword} />
        </FormField>

        <FormField label="Confirm Password" required error={errors.confirmPassword?.message}>
          <Input
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock size={16} />}
            error={Boolean(errors.confirmPassword)}
            isValid={Boolean(dirtyFields.confirmPassword && !errors.confirmPassword)}
            disabled={isSubmitting}
            {...register('confirmPassword')}
          />
        </FormField>

        <AuthSubmitButton
          label="Get Started Free"
          loadingLabel="Creating Account..."
          successLabel="Account Created!"
          isLoading={isSubmitting}
          isSuccess={isSuccess}
          isError={Boolean(serverError)}
        />

        {onSwitchToLogin && (
          <p className="saas-auth-switch">
            Already have an account?{' '}
            <button
              type="button"
              className="saas-auth-switch-btn"
              onClick={onSwitchToLogin}
              disabled={isSubmitting}
            >
              Sign in
            </button>
          </p>
        )}
      </form>
    </div>
  );
};
