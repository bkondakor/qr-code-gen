import type { InputHTMLAttributes } from 'react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export function Checkbox({ label, className = '', id, ...props }: CheckboxProps) {
  const checkboxId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <label htmlFor={checkboxId} className={`inline-flex items-center gap-2 cursor-pointer ${className}`}>
      <input
        id={checkboxId}
        type="checkbox"
        className="h-4 w-4 rounded border-gray-300 text-blue-600 shadow-sm focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-0"
        {...props}
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
}
