export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'beard' | 'facial' | 'styling';
  price: number;
  durationMin: number;
  description: string;
  popular?: boolean;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  rating: number;
  specialty: string;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  price: number;
  staffId: string;
  staffName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  discountCode?: string;
  finalPrice: number;
  status: 'confirmed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hairstyle' | 'before_after' | 'environment';
  imageUrl: string;
  beforeImageUrl?: string; // used for before_after slider
  afterImageUrl?: string;  // used for before_after slider
  description: string;
}

export interface DealOffer {
  code: string;
  title: string;
  discountPercent: number;
  description: string;
  expiryDate: string;
  isPackage?: boolean;
  packagePrice?: number;
  includedServices?: string[];
}

export interface WorkingHour {
  day: string;
  hours: string;
  closed: boolean;
}
