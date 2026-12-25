import React from 'react';
import { useLocation } from 'react-router-dom';
import VehicleForm from '../components/vehicles/VehicleForm';

const VehicleAddPage: React.FC = () => {
  const location = useLocation();
  const initialData = location.state as { ownerId?: string } || {};
  
  return (
    <div className="container mx-auto px-4 py-8">
      <VehicleForm mode="add" initialData={initialData} />
    </div>
  );
};

export default VehicleAddPage;