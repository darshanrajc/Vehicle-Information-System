import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface FormSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label: string;
  options: Option[];
  error?: string;
  helper?: string;
  onChange: (value: string) => void;
}

const FormSelect: React.FC<FormSelectProps> = ({
  label,
  options,
  error,
  helper,
  id,
  value,
  onChange,
  className = '',
  ...props
}) => {
  const inputId = id || `select-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const hasError = !!error;
  
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };
  
  return (
    <div className={`mb-4 ${className}`}>
      <label 
        htmlFor={inputId} 
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>
      
      <select
        id={inputId}
        value={value}
        onChange={handleChange}
        className={`
          w-full px-3 py-2 border rounded-md shadow-sm bg-white
          focus:outline-none focus:ring-2 focus:ring-offset-0 
          ${hasError 
            ? 'border-red-300 focus:border-red-300 focus:ring-red-500 text-red-900' 
            : 'border-gray-300 focus:border-blue-300 focus:ring-blue-500'
          }
        `}
        aria-invalid={hasError}
        aria-describedby={helper ? `${inputId}-helper` : undefined}
        {...props}
      >
        <option value="" disabled>Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {helper && !error && (
        <p className="mt-1 text-sm text-gray-500" id={`${inputId}-helper`}>
          {helper}
        </p>
      )}
      
      {error && (
        <p className="mt-1 text-sm text-red-600" id={`${inputId}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

export default FormSelect;