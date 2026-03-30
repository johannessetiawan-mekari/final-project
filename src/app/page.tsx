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

  if (isLoading) return <div className="flex justify-center p-20 animate-pulse text-black font-bold">Loading Menu...</div>;

  return (
    <main className="p-8 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">Culina Dashboard</h1>
          <p className="text-black">Manage your restaurant inventory</p>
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
          <div key={food.id} className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-black group-hover:text-black transition-colors">{food.name}</h2>
              <span className="bg-blue-50 text-black px-3 py-1 rounded-full text-xs font-bold">${food.price.toFixed(2)}</span>
            </div>
            
            <p className="text-gray-600 text-sm line-clamp-2 mb-2">{food.description}</p>
            
            {/* Ingredients Display */}
            <div className="mb-6 flex-grow">
              <p className="text-[10px] uppercase tracking-wider font-bold text-blue-400 mb-1">Ingredients</p>
              <p className="text-xs text-black italic">
                {food.ingredients && food.ingredients.length > 0 
                  ? food.ingredients.join(', ') 
                  : 'No ingredients listed'}
              </p>
            </div>

            <div className="flex justify-between items-center border-t pt-4 mt-auto">
              <span className="text-xs font-medium text-blue-400">Stock: {food.quantity}</span>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleOpenEdit(food)} 
                  className="text-sm font-bold text-black hover:text-black transition-colors"
                >
                  Edit
                </button>
                <button 
                  onClick={() => {
                    if(confirm('Are you sure you want to delete this?')) {
                        food.id && deleteMutation.mutate(food.id)
                    }
                  }} 
                  className="text-sm font-bold text-red-400 hover:text-red-600 transition-colors"
                >
                  Delete
                </button>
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