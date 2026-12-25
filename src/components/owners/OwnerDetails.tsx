import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, ArrowLeft, Car, Plus } from 'lucide-react';
import { Owner, Vehicle } from '../../types';
import { formatDate } from '../../utils/helpers';
import Card from '../common/Card';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Table from '../common/Table';
import EmptyState from '../common/EmptyState';

interface OwnerDetailsProps {
  owner: Owner;
  vehicles: Vehicle[];
  onDelete: () => void;
}

const OwnerDetails: React.FC<OwnerDetailsProps> = ({ owner, vehicles, onDelete }) => {
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const handleDelete = () => {
    onDelete();
    setIsDeleteModalOpen(false);
    navigate('/owners');
  };
  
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
  ];
  
  return (
    <>
      <Card
        title="Owner Details"
        subtitle={`Information about ${owner.name}`}
        className="max-w-2xl mx-auto"
        headerAction={
          <Button 
            variant="ghost" 
            size="sm"
            leftIcon={<ArrowLeft size={16} />}
            onClick={() => navigate('/owners')}
          >
            Back to Owners
          </Button>
        }
      >
        <div className="space-y-6" data-aos="fade-up" data-aos-duration="800">
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Name:</span>
                <span className="block text-gray-900">{owner.name}</span>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-500">Phone:</span>
                <span className="block text-gray-900">{owner.phone}</span>
              </div>
              
              <div className="md:col-span-2">
                <span className="text-sm font-medium text-gray-500">Address:</span>
                <span className="block text-gray-900">{owner.address}</span>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-500">
              <div>Created: {formatDate(owner.createdAt)}</div>
              <div>Last Updated: {formatDate(owner.updatedAt)}</div>
            </div>
          </div>
          
          <div data-aos="fade-up" data-aos-delay="200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Vehicles</h3>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Plus size={16} />}
                onClick={() => navigate('/vehicles/add', { state: { ownerId: owner.id } })}
              >
                Add Vehicle
              </Button>
            </div>
            
            {vehicles.length === 0 ? (
              <EmptyState
                title="No Vehicles"
                description={`${owner.name} doesn't have any vehicles yet.`}
                icon={<Car size={24} />}
                actionText="Add Vehicle"
                actionLink="/vehicles/add"
              />
            ) : (
              <Table
                columns={vehicleColumns}
                data={vehicles}
                keyExtractor={(item) => item.id}
                onRowClick={(vehicle) => navigate(`/vehicles/${vehicle.id}`)}
              />
            )}
          </div>
          
          <div className="flex justify-end space-x-4" data-aos="fade-up" data-aos-delay="300">
            <Button
              variant="danger"
              leftIcon={<Trash2 size={16} />}
              onClick={() => setIsDeleteModalOpen(true)}
            >
              Delete
            </Button>
            
            <Button
              variant="primary"
              leftIcon={<Edit size={16} />}
              onClick={() => navigate(`/owners/edit/${owner.id}`)}
            >
              Edit
            </Button>
          </div>
        </div>
      </Card>
      
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Owner
            </Button>
          </div>
        }
      >
        <div className="py-4">
          <p className="text-gray-700">Are you sure you want to delete this owner?</p>
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <p className="font-medium">{owner.name}</p>
            <p className="text-sm text-gray-500">{owner.phone}</p>
            <p className="text-sm text-gray-500">{owner.address}</p>
          </div>
          {vehicles.length > 0 && (
            <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-md">
              <p className="font-medium">Warning</p>
              <p className="text-sm">
                This owner has {vehicles.length} associated {vehicles.length === 1 ? 'vehicle' : 'vehicles'}.
                Deleting this owner will also delete all associated vehicles.
              </p>
            </div>
          )}
          <p className="mt-4 text-sm text-red-600">
            This action cannot be undone.
          </p>
        </div>
      </Modal>
    </>
  );
};

export default OwnerDetails;