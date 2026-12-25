import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import VehicleDetails from '../components/vehicles/VehicleDetails';

const VehiclePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getVehicleById, getOwnerById, deleteVehicle } = useAppContext();
  
  if (!id) {
    return <Navigate to="/vehicles" />;
  }
  
  const vehicle = getVehicleById(id);
  
  if (!vehicle) {
    return <Navigate to="/vehicles" />;
  }
  
  const owner = getOwnerById(vehicle.ownerId);
  
  const handleDelete = () => {
    deleteVehicle(id);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <VehicleDetails 
        vehicle={vehicle} 
        owner={owner} 
        onDelete={handleDelete} 
      />
    </div>
  );
};

export default VehiclePage;