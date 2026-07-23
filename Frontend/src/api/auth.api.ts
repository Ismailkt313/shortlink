import { apiClient, handleApiResponse } from './client';
import { API_ENDPOINTS } from '../constants/api.constants';
import type { LoginCredentials, RegisterCredentials, AuthResponse } from '../types/auth.types';
import type { UserProfile } from '../types/user.types';

export const authApi = {
  login: (credentials: LoginCredentials): Promise<AuthResponse> =>
    handleApiResponse(apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials)),

  register: (credentials: RegisterCredentials): Promise<AuthResponse> =>
    handleApiResponse(apiClient.post(API_ENDPOINTS.AUTH.REGISTER, credentials)),

  getMe: (): Promise<UserProfile> =>
    handleApiResponse(apiClient.get(API_ENDPOINTS.AUTH.ME)),
};
