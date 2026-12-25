import React from 'react';
import VehicleList from '../components/vehicles/VehicleList';

const VehiclesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" data-aos="fade-right">Vehicle Management</h1>
      <VehicleList />
    </div>
  );
};

export default VehiclesPage;