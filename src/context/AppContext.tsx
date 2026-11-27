import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  UserRole, 
  Kabadiwala, 
  ScrapRequest, 
  PickupRequest, 
  Payment, 
  RecyclingRecord, 
  RecycledProduct, 
  ProductRequest, 
  PickupStatus, 
  RecyclingStatus,
  KabadiwalaAvailability,
  Language,
  Review,
  ChatMessage
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_KABADIWALAS, 
  INITIAL_SCRAP_REQUESTS, 
  INITIAL_PICKUP_REQUESTS, 
  INITIAL_PAYMENTS, 
  INITIAL_RECYCLING_RECORDS, 
  INITIAL_RECYCLED_PRODUCTS, 
  INITIAL_PRODUCT_REQUESTS,
  INITIAL_REVIEWS,
  INITIAL_CHAT_MESSAGES
} from '../mockData';
import { TRANSLATIONS, Translations } from '../i18n/translations';

interface AppContextType {
  currentUser: User | null;
  currentKabadiwala: Kabadiwala | null;
  activeRole: UserRole;
  allUsers: User[];
  kabadiwalas: Kabadiwala[];
  scrapRequests: ScrapRequest[];
  pickupRequests: PickupRequest[];
  payments: Payment[];
  recyclingRecords: RecyclingRecord[];
  recycledProducts: RecycledProduct[];
  productRequests: ProductRequest[];
  reviews: Review[];
  chatMessages: ChatMessage[];
  
  // Language Support
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations) => string;

  // Navigation & active view states
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedRequestId: string | null;
  setSelectedRequestId: (id: string | null) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  
  // Authentication & Demo personas
  loginAs: (userId: string) => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  registerUser: (userData: Partial<User>) => void;
  
  // Core Business Operations
  createScrapRequest: (data: {
    scrapCategory: ScrapRequest['scrapCategory'];
    quantity: number;
    unit: 'kg' | 'pieces';
    photo?: string;
    address: string;
    additionalNotes?: string;
    selectedOption: ScrapRequest['selectedOption'];
    date: string;
    time: string;
    kabadiwalaId: string;
    estimatedPrice?: number;
  }) => ScrapRequest;
  
  updateRequestStatus: (requestId: string, status: PickupStatus, note?: string) => void;
  acceptPickupRequest: (requestId: string) => void;
  rejectPickupRequest: (requestId: string) => void;
  verifyScrapAndSetPrice: (requestId: string, verifiedQuantity: number, finalPrice: number) => void;
  processPayment: (requestId: string, method?: string) => void;
  createProductRequest: (productId: string, customerScrapInfo: string, deliveryAddress: string) => ProductRequest;
  updateRecyclingStatus: (requestId: string, status: RecyclingStatus) => void;
  updateKabadiwalaAvailability: (kabadiwalaId: string, availability: KabadiwalaAvailability) => void;
  updateUserProfile: (data: Partial<User>) => void;
  updateKabadiwalaProfile: (kabadiwalaId: string, data: Partial<Kabadiwala>) => void;
  
  // Reviews & Ratings
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  getReviewsForKabadiwala: (kabadiwalaId: string) => Review[];
  
  // Chat & Communication
  sendMessage: (requestId: string, text: string, senderRole?: 'customer' | 'kabadiwala') => void;
  getMessagesForRequest: (requestId: string) => ChatMessage[];

  // Helper getters
  getRequestById: (id: string) => ScrapRequest | undefined;
  getKabadiwalaById: (id: string) => Kabadiwala | undefined;
  getUserById: (id: string) => User | undefined;
  getPaymentForRequest: (requestId: string) => Payment | undefined;
  getRecyclingForRequest: (requestId: string) => RecyclingRecord | undefined;
  getProductForId: (productId: string) => RecycledProduct | undefined;
  
  resetToDefaultData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_PREFIX = 'kabadiwala_connect_v1_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from localStorage or defaults
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [kabadiwalas, setKabadiwalas] = useState<Kabadiwala[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'kabadiwalas');
    return saved ? JSON.parse(saved) : INITIAL_KABADIWALAS;
  });

  const [scrapRequests, setScrapRequests] = useState<ScrapRequest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'requests');
    return saved ? JSON.parse(saved) : INITIAL_SCRAP_REQUESTS;
  });

  const [pickupRequests, setPickupRequests] = useState<PickupRequest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'pickups');
    return saved ? JSON.parse(saved) : INITIAL_PICKUP_REQUESTS;
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'payments');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [recyclingRecords, setRecyclingRecords] = useState<RecyclingRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'recycling');
    return saved ? JSON.parse(saved) : INITIAL_RECYCLING_RECORDS;
  });

  const [recycledProducts, setRecycledProducts] = useState<RecycledProduct[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'products');
    return saved ? JSON.parse(saved) : INITIAL_RECYCLED_PRODUCTS;
  });

  const [productRequests, setProductRequests] = useState<ProductRequest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'product_requests');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCT_REQUESTS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'chat_messages');
    return saved ? JSON.parse(saved) : INITIAL_CHAT_MESSAGES;
  });

  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'language') as Language;
    return saved === 'en' || saved === 'hi' || saved === 'hinglish' ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY_PREFIX + 'language', lang);
    if (currentUser) {
      setAllUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, language: lang } : u));
    }
  };

  const t = (key: keyof Translations): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || '';
  };

  // Current session
  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'current_user');
    return saved || 'USR-CUST-01'; // Default: Priya Sharma (Customer)
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>('KC-2026-1024');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'kabadiwalas', JSON.stringify(kabadiwalas));
  }, [kabadiwalas]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'requests', JSON.stringify(scrapRequests));
  }, [scrapRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'recycling', JSON.stringify(recyclingRecords));
  }, [recyclingRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'product_requests', JSON.stringify(productRequests));
  }, [productRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'current_user', currentUserId);
  }, [currentUserId]);

  const currentUser = allUsers.find(u => u.id === currentUserId) || allUsers[0] || null;
  const activeRole: UserRole = currentUser ? currentUser.role : 'customer';
  const currentKabadiwala = currentUser && currentUser.role === 'kabadiwala' 
    ? kabadiwalas.find(k => k.userId === currentUser.id) || kabadiwalas[0]
    : null;

  const loginAs = (userId: string) => {
    const target = allUsers.find(u => u.id === userId);
    if (target) {
      setCurrentUserId(target.id);
      setActiveTab(target.role === 'customer' ? 'home' : 'dashboard');
      if (target.role === 'customer') {
        setSelectedRequestId('KC-2026-1024');
      }
    }
  };

  const switchRole = (role: UserRole) => {
    if (role === 'customer') {
      const customer = allUsers.find(u => u.role === 'customer') || allUsers[0];
      setCurrentUserId(customer.id);
      setActiveTab('home');
    } else {
      const kab = allUsers.find(u => u.role === 'kabadiwala') || allUsers.find(u => u.id === 'USR-KAB-01');
      if (kab) {
        setCurrentUserId(kab.id);
        setActiveTab('dashboard');
      }
    }
  };

  const logout = () => {
    setActiveTab('login');
  };

  const registerUser = (userData: Partial<User>) => {
    const newId = `USR-${Date.now().toString().slice(-4)}`;
    const newUser: User = {
      id: newId,
      name: userData.name || 'New User',
      email: userData.email || '',
      mobile: userData.mobile || '',
      authenticationId: `AUTH-${Date.now()}`,
      role: userData.role || 'customer',
      address: userData.address || 'Laxmangarh, Rajasthan',
      profilePhoto: userData.role === 'customer'
        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    };

    setAllUsers(prev => [newUser, ...prev]);

    if (newUser.role === 'kabadiwala') {
      const newKabadiwala: Kabadiwala = {
        id: `KAB-${Date.now().toString().slice(-3)}`,
        userId: newId,
        name: newUser.name,
        contact: newUser.mobile,
        location: newUser.address,
        serviceArea: newUser.address,
        rating: 5.0,
        totalReviews: 1,
        availability: 'Available',
        scrapCategories: ['Paper', 'Plastic', 'Metal'],
        profilePhoto: newUser.profilePhoto,
        totalPickups: 0,
        totalEarnings: 0,
        estimatedRate: '₹18–₹26/kg',
        distanceKm: 1.2,
      };
      setKabadiwalas(prev => [newKabadiwala, ...prev]);
    }

    setCurrentUserId(newId);
    setActiveTab(newUser.role === 'customer' ? 'home' : 'dashboard');
  };

  const createScrapRequest = (data: {
    scrapCategory: ScrapRequest['scrapCategory'];
    quantity: number;
    unit: 'kg' | 'pieces';
    photo?: string;
    address: string;
    additionalNotes?: string;
    selectedOption: ScrapRequest['selectedOption'];
    date: string;
    time: string;
    kabadiwalaId: string;
    estimatedPrice?: number;
  }): ScrapRequest => {
    const randNum = Math.floor(1030 + Math.random() * 8900);
    const newId = `KC-2026-${randNum}`;
    const kabadiwala = kabadiwalas.find(k => k.id === data.kabadiwalaId) || kabadiwalas[0];
    const customer = currentUser || allUsers[0];

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newRequest: ScrapRequest = {
      id: newId,
      userId: customer.id,
      customerName: customer.name,
      customerPhone: customer.mobile,
      scrapCategory: data.scrapCategory,
      quantity: data.quantity,
      unit: data.unit,
      photo: data.photo || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&auto=format&fit=crop&q=80',
      address: data.address,
      additionalNotes: data.additionalNotes,
      selectedOption: data.selectedOption,
      date: data.date || 'Today',
      time: data.time || '10:00 AM - 12:00 PM',
      kabadiwalaId: kabadiwala.id,
      kabadiwalaName: kabadiwala.name,
      status: 'Requested',
      estimatedQuantity: data.quantity,
      estimatedPrice: data.estimatedPrice || (data.quantity * 18),
      createdDate: now.toISOString(),
      timeline: [
        {
          status: 'Requested',
          timestamp: `Today, ${timeString}`,
          note: `Pickup request created for ${data.quantity} ${data.unit} of ${data.scrapCategory}`
        }
      ]
    };

    // Create linked PickupRequest
    const newPickup: PickupRequest = {
      id: `PCK-${randNum}`,
      requestId: newId,
      customerId: customer.id,
      kabadiwalaId: kabadiwala.id,
      pickupDate: data.date || 'Today',
      pickupTime: data.time || '10:00 AM - 12:00 PM',
      address: data.address,
      status: 'Requested',
    };

    // If recycling option, create recycling record
    if (data.selectedOption === 'recycle') {
      const newRecycle: RecyclingRecord = {
        id: `REC-${randNum}`,
        requestId: newId,
        scrapType: `${data.scrapCategory} (${data.quantity} ${data.unit})`,
        quantity: data.quantity,
        recyclingStatus: 'Scrap Collected',
        date: data.date || 'Today',
        facilityName: 'Laxmangarh Eco-Circular Recycling Facility',
        co2SavedKg: Math.round(data.quantity * 1.6 * 10) / 10,
        waterSavedLiters: Math.round(data.quantity * 4.2 * 10) / 10,
      };
      setRecyclingRecords(prev => [newRecycle, ...prev]);
      newRequest.recyclingId = newRecycle.id;
    }

    setScrapRequests(prev => [newRequest, ...prev]);
    setPickupRequests(prev => [newPickup, ...prev]);
    setSelectedRequestId(newId);

    return newRequest;
  };

  const updateRequestStatus = (requestId: string, status: PickupStatus, note?: string) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setScrapRequests(prev => prev.map(req => {
      if (req.id !== requestId) return req;

      const updatedTimeline = [
        ...req.timeline,
        {
          status,
          timestamp: `Today, ${timeString}`,
          note: note || `Status updated to ${status}`
        }
      ];

      // If status reaches Picked Up and no verified quantity yet, set a realistic verified quantity
      let verifiedQty = req.verifiedQuantity;
      let finalPrice = req.finalPrice;
      if (status === 'Picked Up' && !verifiedQty) {
        verifiedQty = Math.round((req.quantity * 0.95) * 10) / 10;
        const rate = req.scrapCategory === 'Plastic' ? 22 : req.scrapCategory === 'Paper' ? 14 : req.scrapCategory === 'Metal' ? 32 : 18;
        finalPrice = Math.round(verifiedQty * rate);
      }

      // If completed and payment is needed
      if (status === 'Completed' && req.selectedOption === 'sell' && !req.paymentId) {
        const payId = `PAY-${requestId.replace('KC-2026-', '')}`;
        const newPayment: Payment = {
          id: payId,
          requestId: req.id,
          amount: finalPrice || (req.estimatedPrice || 200),
          paymentStatus: 'Pending',
          date: 'Today',
          method: 'UPI / Direct Cash',
        };
        setPayments(p => [newPayment, ...p.filter(item => item.requestId !== requestId)]);
      }

      return {
        ...req,
        status,
        verifiedQuantity: verifiedQty,
        finalPrice: finalPrice,
        timeline: updatedTimeline
      };
    }));

    setPickupRequests(prev => prev.map(pck => 
      pck.requestId === requestId ? { ...pck, status } : pck
    ));
  };

  const verifyScrapAndSetPrice = (requestId: string, verifiedQuantity: number, finalPrice: number) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setScrapRequests(prev => prev.map(req => {
      if (req.id !== requestId) return req;
      return {
        ...req,
        verifiedQuantity,
        finalPrice,
        timeline: [
          ...req.timeline,
          {
            status: 'Scrap Verified',
            timestamp: `Today, ${timeString}`,
            note: `Weighed & Verified: ${verifiedQuantity} ${req.unit} (₹${finalPrice})`
          }
        ]
      };
    }));

    // Update payment record amount
    setPayments(prev => prev.map(pay => {
      if (pay.requestId === requestId) {
        return { ...pay, amount: finalPrice };
      }
      return pay;
    }));
  };

  const processPayment = (requestId: string, method = 'UPI (Instant)') => {
    setPayments(prev => {
      const existing = prev.find(p => p.requestId === requestId);
      if (existing) {
        return prev.map(p => p.requestId === requestId 
          ? { ...p, paymentStatus: 'Paid', method, transactionRef: `UPI/${Date.now().toString().slice(-8)}/SUCCESS` }
          : p
        );
      } else {
        const req = scrapRequests.find(r => r.id === requestId);
        const newPay: Payment = {
          id: `PAY-${Date.now().toString().slice(-4)}`,
          requestId,
          amount: req?.finalPrice || req?.estimatedPrice || 231,
          paymentStatus: 'Paid',
          date: 'Today',
          method,
          transactionRef: `UPI/${Date.now().toString().slice(-8)}/SUCCESS`
        };
        return [newPay, ...prev];
      }
    });

    // Make sure request is marked completed if it was Picked Up
    updateRequestStatus(requestId, 'Completed', `Payment of ₹${payments.find(p => p.requestId === requestId)?.amount || 231} settled`);
  };

  const createProductRequest = (productId: string, customerScrapInfo: string, deliveryAddress: string): ProductRequest => {
    const product = recycledProducts.find(p => p.id === productId) || recycledProducts[0];
    const newId = `PRD-REQ-${Date.now().toString().slice(-4)}`;
    const customer = currentUser || allUsers[0];

    const newPrdReq: ProductRequest = {
      id: newId,
      productId: product.id,
      productName: product.name,
      customerId: customer.id,
      deliveryAddress,
      status: 'Product Requested',
      date: 'Today',
      customerScrapInfo: customerScrapInfo || `${product.requiredScrapQuantity} ${product.unit}`,
    };

    setProductRequests(prev => [newPrdReq, ...prev]);
    return newPrdReq;
  };

  const updateRecyclingStatus = (requestId: string, status: RecyclingStatus) => {
    setRecyclingRecords(prev => prev.map(rec => 
      rec.requestId === requestId ? { ...rec, recyclingStatus: status } : rec
    ));
  };

  const updateKabadiwalaAvailability = (kabadiwalaId: string, availability: KabadiwalaAvailability) => {
    setKabadiwalas(prev => prev.map(k => 
      k.id === kabadiwalaId ? { ...k, availability } : k
    ));
  };

  const updateUserProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    setAllUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...data } : u));
  };

  const updateKabadiwalaProfile = (kabadiwalaId: string, data: Partial<Kabadiwala>) => {
    setKabadiwalas(prev => prev.map(k => k.id === kabadiwalaId ? { ...k, ...data } : k));
  };

  const acceptPickupRequest = (requestId: string) => {
    updateRequestStatus(requestId, 'Accepted', 'Kabadiwala accepted the scheduled pickup slot');
  };

  const rejectPickupRequest = (requestId: string) => {
    updateRequestStatus(requestId, 'Rejected', 'Collector currently at capacity for this specific slot');
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newId = `REV-${Date.now().toString().slice(-4)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const newReview: Review = {
      ...reviewData,
      id: newId,
      date: dateStr,
    };

    setReviews(prev => [newReview, ...prev]);

    // Recalculate Kabadiwala rating dynamically
    setKabadiwalas(prev => prev.map(k => {
      if (k.id === reviewData.kabadiwalaId) {
        const currentCount = k.totalReviews || 1;
        const currentScore = k.rating || 4.8;
        const updatedScore = Math.round(((currentScore * currentCount + reviewData.rating) / (currentCount + 1)) * 10) / 10;
        return {
          ...k,
          totalReviews: currentCount + 1,
          rating: updatedScore,
        };
      }
      return k;
    }));

    // Update ScrapRequest timeline if matching
    if (reviewData.requestId) {
      setScrapRequests(prev => prev.map(req => {
        if (req.id === reviewData.requestId) {
          return {
            ...req,
            timeline: [
              ...req.timeline,
              {
                status: 'Reviewed',
                timestamp: `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
                note: `Customer rated ${reviewData.rating}⭐: "${reviewData.comment.slice(0, 50)}..."`
              }
            ]
          };
        }
        return req;
      }));
    }
  };

  const getReviewsForKabadiwala = (kabadiwalaId: string): Review[] => {
    return reviews.filter(r => r.kabadiwalaId === kabadiwalaId);
  };

  const sendMessage = (requestId: string, text: string, senderRole: 'customer' | 'kabadiwala' = activeRole) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const user = currentUser || allUsers[0];
    
    const newMsg: ChatMessage = {
      id: `MSG-${Date.now().toString().slice(-6)}`,
      requestId,
      senderId: user.id,
      senderName: user.name,
      senderRole,
      text,
      timestamp: `Today, ${timeString}`,
    };

    setChatMessages(prev => [...prev, newMsg]);

    // Realistic simulated partner response for live presentations
    setTimeout(() => {
      const partnerName = senderRole === 'customer' ? 'Rajesh Kumar (Collector)' : 'Priya Sharma (Customer)';
      const partnerRole = senderRole === 'customer' ? 'kabadiwala' : 'customer';
      
      let replyText = "Understood, thank you! I am nearby.";
      const lower = text.toLowerCase();
      if (lower.includes('ready') || lower.includes('packed')) {
        replyText = "Great! Reaching your doorstep in 5-10 minutes with digital weighing scale.";
      } else if (lower.includes('rate') || lower.includes('price')) {
        replyText = "Rates are locked as per today's market benchmark. Full digital receipt provided!";
      } else if (lower.includes('where') || lower.includes('location')) {
        replyText = "Just crossed the main road, entering your street now.";
      } else if (lower.includes('down') || lower.includes('outside')) {
        replyText = "Yes, parked the collection vehicle near the gate. Please bring the scrap!";
      }

      const replyMsg: ChatMessage = {
        id: `MSG-REPLY-${Date.now().toString().slice(-6)}`,
        requestId,
        senderId: partnerRole === 'kabadiwala' ? 'USR-KAB-01' : 'USR-CUST-01',
        senderName: partnerName,
        senderRole: partnerRole,
        text: replyText,
        timestamp: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      };

      setChatMessages(prev => [...prev, replyMsg]);
    }, 1200);
  };

  const getMessagesForRequest = (requestId: string): ChatMessage[] => {
    return chatMessages.filter(m => m.requestId === requestId);
  };

  const getRequestById = (id: string) => scrapRequests.find(r => r.id === id);
  const getKabadiwalaById = (id: string) => kabadiwalas.find(k => k.id === id);
  const getUserById = (id: string) => allUsers.find(u => u.id === id);
  const getPaymentForRequest = (requestId: string) => payments.find(p => p.requestId === requestId);
  const getRecyclingForRequest = (requestId: string) => recyclingRecords.find(r => r.requestId === requestId);
  const getProductForId = (productId: string) => recycledProducts.find(p => p.id === productId);

  const resetToDefaultData = () => {
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'users');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'kabadiwalas');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'requests');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'pickups');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'payments');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'recycling');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'products');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'product_requests');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'current_user');

    setAllUsers(INITIAL_USERS);
    setKabadiwalas(INITIAL_KABADIWALAS);
    setScrapRequests(INITIAL_SCRAP_REQUESTS);
    setPickupRequests(INITIAL_PICKUP_REQUESTS);
    setPayments(INITIAL_PAYMENTS);
    setRecyclingRecords(INITIAL_RECYCLING_RECORDS);
    setRecycledProducts(INITIAL_RECYCLED_PRODUCTS);
    setProductRequests(INITIAL_PRODUCT_REQUESTS);
    setCurrentUserId('USR-CUST-01');
    setActiveTab('home');
    setSelectedRequestId('KC-2026-1024');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentKabadiwala,
        activeRole,
        allUsers,
        kabadiwalas,
        scrapRequests,
        pickupRequests,
        payments,
        recyclingRecords,
        recycledProducts,
        productRequests,
        reviews,
        chatMessages,
        language,
        setLanguage,
        t,
        activeTab,
        setActiveTab,
        selectedRequestId,
        setSelectedRequestId,
        selectedProductId,
        setSelectedProductId,
        loginAs,
        switchRole,
        logout,
        registerUser,
        createScrapRequest,
        updateRequestStatus,
        acceptPickupRequest,
        rejectPickupRequest,
        verifyScrapAndSetPrice,
        processPayment,
        createProductRequest,
        updateRecyclingStatus,
        updateKabadiwalaAvailability,
        updateUserProfile,
        updateKabadiwalaProfile,
        addReview,
        getReviewsForKabadiwala,
        sendMessage,
        getMessagesForRequest,
        getRequestById,
        getKabadiwalaById,
        getUserById,
        getPaymentForRequest,
        getRecyclingForRequest,
        getProductForId,
        resetToDefaultData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
