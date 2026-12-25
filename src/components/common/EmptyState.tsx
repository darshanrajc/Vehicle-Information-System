import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionText?: string;
  actionLink?: string;
  onAction?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  actionText,
  actionLink,
  onAction,
}) => {
  return (
    <div className="text-center py-12 px-4 bg-white rounded-lg border border-gray-200 shadow-sm">
      {icon && <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-4">{icon}</div>}
      
      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">{description}</p>
      
      {(actionText && actionLink) && (
        <div className="mt-6">
          <Link to={actionLink}>
            <Button variant="primary">{actionText}</Button>
          </Link>
        </div>
      )}
      
      {(actionText && onAction) && (
        <div className="mt-6">
          <Button variant="primary" onClick={onAction}>{actionText}</Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;