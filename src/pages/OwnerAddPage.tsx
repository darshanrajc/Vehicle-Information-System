import React from 'react';
import OwnerForm from '../components/owners/OwnerForm';

const OwnerAddPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <OwnerForm mode="add" />
    </div>
  );
};

export default OwnerAddPage;