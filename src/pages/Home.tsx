import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Users, Database, Search, Activity, Shield, Settings, Truck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { owners, vehicles, generateData, isLoading } = useAppContext();
  
  useEffect(() => {
    if (owners.length === 0 && vehicles.length === 0) {
      generateData(100);
    }
  }, []);
  
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [sampleCount, setSampleCount] = useState<number>(100);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleGenerateData = () => {
    setIsGenerating(true);
    generateData(sampleCount);
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerateModalOpen(false);
    }, 1500);
  };
  
  const features = [
    {
      title: 'Vehicle Management',
      description: 'Register, update, and track all vehicles in the system.',
      icon: <Car className="h-8 w-8 text-blue-500" />,
      action: () => navigate('/vehicles'),
    },
    {
      title: 'Owner Information',
      description: 'Maintain detailed records of all vehicle owners.',
      icon: <Users className="h-8 w-8 text-green-500" />,
      action: () => navigate('/owners'),
    },
    {
      title: 'Advanced Search',
      description: 'Quickly find vehicles or owners with powerful search capabilities.',
      icon: <Search className="h-8 w-8 text-purple-500" />,
      action: () => navigate('/search'),
    },
    {
      title: 'Data Analytics',
      description: 'Visualize and analyze vehicle and owner statistics.',
      icon: <Activity className="h-8 w-8 text-red-500" />,
      action: () => null,
      comingSoon: true,
    },
    {
      title: 'Security & Permissions',
      description: 'Control access with fine-grained permissions.',
      icon: <Shield className="h-8 w-8 text-yellow-500" />,
      action: () => null,
      comingSoon: true,
    },
    {
      title: 'System Configuration',
      description: 'Customize settings to match your workflow.',
      icon: <Settings className="h-8 w-8 text-gray-500" />,
      action: () => null,
      comingSoon: true,
    },
  ];
  
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="py-12 md:py-20" data-aos="fade-up">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              SAR Vehicle Information System
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              A comprehensive platform for managing vehicles and their owners in search and rescue operations.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Car size={20} />}
                onClick={() => navigate('/vehicles')}
              >
                View Vehicles
              </Button>
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Users size={20} />}
                onClick={() => navigate('/owners')}
              >
                View Owners
              </Button>
            </div>
            <div className="mt-8 flex items-center space-x-6">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-blue-600">{vehicles.length}</span>
                <span className="text-sm text-gray-500">Vehicles</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-green-600">{owners.length}</span>
                <span className="text-sm text-gray-500">Owners</span>
              </div>
              <div>
                {owners.length === 0 && vehicles.length === 0 && (
                  <Button 
                    variant="info" 
                    leftIcon={<Database size={16} />}
                    onClick={() => setIsGenerateModalOpen(true)}
                    isLoading={isLoading}
                  >
                    Generate Sample Data
                  </Button>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-200 rounded-lg transform rotate-3 animate-pulse"></div>
              <div className="absolute top-6 -right-6 w-48 h-48 bg-green-200 rounded-lg transform -rotate-6 animate-pulse-slow"></div>
              <div className="relative">
                <div className="bg-white p-4 rounded-lg shadow-lg">
                  <Truck className="h-24 w-24 mx-auto text-blue-600 mb-4" />
                  <h3 className="text-xl font-semibold text-center">SAR Vehicle System</h3>
                  <p className="text-gray-500 text-center">Centralized vehicle management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-12" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              isHoverable={!feature.comingSoon}
              className={feature.comingSoon ? 'opacity-70' : ''}
            >
              <div 
                className="flex flex-col items-center text-center cursor-pointer"
                onClick={feature.comingSoon ? undefined : feature.action}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 relative">
                  {feature.title}
                  {feature.comingSoon && (
                    <span className="absolute -top-3 -right-3 bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-12 bg-blue-100 rounded-lg my-12" data-aos="fade-up">
        <div className="text-center px-4 sm:px-8 md:px-16">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Begin managing your vehicles and owners with our intuitive system designed for search and rescue operations.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/vehicles/add')}
            >
              Add Your First Vehicle
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/owners/add')}
            >
              Register an Owner
            </Button>
          </div>
        </div>
      </section>
      
      <Modal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        title="Generate Sample Data"
        footer={
          <div className="flex justify-end space-x-3">
            <Button 
              variant="secondary" 
              onClick={() => setIsGenerateModalOpen(false)}
              disabled={isGenerating}
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleGenerateData}
              isLoading={isGenerating}
            >
              Generate Data
            </Button>
          </div>
        }
      >
        <div className="py-4">
          <p className="text-gray-700 mb-4">
            Generate random vehicle and owner data for testing purposes. This will create sample records in the system.
          </p>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of owners to generate:
            </label>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={sampleCount}
              onChange={(e) => setSampleCount(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>10</span>
              <span>{sampleCount}</span>
              <span>1000</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-500">
            This will generate approximately {sampleCount} owners and {Math.round(sampleCount * 1.5)} vehicles.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default Home;