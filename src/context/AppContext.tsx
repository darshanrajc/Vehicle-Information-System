import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Owner, Vehicle, SearchParams } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import { generateRandomData } from '../utils/dataGenerator';
import { v4 as uuidv4 } from 'uuid';

interface AppContextProps {
  owners: Owner[];
  vehicles: Vehicle[];
  searchParams: SearchParams;
  isLoading: boolean;
  addOwner: (owner: Omit<Owner, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateOwner: (owner: Owner) => void;
  deleteOwner: (id: string) => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateVehicle: (vehicle: Vehicle) => void;
  deleteVehicle: (id: string) => void;
  searchVehicles: (term: string) => Vehicle[];
  searchOwners: (term: string) => Owner[];
  clearSearch: () => void;
  setSearchParams: (params: SearchParams) => void;
  generateData: (count: number) => Promise<void>;
  getOwnerById: (id: string) => Owner | undefined;
  getVehicleById: (id: string) => Vehicle | undefined;
  getVehiclesByOwnerId: (ownerId: string) => Vehicle[];
}

const AppContext = createContext<AppContextProps>({} as AppContextProps);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appState, setAppState] = useLocalStorage<AppState>('sarAppState', { owners: [], vehicles: [] });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchParams, setSearchParams] = useState<SearchParams>({ term: '', type: 'vehicle' });

  useEffect(() => {
    const initializeData = async () => {
      if (appState.owners.length === 0 && appState.vehicles.length === 0) {
        await generateData(100);
      } else {
        setIsLoading(false);
      }
    };

    initializeData();
  }, []);

  const addOwner = (owner: Omit<Owner, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const now = new Date().toISOString();
    const newId = uuidv4();
    const newOwner: Owner = {
      ...owner,
      id: newId,
      createdAt: now,
      updatedAt: now
    };

    setAppState((prev) => ({
      ...prev,
      owners: [...prev.owners, newOwner]
    }));

    return newId;
  };

  const updateOwner = (owner: Owner) => {
    setAppState((prev) => ({
      ...prev,
      owners: prev.owners.map(o => o.id === owner.id ? { ...owner, updatedAt: new Date().toISOString() } : o)
    }));
  };

  const deleteOwner = (id: string) => {
    setAppState((prev) => ({
      vehicles: prev.vehicles.filter(v => v.ownerId !== id),
      owners: prev.owners.filter(o => o.id !== id)
    }));
  };

  const addVehicle = (vehicle: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const now = new Date().toISOString();
    const newId = uuidv4();
    const newVehicle: Vehicle = {
      ...vehicle,
      id: newId,
      createdAt: now,
      updatedAt: now
    };

    setAppState((prev) => ({
      ...prev,
      vehicles: [...prev.vehicles, newVehicle]
    }));

    return newId;
  };

  const updateVehicle = (vehicle: Vehicle) => {
    setAppState((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map(v => v.id === vehicle.id ? { ...vehicle, updatedAt: new Date().toISOString() } : v)
    }));
  };

  const deleteVehicle = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      vehicles: prev.vehicles.filter(v => v.id !== id)
    }));
  };

  const searchVehiclesByTerm = (term: string): Vehicle[] => {
    if (!term.trim()) return appState.vehicles;
    
    const lowerTerm = term.toLowerCase();
    return appState.vehicles.filter(v => 
      v.registrationNumber.toLowerCase().includes(lowerTerm) ||
      v.brand.toLowerCase().includes(lowerTerm) ||
      v.model.toLowerCase().includes(lowerTerm) ||
      v.color.toLowerCase().includes(lowerTerm) ||
      v.year.toString().includes(term)
    );
  };

  const searchOwnersByTerm = (term: string): Owner[] => {
    if (!term.trim()) return appState.owners;
    
    const lowerTerm = term.toLowerCase();
    return appState.owners.filter(o => 
      o.name.toLowerCase().includes(lowerTerm) ||
      o.address.toLowerCase().includes(lowerTerm) ||
      o.phone.includes(term)
    );
  };

  const clearSearch = () => {
    setSearchParams({ term: '', type: 'vehicle' });
  };

  const generateData = async (count: number): Promise<void> => {
    setIsLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const { owners, vehicles } = generateRandomData(count);
        setAppState({ owners, vehicles });
        setIsLoading(false);
        resolve();
      }, 1000);
    });
  };

  const getOwnerById = (id: string): Owner | undefined => {
    return appState.owners.find(o => o.id === id);
  };

  const getVehicleById = (id: string): Vehicle | undefined => {
    return appState.vehicles.find(v => v.id === id);
  };

  const getVehiclesByOwnerId = (ownerId: string): Vehicle[] => {
    return appState.vehicles.filter(v => v.ownerId === ownerId);
  };

  const value = {
    owners: appState.owners,
    vehicles: appState.vehicles,
    searchParams,
    isLoading,
    addOwner,
    updateOwner,
    deleteOwner,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    searchVehicles: searchVehiclesByTerm,
    searchOwners: searchOwnersByTerm,
    clearSearch,
    setSearchParams,
    generateData,
    getOwnerById,
    getVehicleById,
    getVehiclesByOwnerId
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};