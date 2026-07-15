// Simple API abstraction layer over mock data.
// Swap these functions with real API calls later without touching UI code.
import { VEHICLES, INQUIRIES, SELL_REQUESTS } from "./mock-data";
import type { Inquiry, SellRequest, Vehicle } from "./types";

// In-memory mutable stores (survive within a session)
let vehicles: Vehicle[] = [...VEHICLES];
let inquiries: Inquiry[] = [...INQUIRIES];
let sellRequests: SellRequest[] = [...SELL_REQUESTS];

const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms));
const uid = () => Math.random().toString(36).slice(2, 10);

export const api = {
  // Vehicles
  async listVehicles(): Promise<Vehicle[]> {
    await delay();
    return vehicles.filter((v) => v.status !== "sold" || true); // show all, filter in UI
  },
  async getVehicle(idOrSlug: string): Promise<Vehicle | undefined> {
    await delay();
    return vehicles.find((v) => v.id === idOrSlug || v.slug === idOrSlug);
  },
  async createVehicle(v: Omit<Vehicle, "id" | "createdAt" | "views" | "inquiries">): Promise<Vehicle> {
    await delay();
    const nv: Vehicle = { ...v, id: uid(), createdAt: new Date().toISOString(), views: 0, inquiries: 0 };
    vehicles = [nv, ...vehicles];
    return nv;
  },
  async updateVehicle(id: string, patch: Partial<Vehicle>): Promise<Vehicle | undefined> {
    await delay();
    vehicles = vehicles.map((v) => (v.id === id ? { ...v, ...patch } : v));
    return vehicles.find((v) => v.id === id);
  },
  async deleteVehicle(id: string): Promise<void> {
    await delay();
    vehicles = vehicles.filter((v) => v.id !== id);
  },

  // Inquiries
  async listInquiries(): Promise<Inquiry[]> {
    await delay();
    return inquiries;
  },
  async createInquiry(i: Omit<Inquiry, "id" | "status" | "createdAt">): Promise<Inquiry> {
    await delay();
    const ni: Inquiry = { ...i, id: uid(), status: "New", createdAt: new Date().toISOString() };
    inquiries = [ni, ...inquiries];
    return ni;
  },
  async updateInquiryStatus(id: string, status: Inquiry["status"]): Promise<void> {
    await delay();
    inquiries = inquiries.map((i) => (i.id === id ? { ...i, status } : i));
  },

  // Sell requests
  async listSellRequests(): Promise<SellRequest[]> {
    await delay();
    return sellRequests;
  },
  async createSellRequest(s: Omit<SellRequest, "id" | "status" | "createdAt">): Promise<SellRequest> {
    await delay();
    const ns: SellRequest = { ...s, id: uid(), status: "Pending", createdAt: new Date().toISOString() };
    sellRequests = [ns, ...sellRequests];
    return ns;
  },
  async approveSellRequest(id: string, overrides: Partial<Vehicle> = {}): Promise<Vehicle | undefined> {
    await delay();
    const s = sellRequests.find((x) => x.id === id);
    if (!s) return;
    sellRequests = sellRequests.map((x) => (x.id === id ? { ...x, status: "Approved" } : x));
    const slug = `${s.brand}-${s.model}-${s.manufacturingYear}`.toLowerCase().replace(/\s+/g, "-");
    return api.createVehicle({
      slug,
      brand: s.brand, model: s.model, variant: s.variant,
      price: s.expectedPrice, negotiable: true,
      manufacturingYear: s.manufacturingYear, registrationYear: s.registrationYear,
      fuelType: s.fuelType, transmission: s.transmission, bodyType: "Sedan",
      kilometers: s.kilometers, owner: s.owner, color: s.color,
      engineCC: s.engineCC, horsepower: 0, seatingCapacity: 5, mileage: s.mileage,
      registrationState: s.state, insuranceValidity: "N/A", fitnessCertificate: "N/A",
      rcStatus: "Verified", serviceHistory: "As per owner", numberOfKeys: 1,
      accidentHistory: "As declared", loanStatus: "As declared", rtoDetails: s.state,
      location: `${s.city}, ${s.state}`, city: s.city, state: s.state,
      status: "available", featured: false, certified: false, warranty: false,
      recentlyAdded: true, hotDeal: false,
      images: s.images, interiorImages: [], exteriorImages: [], videos: s.videos,
      description: s.description, highlights: [], features: [], accessories: [],
      ...overrides,
    });
  },
  async rejectSellRequest(id: string): Promise<void> {
    await delay();
    sellRequests = sellRequests.map((x) => (x.id === id ? { ...x, status: "Rejected" } : x));
  },
  async updateSellRequest(id: string, patch: Partial<SellRequest>): Promise<void> {
    await delay();
    sellRequests = sellRequests.map((x) => (x.id === id ? { ...x, ...patch } : x));
  },
};

export const formatPrice = (n: number): string => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
};

export const formatKm = (n: number): string => `${n.toLocaleString("en-IN")} km`;
