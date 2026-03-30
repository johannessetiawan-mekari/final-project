'use client';
import { useState } from 'react';
import { useFoods, useCreateFood, useUpdateFood, useDeleteFood } from '@/hooks/useFood';
import { Food } from '@/types/food';
import Modal from '@/components/ui/Modal';
import FoodForm from '@/components/FoodForm';

export default function FoodDashboard() {
  const { data: foods, isLoading } = useFoods();
  const createMutation = useCreateFood();
  const updateMutation = useUpdateFood();
  const deleteMutation = useDeleteFood();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  const handleOpenEdit = (food: Food) => {
    setSelectedFood(food);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedFood(null);
  };

  const handleFormSubmit = (data: Food) => {
    if (selectedFood?.id) {
      updateMutation.mutate({ id: selectedFood.id, data }, { onSuccess: handleClose });
    } else {
      createMutation.mutate(data, { onSuccess: handleClose });
    }
  };

  if (isLoading) return <div className="flex justify-center p-20 animate-pulse text-blue-500">Loading Menu...</div>;

  return (
    <main className="p-8 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">Culina Dashboard</h1>
          <p className="text-blue-500">Manage your restaurant inventory</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          + Add New Food
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods?.map((food) => (
          <div key={food.id} className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-blue-800 group-hover:text-blue-600 transition-colors">{food.name}</h2>
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">${food.price}</span>
            </div>
            <p className="text-blue-500 text-sm line-clamp-2 mb-6">{food.description}</p>
            <div className="flex justify-between items-center border-t pt-4">
              <span className="text-xs font-medium text-blue-400">Stock: {food.quantity}</span>
              <div className="flex gap-2">
                <button onClick={() => handleOpenEdit(food)} className="text-sm font-bold text-blue-600 hover:text-blue-600">Edit</button>
                <button onClick={() => food.id && deleteMutation.mutate(food.id)} className="text-sm font-bold text-red-400 hover:text-red-600">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={handleClose} 
        title={selectedFood ? 'Edit Food Item' : 'Add New Food'}
      >
        <FoodForm 
          initialData={selectedFood || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleClose}
          isPending={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </main>
  );
}