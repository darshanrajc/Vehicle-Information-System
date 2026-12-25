import React from 'react';
import OwnerList from '../components/owners/OwnerList';

const OwnersPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" data-aos="fade-right">Owner Management</h1>
      <OwnerList />
    </div>
  );
};

export default OwnersPage;