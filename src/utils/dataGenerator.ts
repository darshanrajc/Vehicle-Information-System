import { v4 as uuidv4 } from 'uuid';
import { Owner, Vehicle } from '../types';

const firstNames = [
  'John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'Robert', 'Lisa',
  'William', 'Emma', 'James', 'Olivia', 'Daniel', 'Sophia', 'Matthew', 'Ava',
  'Joseph', 'Isabella', 'Christopher', 'Mia', 'Andrew', 'Charlotte', 'Joshua', 'Amelia'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Jones', 'Brown', 'Davis', 'Miller', 'Wilson',
  'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin',
  'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee'
];

const streets = [
  'Main St', 'Oak Ave', 'Maple Rd', 'Cedar Ln', 'Pine St', 'Elm Dr', 'Washington Ave',
  'Park Rd', 'Lake Dr', 'River Rd', 'Highland Ave', 'Sunset Blvd', 'Center St', 'Forest Ave'
];

const cities = [
  'Springfield', 'Riverside', 'Georgetown', 'Franklin', 'Greenville', 'Bristol', 'Clinton',
  'Kingston', 'Marion', 'Oxford', 'Salem', 'Ashland', 'Burlington', 'Dover', 'Madison'
];

const brands = [
  'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'BMW', 'Mercedes-Benz', 'Audi',
  'Hyundai', 'Kia', 'Subaru', 'Mazda', 'Volkswagen', 'Jeep', 'Lexus', 'Volvo'
];

const models: Record<string, string[]> = {
  'Toyota': ['Corolla', 'Camry', 'RAV4', 'Highlander', 'Tacoma', 'Prius'],
  'Honda': ['Civic', 'Accord', 'CR-V', 'Pilot', 'Odyssey', 'Fit'],
  'Ford': ['F-150', 'Escape', 'Explorer', 'Mustang', 'Focus', 'Edge'],
  'Chevrolet': ['Silverado', 'Equinox', 'Malibu', 'Tahoe', 'Traverse', 'Camaro'],
  'Nissan': ['Altima', 'Rogue', 'Sentra', 'Pathfinder', 'Murano', 'Frontier'],
  'BMW': ['3 Series', '5 Series', 'X3', 'X5', '7 Series', 'i4'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE', 'S-Class', 'A-Class'],
  'Audi': ['A4', 'Q5', 'A6', 'Q7', 'A3', 'e-tron'],
  'Hyundai': ['Elantra', 'Tucson', 'Santa Fe', 'Sonata', 'Kona', 'Palisade'],
  'Kia': ['Forte', 'Sportage', 'Sorento', 'Soul', 'Telluride', 'Seltos'],
  'Subaru': ['Outback', 'Forester', 'Crosstrek', 'Impreza', 'Legacy', 'Ascent'],
  'Mazda': ['Mazda3', 'CX-5', 'Mazda6', 'CX-9', 'MX-5', 'CX-30'],
  'Volkswagen': ['Jetta', 'Tiguan', 'Passat', 'Atlas', 'Golf', 'Taos'],
  'Jeep': ['Wrangler', 'Grand Cherokee', 'Cherokee', 'Compass', 'Renegade', 'Gladiator'],
  'Lexus': ['RX', 'ES', 'NX', 'IS', 'GX', 'UX'],
  'Volvo': ['XC90', 'XC60', 'S60', 'XC40', 'V60', 'S90']
};

const colors = [
  'Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Green', 'Brown', 
  'Yellow', 'Orange', 'Purple', 'Beige', 'Gold', 'Burgundy', 'Navy'
];

const generateRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateRandomPhone = (): string => {
  const areaCode = generateRandomInt(100, 999);
  const prefix = generateRandomInt(100, 999);
  const lineNumber = generateRandomInt(1000, 9999);
  return `+1 (${areaCode}) ${prefix}-${lineNumber}`;
};

const generateRandomRegistration = (): string => {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const numbers = '0123456789';
  
  let plate = '';
  
  // Generate 3 random letters
  for (let i = 0; i < 3; i++) {
    plate += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  
  plate += '-';
  
  // Generate 4 random numbers
  for (let i = 0; i < 4; i++) {
    plate += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }
  
  return plate;
};

export const generateRandomData = (count: number = 100): { owners: Owner[], vehicles: Vehicle[] } => {
  const owners: Owner[] = [];
  const vehicles: Vehicle[] = [];
  const registrationNumbers = new Set<string>();
  
  // Generate owners
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    
    const streetNumber = generateRandomInt(1, 9999);
    const street = streets[Math.floor(Math.random() * streets.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const address = `${streetNumber} ${street}, ${city}`;
    
    const phone = generateRandomPhone();
    const now = new Date().toISOString();
    
    const owner: Owner = {
      id: uuidv4(),
      name,
      address,
      phone,
      createdAt: now,
      updatedAt: now
    };
    
    owners.push(owner);
    
    // Generate 1-3 vehicles for each owner
    const vehicleCount = generateRandomInt(1, 3);
    for (let j = 0; j < vehicleCount; j++) {
      const brand = brands[Math.floor(Math.random() * brands.length)];
      const brandModels = models[brand] || models['Toyota'];
      const model = brandModels[Math.floor(Math.random() * brandModels.length)];
      const year = generateRandomInt(2000, 2024);
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      // Ensure unique registration numbers
      let registrationNumber;
      do {
        registrationNumber = generateRandomRegistration();
      } while (registrationNumbers.has(registrationNumber));
      
      registrationNumbers.add(registrationNumber);
      
      const vehicle: Vehicle = {
        id: uuidv4(),
        registrationNumber,
        brand,
        model,
        year,
        color,
        ownerId: owner.id,
        createdAt: now,
        updatedAt: now
      };
      
      vehicles.push(vehicle);
    }
  }
  
  return { owners, vehicles };
};