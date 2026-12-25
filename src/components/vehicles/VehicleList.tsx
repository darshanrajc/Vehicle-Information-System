import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Car, RefreshCw, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Vehicle } from '../../types';
import Table from '../common/Table';
import Button from '../common/Button';
import SearchBox from '../common/SearchBox';
import EmptyState from '../common/EmptyState';

const VehicleList: React.FC = () => {
  const navigate = useNavigate();
  const { vehicles, owners, getOwnerById } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>(vehicles);
  
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredVehicles(vehicles);
    } else {
      const lowerTerm = searchTerm.toLowerCase();
      setFilteredVehicles(
        vehicles.filter(vehicle => 
          vehicle.registrationNumber.toLowerCase().includes(lowerTerm) ||
          vehicle.brand.toLowerCase().includes(lowerTerm) ||
          vehicle.model.toLowerCase().includes(lowerTerm) ||
          vehicle.color.toLowerCase().includes(lowerTerm) ||
          vehicle.year.toString().includes(searchTerm) ||
          getOwnerName(vehicle.ownerId).toLowerCase().includes(lowerTerm)
        )
      );
    }
  }, [searchTerm, vehicles]);

  const getOwnerName = (ownerId: string): string => {
    const owner = getOwnerById(ownerId);
    return owner ? owner.name : 'Unknown';
  };

  const columns = [
    {
      header: 'Registration',
      accessor: 'registrationNumber',
      cell: (vehicle: Vehicle) => (
        <div className="font-medium text-gray-900">{vehicle.registrationNumber}</div>
      ),
    },
    {
      header: 'Brand',
      accessor: 'brand',
    },
    {
      header: 'Model',
      accessor: 'model',
    },
    {
      header: 'Year',
      accessor: 'year',
    },
    {
      header: 'Color',
      accessor: 'color',
      cell: (vehicle: Vehicle) => (
        <div className="flex items-center">
          <div 
            className="w-4 h-4 mr-2 rounded-full border border-gray-300" 
            style={{ backgroundColor: vehicle.color.toLowerCase() }}
          ></div>
          {vehicle.color}
        </div>
      ),
    },
    {
      header: 'Owner',
      accessor: (vehicle: Vehicle) => getOwnerName(vehicle.ownerId),
      cell: (vehicle: Vehicle) => (
        <div 
          className="flex items-center text-blue-600 hover:text-blue-800 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            const owner = getOwnerById(vehicle.ownerId);
            if (owner) {
              navigate(`/owners/${owner.id}`);
            }
          }}
        >
          <User className="h-4 w-4 inline mr-1" />
          {getOwnerName(vehicle.ownerId)}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6" data-aos="fade-up">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
        <SearchBox
          placeholder="Search vehicles..."
          value={searchTerm}
          onChange={setSearchTerm}
          className="w-full sm:w-auto sm:min-w-[300px]"
        />
        
        <div className="flex space-x-2 w-full sm:w-auto">
          <Button
            variant="primary"
            leftIcon={<Plus size={16} />}
            onClick={() => navigate('/vehicles/add')}
          >
            Add Vehicle
          </Button>
        </div>
      </div>
      
      {vehicles.length === 0 ? (
        <EmptyState
          title="No Vehicles Found"
          description="There are no vehicles in the system yet. Add your first vehicle to get started."
          icon={<Car size={24} />}
          actionText="Add Vehicle"
          actionLink="/vehicles/add"
        />
      ) : filteredVehicles.length === 0 ? (
        <EmptyState
          title="No Results Found"
          description={`No vehicles matching "${searchTerm}" were found. Try a different search term.`}
          icon={<RefreshCw size={24} />}
          actionText="Clear Search"
          onAction={() => setSearchTerm('')}
        />
      ) : (
        <div data-aos="fade-up" data-aos-delay="100">
          <div className="mb-2 text-sm text-gray-500">
            Showing {filteredVehicles.length} of {vehicles.length} vehicles
          </div>
          <Table
            columns={columns}
            data={filteredVehicles}
            keyExtractor={(item) => item.id}
            onRowClick={(vehicle) => navigate(`/vehicles/${vehicle.id}`)}
          />
        </div>
      )}
    </div>
  );
};

export default VehicleList;