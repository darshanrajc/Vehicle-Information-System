import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, ArrowLeft, Save } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Vehicle } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import FormSelect from '../common/FormSelect';
import { isValidVehicle, isRegistrationNumberUnique } from '../../utils/helpers';

interface VehicleFormProps {
  initialData?: Vehicle;
  mode: 'add' | 'edit';
}

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 25 }, (_, i) => {
  const year = currentYear - i;
  return { value: year.toString(), label: year.toString() };
});

const VehicleForm: React.FC<VehicleFormProps> = ({ initialData, mode }) => {
  const navigate = useNavigate();
  const { owners, vehicles, addVehicle, updateVehicle } = useAppContext();
  
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    registrationNumber: '',
    brand: '',
    model: '',
    year: currentYear,
    color: '',
    ownerId: '',
    ...initialData
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const ownerOptions = owners.map(owner => ({
    value: owner.id,
    label: owner.name
  }));
  
  const handleChange = (field: keyof Vehicle, value: string | number) => {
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
    
    if (!formData.registrationNumber?.trim()) {
      newErrors.registrationNumber = 'Registration number is required';
    }
    
    if (!formData.brand?.trim()) {
      newErrors.brand = 'Brand is required';
    }
    
    if (!formData.model?.trim()) {
      newErrors.model = 'Model is required';
    }
    
    if (!formData.year) {
      newErrors.year = 'Year is required';
    }
    
    if (!formData.color?.trim()) {
      newErrors.color = 'Color is required';
    }
    
    if (!formData.ownerId?.trim()) {
      newErrors.ownerId = 'Owner is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Check registration number uniqueness here, where we have access to the context
    if (!isRegistrationNumberUnique(vehicles, formData.registrationNumber!, initialData?.id)) {
      setErrors(prev => ({
        ...prev,
        registrationNumber: 'Registration number must be unique'
      }));
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate network delay
    setTimeout(() => {
      try {
        if (mode === 'add' && isValidVehicle(formData as Vehicle)) {
          const newId = addVehicle(formData as Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>);
          navigate(`/vehicles/${newId}`);
        } else if (mode === 'edit' && initialData && isValidVehicle(formData as Vehicle)) {
          updateVehicle({
            ...initialData,
            ...formData,
          } as Vehicle);
          navigate(`/vehicles/${initialData.id}`);
        }
      } catch (error) {
        console.error("Error saving vehicle:", error);
        setErrors(prev => ({ ...prev, form: 'An error occurred while saving the vehicle' }));
      } finally {
        setIsSubmitting(false);
      }
    }, 500);
  };
  
  return (
    <Card
      title={mode === 'add' ? 'Add New Vehicle' : 'Edit Vehicle'}
      subtitle={mode === 'add' ? 'Create a new vehicle record' : 'Update vehicle information'}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Registration Number"
            value={formData.registrationNumber || ''}
            onChange={(e) => handleChange('registrationNumber', e.target.value)}
            error={errors.registrationNumber}
            placeholder="ABC-1234"
            required
          />
          
          <FormInput
            label="Brand"
            value={formData.brand || ''}
            onChange={(e) => handleChange('brand', e.target.value)}
            error={errors.brand}
            placeholder="Toyota"
            required
          />
          
          <FormInput
            label="Model"
            value={formData.model || ''}
            onChange={(e) => handleChange('model', e.target.value)}
            error={errors.model}
            placeholder="Corolla"
            required
          />
          
          <FormSelect
            label="Year"
            options={yearOptions}
            value={formData.year ? formData.year.toString() : ''}
            onChange={(value) => handleChange('year', parseInt(value, 10))}
            error={errors.year}
            required
          />
          
          <FormInput
            label="Color"
            value={formData.color || ''}
            onChange={(e) => handleChange('color', e.target.value)}
            error={errors.color}
            placeholder="Blue"
            required
          />
          
          <FormSelect
            label="Owner"
            options={ownerOptions}
            value={formData.ownerId || ''}
            onChange={(value) => handleChange('ownerId', value)}
            error={errors.ownerId}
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
            {mode === 'add' ? 'Create Vehicle' : 'Update Vehicle'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default VehicleForm;