import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import VehicleForm from '../components/vehicles/VehicleForm';

const VehicleEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getVehicleById } = useAppContext();
  
  if (!id) {
    return <Navigate to="/vehicles" />;
  }
  
  const vehicle = getVehicleById(id);
  
  if (!vehicle) {
    return <Navigate to="/vehicles" />;
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <VehicleForm mode="edit" initialData={vehicle} />
    </div>
  );
};

export default VehicleEditPage;