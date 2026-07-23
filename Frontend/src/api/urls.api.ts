import { apiClient, handleApiResponse } from './client';
import { API_ENDPOINTS } from '../constants/api.constants';
import type { UrlItem, CreateUrlPayload } from '../types/url.types';

export const urlsApi = {
  createShortUrl: (payload: CreateUrlPayload): Promise<UrlItem> =>
    handleApiResponse(apiClient.post(API_ENDPOINTS.URLS.BASE, payload)),

  getUserUrls: (): Promise<UrlItem[]> =>
    handleApiResponse(apiClient.get(API_ENDPOINTS.URLS.BASE)),

  getUrlInfo: (shortCode: string): Promise<UrlItem> =>
    handleApiResponse(apiClient.get(API_ENDPOINTS.URLS.INFO(shortCode))),

  getUrlById: (id: string): Promise<UrlItem> =>
    handleApiResponse(apiClient.get(API_ENDPOINTS.URLS.BY_ID(id))),

  deleteUrl: (id: string): Promise<void> =>
    handleApiResponse(apiClient.delete(API_ENDPOINTS.URLS.BY_ID(id))),
};
