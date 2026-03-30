import { Food } from '@/types/food';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

export const foodService = {
  getAll: async (): Promise<Food[]> => {
    const res = await fetch(`${API_BASE}/api/food`);
    if (!res.ok) throw new Error('Failed to fetch foods');
    return res.json();
  },

  getById: async (id: string): Promise<Food> => {
    const res = await fetch(`${API_BASE}/api/food/${id}`);
    if (!res.ok) throw new Error('Food item not found');
    return res.json();
  },

  create: async (data: Food): Promise<Food> => {
    const res = await fetch(`${API_BASE}/api/food`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  update: async (id: string, data: Food): Promise<Food> => {
    const res = await fetch(`${API_BASE}/api/food/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/api/food/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete failed');
  }
};