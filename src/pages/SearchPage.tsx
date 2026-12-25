import React, { useState, useEffect } from 'react';
import { Search, Database } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import SearchBox from '../components/common/SearchBox';
import SearchResults from '../components/search/SearchResults';

const SearchPage: React.FC = () => {
  const { searchVehicles, searchOwners, getOwnerById, getVehiclesByOwnerId } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'vehicle' | 'owner'>('vehicle');
  const [vehicleResults, setVehicleResults] = useState([]);
  const [ownerResults, setOwnerResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    
    setIsSearching(true);
    
    // Simulate network delay
    setTimeout(() => {
      if (searchType === 'vehicle') {
        setVehicleResults(searchVehicles(searchTerm));
        setOwnerResults([]);
      } else {
        setOwnerResults(searchOwners(searchTerm));
        setVehicleResults([]);
      }
      setIsSearching(false);
    }, 300);
  };
  
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setVehicleResults([]);
      setOwnerResults([]);
    }
  }, [searchTerm]);
  
  const getOwnerName = (ownerId: string): string => {
    const owner = getOwnerById(ownerId);
    return owner ? owner.name : 'Unknown';
  };
  
  const getVehicleCount = (ownerId: string): number => {
    return getVehiclesByOwnerId(ownerId).length;
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" data-aos="fade-right">Search</h1>
      
      <Card className="mb-8" data-aos="fade-up">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Search Type</h3>
            <div className="flex space-x-2">
              <Button
                variant={searchType === 'vehicle' ? 'primary' : 'secondary'}
                onClick={() => setSearchType('vehicle')}
              >
                Search Vehicles
              </Button>
              <Button
                variant={searchType === 'owner' ? 'primary' : 'secondary'}
                onClick={() => setSearchType('owner')}
              >
                Search Owners
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Search {searchType === 'vehicle' ? 'Vehicles' : 'Owners'}
            </h3>
            <div className="flex space-x-2">
              <SearchBox
                placeholder={`Enter ${searchType} details...`}
                value={searchTerm}
                onChange={setSearchTerm}
                onSearch={handleSearch}
                className="flex-grow"
              />
              <Button
                variant="primary"
                onClick={handleSearch}
                isLoading={isSearching}
                leftIcon={<Search size={16} />}
              >
                Search
              </Button>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              {searchType === 'vehicle' ? 
                'Search by registration number, brand, model, color, or year' :
                'Search by name, address, or phone number'
              }
            </p>
          </div>
        </div>
      </Card>
      
      {(searchTerm && !isSearching) && (
        <div className="mt-6">
          <SearchResults
            vehicleResults={vehicleResults}
            ownerResults={ownerResults}
            searchTerm={searchTerm}
            searchType={searchType}
            getOwnerName={getOwnerName}
            getVehicleCount={getVehicleCount}
          />
        </div>
      )}
      
      {isSearching && (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <Database className="animate-pulse h-12 w-12 text-blue-500 mx-auto mb-4" />
            <p className="text-gray-600">Searching database...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;