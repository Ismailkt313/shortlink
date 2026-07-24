import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { urlsApi } from '../api/urls.api';
import type { UrlItem, CreateUrlPayload } from '../types/url.types';

export const URLS_QUERY_KEY = ['urls'];

export function useUrls() {
  return useQuery<UrlItem[]>({
    queryKey: URLS_QUERY_KEY,
    queryFn: () => urlsApi.getUserUrls(),
    staleTime: 1000 * 15,
  });
}

export function useCreateUrlMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateUrlPayload) => urlsApi.createShortUrl(payload),
    onMutate: async (newPayload) => {
      await queryClient.cancelQueries({ queryKey: URLS_QUERY_KEY });
      const previousUrls = queryClient.getQueryData<UrlItem[]>(URLS_QUERY_KEY) || [];

      const optimisticItem: UrlItem = {
        _id: `temp-${Date.now()}`,
        originalUrl: newPayload.originalUrl,
        shortCode: 'shortening...',
        userId: 'temp-user',
        clicks: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      queryClient.setQueryData<UrlItem[]>(URLS_QUERY_KEY, (old = []) => [
        optimisticItem,
        ...old,
      ]);

      return { previousUrls, tempId: optimisticItem._id };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousUrls) {
        queryClient.setQueryData(URLS_QUERY_KEY, context.previousUrls);
      }
    },
    onSuccess: (createdUrl, _variables, context) => {
      queryClient.setQueryData<UrlItem[]>(URLS_QUERY_KEY, (old = []) =>
        old.map((item) => (item._id === context?.tempId ? createdUrl : item))
      );
      queryClient.invalidateQueries({ queryKey: URLS_QUERY_KEY });
    },
  });
}

export function useDeleteUrlMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => urlsApi.deleteUrl(id),
    onMutate: async (idToDelete) => {
      await queryClient.cancelQueries({ queryKey: URLS_QUERY_KEY });
      const previousUrls = queryClient.getQueryData<UrlItem[]>(URLS_QUERY_KEY) || [];

      queryClient.setQueryData<UrlItem[]>(URLS_QUERY_KEY, (old = []) =>
        old.filter((item) => item._id !== idToDelete)
      );

      return { previousUrls };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousUrls) {
        queryClient.setQueryData(URLS_QUERY_KEY, context.previousUrls);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: URLS_QUERY_KEY });
    },
  });
}
