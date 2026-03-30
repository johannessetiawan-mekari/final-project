import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { foodService } from '@/services/foodService';
import { Food, ApiErrorResponse } from '@/types/food';

export const useFoods = () => {
  return useQuery({
    queryKey: ['foods'],
    queryFn: foodService.getAll,
  });
};

export const useFood = (id: string) => {
  return useQuery({
    queryKey: ['foods', id],
    queryFn: () => foodService.getById(id),
    enabled: !!id,
  });
};

export const useCreateFood = () => {
  const queryClient = useQueryClient();
  return useMutation<Food, ApiErrorResponse, Food>({
    mutationFn: foodService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foods'] });
    },
  });
};

export const useUpdateFood = () => {
  const queryClient = useQueryClient();
  return useMutation<Food, ApiErrorResponse, { id: string; data: Food }>({
    mutationFn: ({ id, data }) => foodService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['foods'] });
      queryClient.invalidateQueries({ queryKey: ['foods', variables.id] });
    },
  });
};

export const useDeleteFood = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: foodService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foods'] });
    },
  });
};