import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, ArrowLeft, User, AlertCircle } from 'lucide-react';
import { Vehicle, Owner } from '../../types';
import { formatDate } from '../../utils/helpers';
import Card from '../common/Card';
import Button from '../common/Button';
import Modal from '../common/Modal';

interface VehicleDetailsProps {
  vehicle: Vehicle;
  owner?: Owner;
  onDelete: () => void;
}

const VehicleDetails: React.FC<VehicleDetailsProps> = ({ vehicle, owner, onDelete }) => {
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const handleDelete = () => {
    onDelete();
    setIsDeleteModalOpen(false);
    navigate('/vehicles');
  };
  
  return (
    <>
      <Card
        title="Vehicle Details"
        subtitle={`Information about ${vehicle.brand} ${vehicle.model}`}
        className="max-w-2xl mx-auto"
        headerAction={
          <Button 
            variant="ghost" 
            size="sm"
            leftIcon={<ArrowLeft size={16} />}
            onClick={() => navigate('/vehicles')}
          >
            Back to Vehicles
          </Button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="fade-up" data-aos-duration="800">
          <div>
            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Vehicle Information</h3>
              
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-gray-500">Registration Number:</span>
                  <span className="block text-gray-900">{vehicle.registrationNumber}</span>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500">Brand:</span>
                  <span className="block text-gray-900">{vehicle.brand}</span>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500">Model:</span>
                  <span className="block text-gray-900">{vehicle.model}</span>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500">Year:</span>
                  <span className="block text-gray-900">{vehicle.year}</span>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500">Color:</span>
                  <div className="flex items-center mt-1">
                    <div 
                      className="w-6 h-6 mr-2 rounded-full border border-gray-300" 
                      style={{ backgroundColor: vehicle.color.toLowerCase() }}
                    ></div>
                    <span className="text-gray-900">{vehicle.color}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-sm text-gray-500">
              <div>Created: {formatDate(vehicle.createdAt)}</div>
              <div>Last Updated: {formatDate(vehicle.updatedAt)}</div>
            </div>
          </div>
          
          <div>
            {owner ? (
              <div className="bg-blue-50 p-4 rounded-lg" data-aos="fade-left" data-aos-delay="200">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">Owner Information</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`/owners/${owner.id}`)}
                  >
                    <User size={16} className="mr-1" /> View Profile
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Name:</span>
                    <span className="block text-gray-900">{owner.name}</span>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-500">Address:</span>
                    <span className="block text-gray-900">{owner.address}</span>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-500">Phone:</span>
                    <span className="block text-gray-900">{owner.phone}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 p-4 rounded-lg flex items-start">
                <AlertCircle className="text-yellow-500 mr-2 mt-0.5" size={18} />
                <div>
                  <h3 className="font-medium text-yellow-800">Owner Not Found</h3>
                  <p className="text-sm text-yellow-700">
                    The owner information for this vehicle is missing or has been deleted.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-6 flex justify-end space-x-4" data-aos="fade-up" data-aos-delay="300">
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
            onClick={() => navigate(`/vehicles/edit/${vehicle.id}`)}
          >
            Edit
          </Button>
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
              Delete Vehicle
            </Button>
          </div>
        }
      >
        <div className="py-4">
          <p className="text-gray-700">Are you sure you want to delete this vehicle?</p>
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <p className="font-medium">{vehicle.brand} {vehicle.model}</p>
            <p className="text-sm text-gray-500">Registration: {vehicle.registrationNumber}</p>
          </div>
          <p className="mt-4 text-sm text-red-600">
            This action cannot be undone.
          </p>
        </div>
      </Modal>
    </>
  );
};

export default VehicleDetails;