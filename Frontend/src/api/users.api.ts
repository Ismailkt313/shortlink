import { apiClient, handleApiResponse } from './client';
import { API_ENDPOINTS } from '../constants/api.constants';
import type { UserProfile } from '../types/user.types';

export const usersApi = {
  getProfile: (): Promise<UserProfile> =>
    handleApiResponse(apiClient.get(API_ENDPOINTS.USERS.PROFILE)),
};
