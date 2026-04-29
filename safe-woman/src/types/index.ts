export interface User {
  id: string;
  name: string;
  phone: string;
  emergencyContacts: string[];
}

export interface CheckIn {
  id: string;
  userId: string;
  location: { lat: number; lng: number };
  locationText?: string;
  company: string;
  safe: boolean;
  timestamp: Date;
}

export interface Alert {
  id: string;
  userId: string;
  type: 'sos' | 'no-response';
  location: { lat: number; lng: number };
  timestamp: Date;
}