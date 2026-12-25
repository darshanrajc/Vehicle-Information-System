import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, RefreshCw, Car } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Owner } from '../../types';
import Table from '../common/Table';
import Button from '../common/Button';
import SearchBox from '../common/SearchBox';
import EmptyState from '../common/EmptyState';
import LoadingSpinner from '../common/LoadingSpinner';

const OwnerList: React.FC = () => {
  const navigate = useNavigate();
  const { owners, getVehiclesByOwnerId, isLoading } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOwners, setFilteredOwners] = useState<Owner[]>(owners);
  const [isSearching, setIsSearching] = useState(false);
  
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredOwners(owners);
      setIsSearching(false);
    } else {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const lowerTerm = searchTerm.toLowerCase();
        setFilteredOwners(
          owners.filter(owner => 
            owner.name.toLowerCase().includes(lowerTerm) ||
            owner.address.toLowerCase().includes(lowerTerm) ||
            owner.phone.includes(searchTerm)
          )
        );
        setIsSearching(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [searchTerm, owners]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-gray-600">Loading owners...</p>
        </div>
      </div>
    );
  }

  const getVehicleCount = (ownerId: string): number => {
    return getVehiclesByOwnerId(ownerId).length;
  };

  const columns = [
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

  return (
    <div className="space-y-6" data-aos="fade-up">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
        <SearchBox
          placeholder="Search owners..."
          value={searchTerm}
          onChange={setSearchTerm}
          className="w-full sm:w-auto sm:min-w-[300px]"
        />
        
        <div className="flex space-x-2 w-full sm:w-auto">
          <Button
            variant="primary"
            leftIcon={<Plus size={16} />}
            onClick={() => navigate('/owners/add')}
          >
            Add Owner
          </Button>
        </div>
      </div>
      
      {isSearching ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="md" />
        </div>
      ) : owners.length === 0 ? (
        <EmptyState
          title="No Owners Found"
          description="There are no owners in the system yet. Add your first owner to get started."
          icon={<Users size={24} />}
          actionText="Add Owner"
          actionLink="/owners/add"
        />
      ) : filteredOwners.length === 0 ? (
        <EmptyState
          title="No Results Found"
          description={`No owners matching "${searchTerm}" were found. Try a different search term.`}
          icon={<RefreshCw size={24} />}
          actionText="Clear Search"
          onAction={() => setSearchTerm('')}
        />
      ) : (
        <div data-aos="fade-up" data-aos-delay="100">
          <div className="mb-2 text-sm text-gray-500">
            Showing {filteredOwners.length} of {owners.length} owners
          </div>
          <Table
            columns={columns}
            data={filteredOwners}
            keyExtractor={(item) => item.id}
            onRowClick={(owner) => navigate(`/owners/${owner.id}`)}
          />
        </div>
      )}
    </div>
  );
};

export default OwnerList;