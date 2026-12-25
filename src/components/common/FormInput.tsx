import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helper?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  error,
  helper,
  id,
  className = '',
  ...props
}) => {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const hasError = !!error;
  
  return (
    <div className={`mb-4 ${className}`}>
      <label 
        htmlFor={inputId} 
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>
      
      <input
        id={inputId}
        className={`
          w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 
          focus:outline-none focus:ring-2 focus:ring-offset-0 
          ${hasError 
            ? 'border-red-300 focus:border-red-300 focus:ring-red-500 text-red-900 placeholder-red-300' 
            : 'border-gray-300 focus:border-blue-300 focus:ring-blue-500'
          }
        `}
        aria-invalid={hasError}
        aria-describedby={helper ? `${inputId}-helper` : undefined}
        {...props}
      />
      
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

export default FormInput;