export type UserRole = 'customer' | 'kabadiwala';

export type ScrapCategory = 'Paper' | 'Plastic' | 'Metal' | 'Glass' | 'E-waste' | 'Other';

export type ServiceOption = 'sell' | 'recycle' | 'product';

export type PickupStatus = 
  | 'Requested' 
  | 'Accepted' 
  | 'On the Way' 
  | 'Picked Up' 
  | 'Completed' 
  | 'Rejected';

export type PaymentStatus = 'Pending' | 'Processing' | 'Paid';

export type RecyclingStatus = 
  | 'Scrap Collected' 
  | 'Sent for Recycling' 
  | 'Under Processing' 
  | 'Recycling Completed';

export type ProductStatus = 
  | 'Product Requested' 
  | 'Processing' 
  | 'Ready' 
  | 'Delivered';

export type KabadiwalaAvailability = 'Available' | 'Unavailable';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  authenticationId: string;
  role: UserRole;
  address: string;
  profilePhoto: string;
  bio?: string;
  username?: string;
  ecoTitle?: string;
  ecoGoalKg?: number;
  language?: Language;
}

export interface Kabadiwala {
  id: string;
  userId: string;
  name: string;
  contact: string;
  location: string;
  serviceArea: string;
  rating: number;
  totalReviews: number;
  availability: KabadiwalaAvailability;
  scrapCategories: ScrapCategory[];
  profilePhoto: string;
  totalPickups: number;
  totalEarnings: number;
  estimatedRate: string;
  distanceKm: number;
}

export interface StatusTimelineEvent {
  status: string;
  timestamp: string;
  note?: string;
}

export interface ScrapRequest {
  id: string; // e.g., "KC-2026-1024"
  userId: string;
  customerName: string;
  customerPhone: string;
  scrapCategory: ScrapCategory;
  quantity: number;
  unit: 'kg' | 'pieces';
  photo?: string;
  address: string;
  additionalNotes?: string;
  selectedOption: ServiceOption;
  date: string;
  time: string;
  kabadiwalaId: string;
  kabadiwalaName: string;
  status: PickupStatus;
  estimatedQuantity: number;
  verifiedQuantity?: number;
  estimatedPrice?: number;
  finalPrice?: number;
  createdDate: string;
  paymentId?: string;
  recyclingId?: string;
  productRequestId?: string;
  timeline: StatusTimelineEvent[];
}

export interface PickupRequest {
  id: string;
  requestId: string;
  customerId: string;
  kabadiwalaId: string;
  pickupDate: string;
  pickupTime: string;
  address: string;
  status: PickupStatus;
}

export interface Payment {
  id: string;
  requestId: string;
  amount: number;
  paymentStatus: PaymentStatus;
  date: string;
  method?: string;
  transactionRef?: string;
}

export interface RecyclingRecord {
  id: string;
  requestId: string;
  scrapType: string;
  quantity: number;
  recyclingStatus: RecyclingStatus;
  date: string;
  facilityName: string;
  co2SavedKg: number;
  waterSavedLiters: number;
}

export interface RecycledProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  availability: 'Available' | 'Low Stock' | 'Out of Stock';
  requiredScrapCategory: ScrapCategory;
  requiredScrapQuantity: number;
  unit: string;
  ecoScore: string;
  carbonOffset: string;
}

export interface ProductRequest {
  id: string;
  requestId?: string;
  productId: string;
  productName: string;
  customerId: string;
  deliveryAddress: string;
  status: ProductStatus;
  date: string;
  customerScrapInfo: string;
}

export interface ActivityHistoryItem {
  id: string;
  date: string;
  activity: string;
  scrapCategory: ScrapCategory;
  amountOrStatus: string;
  serviceType: ServiceOption;
  requestId: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  progress?: {
    current: number;
    target: number;
    unit: string;
  };
}

export interface CertificateItem {
  id: string;
  certificateId: string;
  title: string;
  recipientName: string;
  achievementText: string;
  wasteQuantityKg: number;
  date: string;
  category: string;
  signatureName: string;
  signatureTitle: string;
}

export type Language = 'en' | 'hi' | 'hinglish';

export interface Review {
  id: string;
  requestId: string;
  kabadiwalaId: string;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number; // 1 to 5
  comment: string;
  tags: string[]; // e.g. 'Punctual', 'Fair Pricing', 'Accurate Weight', 'Friendly', 'Calibrated Scale'
  date: string;
  scrapCategory?: ScrapCategory;
}

export interface ChatMessage {
  id: string;
  requestId: string;
  senderId: string;
  senderName: string;
  senderRole: 'customer' | 'kabadiwala' | 'system';
  text: string;
  timestamp: string;
  isQuickReply?: boolean;
}

