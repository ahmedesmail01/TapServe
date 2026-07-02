export interface User {
  id: string;
  email: string;
  role: 'customer' | 'provider';
  name: string;
  avatar?: string;
}

export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Provider {
  id: string;
  name: string;
  avatar: string;
  category: 'Cleaning' | 'Plumbing' | 'Electrical' | 'Gardening' | 'AC Repair';
  rating: number;
  ratingCount: number;
  distance: number; // in miles/km
  hourlyRate: number;
  onlineStatus: 'online' | 'offline';
  location: {
    latitude: number;
    longitude: number;
  };
  bio: string;
  reviews: Review[];
}

export interface Booking {
  id: string;
  customerId: string;
  providerId: string;
  providerName: string;
  providerAvatar: string;
  category: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'declined';
  date: string;
  time: string;
  address: string;
  subtotal: number;
  tax: number;
  serviceFee: number;
  total: number;
  instructions?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string; // ISO string
}
