export interface UrlItem {
  _id: string;
  originalUrl: string;
  shortCode: string;
  userId: string;
  clicks: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUrlPayload {
  originalUrl: string;
}
