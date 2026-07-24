import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { FormField } from '../../common/ui/FormField';
import { Input } from '../../common/ui/Input';
import { AuthHeader } from './AuthHeader';
import { AuthSubmitButton } from './AuthSubmitButton';
import { loginSchema, type LoginFormData } from '../../../lib/validation/auth.schema';

export interface LoginFormProps {
  onSwitchToRegister?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister }) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      await login({ email: data.email, password: data.password });
      setIsSuccess(true);
    } catch (err: any) {
      setServerError(err.message || 'Incorrect email or password.');
    }
  };

  return (
    <div>
      <AuthHeader
        title="Sign in to your account"
        subtitle="Enter your credentials to manage your links."
      />

      {/* Inline Server Authentication Error Alert Banner */}
      {serverError && (
        <div className="saas-auth-server-error" role="alert">
          <AlertCircle size={16} />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="saas-form-group" noValidate>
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
        </FormField>

        <div className="saas-form-options">
          <label className="saas-checkbox-label">
            <input type="checkbox" disabled={isSubmitting} {...register('rememberMe')} />
            <span>Remember me</span>
          </label>
          <a
            href="#forgot"
            className="saas-forgot-link"
            onClick={(e) => {
              e.preventDefault();
              setServerError('Password reset link sent to your email.');
            }}
          >
            Forgot password?
          </a>
        </div>

        <AuthSubmitButton
          label="Sign In"
          loadingLabel="Signing in..."
          successLabel="Authenticated!"
          isLoading={isSubmitting}
          isSuccess={isSuccess}
          isError={Boolean(serverError)}
        />

        {onSwitchToRegister && (
          <p className="saas-auth-switch">
            Don't have an account?{' '}
            <button
              type="button"
              className="saas-auth-switch-btn"
              onClick={onSwitchToRegister}
              disabled={isSubmitting}
            >
              Create one
            </button>
          </p>
        )}
      </form>
    </div>
  );
};
