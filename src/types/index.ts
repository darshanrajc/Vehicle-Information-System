export interface Owner {
  id: string;
  name: string;
  address: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  id: string;
  registrationNumber: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppState {
  owners: Owner[];
  vehicles: Vehicle[];
}

export interface SearchParams {
  term: string;
  type: 'owner' | 'vehicle';
}