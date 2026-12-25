import { Owner, Vehicle } from "../types";

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

export const findOwnerByVehicle = (vehicles: Vehicle[], owners: Owner[], vehicleId: string): Owner | undefined => {
  const vehicle = vehicles.find(v => v.id === vehicleId);
  if (!vehicle) return undefined;
  
  return owners.find(o => o.id === vehicle.ownerId);
};

export const findVehiclesByOwner = (vehicles: Vehicle[], ownerId: string): Vehicle[] => {
  return vehicles.filter(vehicle => vehicle.ownerId === ownerId);
};

export const searchVehicles = (vehicles: Vehicle[], term: string): Vehicle[] => {
  const lowerTerm = term.toLowerCase();
  return vehicles.filter(vehicle => 
    vehicle.registrationNumber.toLowerCase().includes(lowerTerm) ||
    vehicle.brand.toLowerCase().includes(lowerTerm) ||
    vehicle.model.toLowerCase().includes(lowerTerm) ||
    vehicle.color.toLowerCase().includes(lowerTerm) ||
    vehicle.year.toString().includes(lowerTerm)
  );
};

export const searchOwners = (owners: Owner[], term: string): Owner[] => {
  const lowerTerm = term.toLowerCase();
  return owners.filter(owner => 
    owner.name.toLowerCase().includes(lowerTerm) ||
    owner.address.toLowerCase().includes(lowerTerm) ||
    owner.phone.includes(term)
  );
};

export const isValidOwner = (owner: Partial<Owner>): boolean => {
  return !!(
    owner.name?.trim() &&
    owner.address?.trim() &&
    owner.phone?.trim()
  );
};

export const isValidVehicle = (vehicle: Partial<Vehicle>): boolean => {
  return !!(
    vehicle.registrationNumber?.trim() &&
    vehicle.brand?.trim() &&
    vehicle.model?.trim() &&
    vehicle.year &&
    vehicle.color?.trim() &&
    vehicle.ownerId?.trim()
  );
};

export const isRegistrationNumberUnique = (vehicles: Vehicle[], registrationNumber: string, excludeId?: string): boolean => {
  return !vehicles.some(v => 
    v.registrationNumber.toLowerCase() === registrationNumber.toLowerCase() && 
    v.id !== excludeId
  );
};