import { apiRequest } from './client';
import type { Product } from '../types/product';

export interface CreateProductPayload {
  title: string;
  description?: string;
  price: string;
  imageUrl?: string;
}

export interface UpdateProductPayload {
  title?: string;
  description?: string;
  price?: string;
  imageUrl?: string;
}

export function fetchProducts(token: string): Promise<Product[]> {
  return apiRequest<Product[]>('/products', { method: 'GET' }, token);
}

export function createProduct(
  token: string,
  payload: CreateProductPayload,
): Promise<Product> {
  return apiRequest<Product>(
    '/products',
    { method: 'POST', body: JSON.stringify(payload) },
    token,
  );
}

export function updateProduct(
  token: string,
  id: string,
  payload: UpdateProductPayload,
): Promise<Product> {
  return apiRequest<Product>(
    `/products/${id}`,
    { method: 'PATCH', body: JSON.stringify(payload) },
    token,
  );
}

