// src/components/ui/Input.tsx

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string[];
}

export default function Input({ label, error, value, ...props }: InputProps) {
  // Check if value is NaN. If it is, cast to empty string to keep React happy.
  const sanitizedValue = typeof value === 'number' && isNaN(value) ? "" : value;

  return (
    <div className="flex flex-col gap-1 mb-4">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input 
        {...props} 
        value={sanitizedValue}
        className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition text-blue-500 ${
          error ? 'border-red-500 shadow-sm shadow-red-100' : 'border-gray-300'
        }`}
      />
      {error && <span className="text-xs text-red-500 font-medium">{error[0]}</span>}
    </div>
  );
}