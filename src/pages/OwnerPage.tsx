import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import OwnerDetails from '../components/owners/OwnerDetails';

const OwnerPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getOwnerById, getVehiclesByOwnerId, deleteOwner } = useAppContext();
  
  if (!id) {
    return <Navigate to="/owners" />;
  }
  
  const owner = getOwnerById(id);
  
  if (!owner) {
    return <Navigate to="/owners" />;
  }
  
  const vehicles = getVehiclesByOwnerId(id);
  
  const handleDelete = () => {
    deleteOwner(id);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <OwnerDetails 
        owner={owner} 
        vehicles={vehicles} 
        onDelete={handleDelete} 
      />
    </div>
  );
};

export default OwnerPage;