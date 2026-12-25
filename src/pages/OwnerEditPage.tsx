import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import OwnerForm from '../components/owners/OwnerForm';

const OwnerEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getOwnerById } = useAppContext();
  
  if (!id) {
    return <Navigate to="/owners" />;
  }
  
  const owner = getOwnerById(id);
  
  if (!owner) {
    return <Navigate to="/owners" />;
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <OwnerForm mode="edit" initialData={owner} />
    </div>
  );
};

export default OwnerEditPage;