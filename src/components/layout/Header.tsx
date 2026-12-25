import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Menu, X, User, Home, Search, PlusCircle, Users } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { owners, vehicles } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const getPageTitle = (): string => {
    const path = location.pathname;
    
    if (path === '/') return 'Home';
    if (path === '/owners') return 'Owners';
    if (path === '/vehicles') return 'Vehicles';
    if (path === '/search') return 'Search';
    if (path.startsWith('/owners/add')) return 'Add Owner';
    if (path.startsWith('/vehicles/add')) return 'Add Vehicle';
    if (path.startsWith('/owners/edit')) return 'Edit Owner';
    if (path.startsWith('/vehicles/edit')) return 'Edit Vehicle';
    if (path.startsWith('/owners/') && path.split('/').length === 3) return 'Owner Details';
    if (path.startsWith('/vehicles/') && path.split('/').length === 3) return 'Vehicle Details';
    
    return 'SAR Vehicle System';
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-blue-900 shadow-md' : 'bg-transparent'
      }`}
      data-aos="fade-down"
      data-aos-duration="800"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-white" />
            <span className="text-xl font-bold text-white hidden sm:inline">SAR Vehicle System</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/' 
                  ? 'bg-blue-700 text-white' 
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Home className="h-4 w-4 inline mr-1" />
              Home
            </Link>
            <Link 
              to="/owners" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname.startsWith('/owners') 
                  ? 'bg-blue-700 text-white' 
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Users className="h-4 w-4 inline mr-1" />
              Owners ({owners.length})
            </Link>
            <Link 
              to="/vehicles" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname.startsWith('/vehicles') 
                  ? 'bg-blue-700 text-white' 
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Car className="h-4 w-4 inline mr-1" />
              Vehicles ({vehicles.length})
            </Link>
            <Link 
              to="/search" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/search' 
                  ? 'bg-blue-700 text-white' 
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Search className="h-4 w-4 inline mr-1" />
              Search
            </Link>
          </div>
          
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-gray-300 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-blue-900 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                location.pathname === '/'
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Home className="h-5 w-5 inline mr-2" />
              Home
            </Link>
            <Link
              to="/owners"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                location.pathname.startsWith('/owners')
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Users className="h-5 w-5 inline mr-2" />
              Owners ({owners.length})
            </Link>
            <Link
              to="/vehicles"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                location.pathname.startsWith('/vehicles')
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Car className="h-5 w-5 inline mr-2" />
              Vehicles ({vehicles.length})
            </Link>
            <Link
              to="/search"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                location.pathname === '/search'
                  ? 'bg-blue-700 text-white'
                  : 'text-gray-300 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Search className="h-5 w-5 inline mr-2" />
              Search
            </Link>
          </div>
        </div>
      )}
      
      {/* Page title bar that appears below header when scrolled */}
      <div className={`bg-blue-800 py-2 px-4 transition-all duration-300 ${
        scrolled ? 'opacity-100' : 'opacity-0 h-0 py-0 overflow-hidden'
      }`}>
        <div className="container mx-auto">
          <h1 className="text-lg font-semibold text-white">{getPageTitle()}</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;