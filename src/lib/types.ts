export type FuelType = "Petrol" | "Diesel" | "Electric" | "Hybrid" | "CNG";
export type Transmission = "Manual" | "Automatic";
export type BodyType = "Sedan" | "SUV" | "Hatchback" | "Coupe" | "Convertible" | "MUV";
export type VehicleStatus = "available" | "sold" | "reserved";
export type OwnerNumber = "1st" | "2nd" | "3rd" | "4th+";

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  variant: string;
  price: number; // INR
  negotiable: boolean;
  manufacturingYear: number;
  registrationYear: number;
  fuelType: FuelType;
  transmission: Transmission;
  bodyType: BodyType;
  kilometers: number;
  owner: OwnerNumber;
  color: string;
  engineCC: number;
  horsepower: number;
  seatingCapacity: number;
  mileage: string; // "18 kmpl"
  registrationState: string;
  insuranceValidity: string;
  fitnessCertificate: string;
  rcStatus: string;
  serviceHistory: string;
  numberOfKeys: number;
  accidentHistory: string;
  loanStatus: string;
  rtoDetails: string;
  location: string;
  city: string;
  state: string;
  status: VehicleStatus;
  featured: boolean;
  certified: boolean;
  warranty: boolean;
  recentlyAdded: boolean;
  hotDeal: boolean;
  priceDrop?: number;
  images: string[];
  interiorImages: string[];
  exteriorImages: string[];
  videos: string[];
  description: string;
  highlights: string[];
  features: string[];
  accessories: string[];
  createdAt: string;
  views: number;
  inquiries: number;
}

export interface Inquiry {
  id: string;
  vehicleId?: string;
  customerName: string;
  phone: string;
  email: string;
  type: "Inquiry" | "Callback" | "Test Drive" | "Best Price" | "Visit";
  message?: string;
  status: "New" | "Contacted" | "Follow-up" | "Negotiation" | "Closed";
  createdAt: string;
}

export interface SellRequest {
  id: string;
  brand: string;
  model: string;
  variant: string;
  manufacturingYear: number;
  registrationYear: number;
  fuelType: FuelType;
  transmission: Transmission;
  kilometers: number;
  owner: OwnerNumber;
  color: string;
  engineCC: number;
  mileage: string;
  description: string;
  images: string[];
  videos: string[];
  expectedPrice: number;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: string;
}
