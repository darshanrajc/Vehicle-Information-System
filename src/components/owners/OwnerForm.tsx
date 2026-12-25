import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ArrowLeft, Save } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Owner } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import { isValidOwner } from '../../utils/helpers';

interface OwnerFormProps {
  initialData?: Owner;
  mode: 'add' | 'edit';
}

const OwnerForm: React.FC<OwnerFormProps> = ({ initialData, mode }) => {
  const navigate = useNavigate();
  const { addOwner, updateOwner } = useAppContext();
  
  const [formData, setFormData] = useState<Partial<Owner>>({
    name: '',
    address: '',
    phone: '',
    ...initialData
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (field: keyof Owner, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for the field being changed
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };
  
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.address?.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s+()\-]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate network delay
    setTimeout(() => {
      try {
        if (mode === 'add' && isValidOwner(formData as Owner)) {
          const newId = addOwner(formData as Omit<Owner, 'id' | 'createdAt' | 'updatedAt'>);
          navigate(`/owners/${newId}`);
        } else if (mode === 'edit' && initialData && isValidOwner(formData as Owner)) {
          updateOwner({
            ...initialData,
            ...formData,
          } as Owner);
          navigate(`/owners/${initialData.id}`);
        }
      } catch (error) {
        console.error("Error saving owner:", error);
        setErrors(prev => ({ ...prev, form: 'An error occurred while saving the owner' }));
      } finally {
        setIsSubmitting(false);
      }
    }, 500);
  };
  
  return (
    <Card
      title={mode === 'add' ? 'Add New Owner' : 'Edit Owner'}
      subtitle={mode === 'add' ? 'Create a new owner record' : 'Update owner information'}
      className="max-w-2xl mx-auto"
      headerAction={
        <Button 
          variant="ghost" 
          size="sm"
          leftIcon={<ArrowLeft size={16} />}
          onClick={() => navigate(-1)}
        >
          Back
        </Button>
      }
    >
      <form onSubmit={handleSubmit} data-aos="fade-up" data-aos-duration="700">
        <div className="grid grid-cols-1 gap-4">
          <FormInput
            label="Full Name"
            value={formData.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
            placeholder="John Doe"
            required
          />
          
          <FormInput
            label="Address"
            value={formData.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            error={errors.address}
            placeholder="123 Main St, Springfield"
            required
          />
          
          <FormInput
            label="Phone Number"
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={errors.phone}
            placeholder="+1 (555) 123-4567"
            required
          />
        </div>
        
        {errors.form && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md border border-red-200">
            {errors.form}
          </div>
        )}
        
        <div className="mt-6 flex justify-end space-x-4">
          <Button
            variant="secondary"
            onClick={() => navigate(-1)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            leftIcon={<Save size={16} />}
          >
            {mode === 'add' ? 'Create Owner' : 'Update Owner'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default OwnerForm;