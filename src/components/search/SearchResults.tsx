import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, User, AlertCircle } from 'lucide-react';
import { Vehicle, Owner } from '../../types';
import Table from '../common/Table';
import Card from '../common/Card';

interface SearchResultsProps {
  vehicleResults: Vehicle[];
  ownerResults: Owner[];
  searchTerm: string;
  searchType: 'vehicle' | 'owner';
  getOwnerName: (ownerId: string) => string;
  getVehicleCount: (ownerId: string) => number;
}

const SearchResults: React.FC<SearchResultsProps> = ({
  vehicleResults,
  ownerResults,
  searchTerm,
  searchType,
  getOwnerName,
  getVehicleCount,
}) => {
  const navigate = useNavigate();
  
  const vehicleColumns = [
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
            navigate(`/owners/${vehicle.ownerId}`);
          }}
        >
          <User className="h-4 w-4 inline mr-1" />
          {getOwnerName(vehicle.ownerId)}
        </div>
      ),
    },
  ];
  
  const ownerColumns = [
    {
      header: 'Name',
      accessor: 'name',
      cell: (owner: Owner) => (
        <div className="font-medium text-gray-900">{owner.name}</div>
      ),
    },
    {
      header: 'Address',
      accessor: 'address',
    },
    {
      header: 'Phone',
      accessor: 'phone',
    },
    {
      header: 'Vehicles',
      accessor: (owner: Owner) => getVehicleCount(owner.id),
      cell: (owner: Owner) => {
        const count = getVehicleCount(owner.id);
        return (
          <div className="flex items-center">
            <Car className="h-4 w-4 inline mr-1 text-blue-500" />
            <span>{count} {count === 1 ? 'vehicle' : 'vehicles'}</span>
          </div>
        );
      },
    },
  ];

  if (!searchTerm) {
    return null;
  }

  const showNoResults = (searchType === 'vehicle' && vehicleResults.length === 0) || 
                        (searchType === 'owner' && ownerResults.length === 0);

  if (showNoResults) {
    return (
      <Card>
        <div className="flex items-center p-4 bg-yellow-50 rounded-lg">
          <AlertCircle className="text-yellow-500 mr-3" size={24} />
          <div>
            <h3 className="font-medium text-yellow-800">No results found</h3>
            <p className="text-sm text-yellow-700">
              No {searchType}s were found matching "{searchTerm}". Try a different search term.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6" data-aos="fade-up">
      {searchType === 'vehicle' && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            <Car className="inline mr-2" size={20} />
            Found {vehicleResults.length} vehicles matching "{searchTerm}"
          </h2>
          <Table
            columns={vehicleColumns}
            data={vehicleResults}
            keyExtractor={(item) => item.id}
            onRowClick={(vehicle) => navigate(`/vehicles/${vehicle.id}`)}
          />
        </div>
      )}
      
      {searchType === 'owner' && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            <User className="inline mr-2" size={20} />
            Found {ownerResults.length} owners matching "{searchTerm}"
          </h2>
          <Table
            columns={ownerColumns}
            data={ownerResults}
            keyExtractor={(item) => item.id}
            onRowClick={(owner) => navigate(`/owners/${owner.id}`)}
          />
        </div>
      )}
    </div>
  );
};

export default SearchResults;