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
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const handleAddIngredient = () => {
    if (!currentIngredient.trim()) return;
    
    setFormData(prev => ({
      ...prev,
      ingredients: [...(prev.ingredients || []), currentIngredient.trim()]
    }));
    setCurrentIngredient('');
  };

  const handleRemoveIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients?.filter((_, i) => i !== index)
    }));
  };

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
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Name" value={formData.name} error={errors.name} onChange={e => setFormData({...formData, name: e.target.value})} />
      
      <div className="grid grid-cols-2 gap-4">
        <Input label="Price" type="number" step="0.01" value={formData.price} error={errors.price} onChange={e => setFormData({ ...formData, price: e.target.value === "" ? NaN : parseFloat(e.target.value) })} />
        <Input label="Quantity" type="number" value={formData.quantity} error={errors.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value === "" ? NaN : parseInt(e.target.value) })} />
      </div>

      {/* Ingredients Section */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-black">Ingredients</label>
        <div className="flex gap-2">
          <input 
            type="text"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black"
            placeholder="Add ingredient (e.g. Garlic)"
            value={currentIngredient}
            onChange={(e) => setCurrentIngredient(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddIngredient();
                }
            }}
          />
          <button 
            type="button" 
            onClick={handleAddIngredient}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-bold"
          >
            Add
          </button>
        </div>
        
        {/* Ingredient Tags Display */}
        <div className="flex flex-wrap gap-2 mt-1">
          {formData.ingredients?.map((ing, idx) => (
            <span key={idx} className="flex items-center gap-1 bg-blue-50 text-black px-3 py-1 rounded-full text-sm font-medium border border-blue-100">
              {ing}
              <button 
                type="button" 
                onClick={() => handleRemoveIngredient(idx)}
                className="hover:text-red-500 ml-1 font-bold"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Description</label>
        <textarea 
          className="px-3 py-2 border border-gray-300 rounded-lg h-24 text-gray-800"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-gray-500 font-medium">Cancel</button>
        <button type="submit" disabled={isPending} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 font-bold">
          {isPending ? 'Saving...' : 'Save Food'}
        </button>
      </div>
    </form>
  );
}