'use client';
import { useState } from 'react';
import { Food, FoodValidationSchema } from '@/types/food';
import Input from './ui/Input';

interface FoodFormProps {
  initialData?: Food;
  onSubmit: (data: Food) => void;
  onCancel: () => void;
  isPending: boolean;
}

export default function FoodForm({ initialData, onSubmit, onCancel, isPending }: FoodFormProps) {
  const [formData, setFormData] = useState<Food>(initialData || {
    name: '', description: '', price: 0, quantity: 0, ingredients: []
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = FoodValidationSchema.safeParse(formData);
    if (!result.success) {
      setErrors(result.error.flatten(i => i.message).fieldErrors);
      return;
    }
    onSubmit(result.data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Name" value={formData.name} error={errors.name} onChange={e => setFormData({...formData, name: e.target.value})} />
      <Input label="Price" type="number" step="0.01" value={formData.price} error={errors.price} onChange={e => {
            const val = e.target.value;
            setFormData({ ...formData, price: val === "" ? NaN : parseFloat(val) });
        }} />
      <Input label="Quantity" type="number" value={formData.quantity} error={errors.quantity} onChange={e => {
            const val = e.target.value;
            setFormData({ ...formData, quantity: val === "" ? NaN : parseInt(val) });
        }} />
      <div className="flex flex-col gap-1 mb-6">
        <label className="text-sm font-medium text-blue-700">Description</label>
        <textarea 
          className="px-3 py-2 border border-gray-300 rounded-lg h-24 text-blue-700"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
        />
      </div>
      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-blue-600 font-medium">Cancel</button>
        <button type="submit" disabled={isPending} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300">
          {isPending ? 'Saving...' : 'Save Food'}
        </button>
      </div>
    </form>
  );
}