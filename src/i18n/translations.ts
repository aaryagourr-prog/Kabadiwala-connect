import { Language } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  // Nav
  navHome: string;
  navSell: string;
  navFind: string;
  navRequests: string;
  navTrack: string;
  navProfile: string;
  navDashboard: string;
  // Actions
  sellScrap: string;
  findKabadiwala: string;
  trackPickup: string;
  viewDetails: string;
  call: string;
  chat: string;
  rateReview: string;
  writeReview: string;
  submitReview: string;
  quickReplies: string;
  // AI Assistant
  aiAssistantTitle: string;
  aiAssistantSubtitle: string;
  aiWelcomeCustomer: string;
  aiWelcomeKabadiwala: string;
  askAnything: string;
  popularQuestions: string;
  // Language Names
  languageLabel: string;
  selectLanguage: string;
  langEn: string;
  langHi: string;
  langHinglish: string;
  // Status
  statusRequested: string;
  statusAccepted: string;
  statusOnTheWay: string;
  statusPickedUp: string;
  statusCompleted: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'KabadiConnect',
    tagline: 'Turn Waste Into Value.',
    navHome: 'Home',
    navSell: 'Sell Scrap',
    navFind: 'Find Kabadiwala',
    navRequests: 'My Requests',
    navTrack: 'Track',
    navProfile: 'Profile',
    navDashboard: 'Dashboard',
    sellScrap: 'Sell Scrap',
    findKabadiwala: 'Find Kabadiwala',
    trackPickup: 'Track Pickup',
    viewDetails: 'View Details',
    call: 'Call',
    chat: 'Chat',
    rateReview: 'Ratings & Reviews',
    writeReview: 'Rate & Review Collector',
    submitReview: 'Submit Review',
    quickReplies: 'Quick Replies',
    aiAssistantTitle: 'KabadiConnect AI Guide',
    aiAssistantSubtitle: '24/7 Smart Scrap & Recycling Assistant',
    aiWelcomeCustomer: 'Hello! I am your KabadiConnect AI Assistant. How can I help you recycle or sell scrap today?',
    aiWelcomeKabadiwala: 'Hello Partner! I am your AI Assistant. How can I assist you with pickups, digital scale weighing, or rates today?',
    askAnything: 'Ask anything about scrap rates, pickups, or recycling...',
    popularQuestions: 'Frequently Asked Questions',
    languageLabel: 'Language',
    selectLanguage: 'Choose App Language',
    langEn: 'English',
    langHi: 'हिन्दी (Hindi)',
    langHinglish: 'Hinglish (Roman Hindi)',
    statusRequested: 'Requested',
    statusAccepted: 'Accepted',
    statusOnTheWay: 'On the Way',
    statusPickedUp: 'Picked Up',
    statusCompleted: 'Completed',
  },
  hi: {
    appName: 'कबाड़ीकनेक्ट',
    tagline: 'कचरे को बनाएं कीमती संपदा।',
    navHome: 'होम',
    navSell: 'कबाड़ बेचें',
    navFind: 'कबाड़ीवाला खोजें',
    navRequests: 'मेरे अनुरोध',
    navTrack: 'ट्रैक करें',
    navProfile: 'प्रोफ़ाइल',
    navDashboard: 'डैशबोर्ड',
    sellScrap: 'कबाड़ बेचें',
    findKabadiwala: 'कबाड़ीवाला खोजें',
    trackPickup: 'पिकअप ट्रैक करें',
    viewDetails: 'विवरण देखें',
    call: 'कॉल करें',
    chat: 'चैट करें',
    rateReview: 'रेटिंग और समीक्षाएं',
    writeReview: 'कबाड़ीवाले को रेटिंग दें',
    submitReview: 'समीक्षा जमा करें',
    quickReplies: 'त्वरित संदेश',
    aiAssistantTitle: 'कबाड़ीकनेक्ट एआई गाइड',
    aiAssistantSubtitle: '24/7 स्मार्ट कबाड़ और रीसाइक्लिंग सहायक',
    aiWelcomeCustomer: 'नमस्ते! मैं आपका कबाड़ीकनेक्ट एआई सहायक हूँ। आज कबाड़ बेचने या रीसायकल करने में मैं आपकी क्या मदद कर सकता हूँ?',
    aiWelcomeKabadiwala: 'नमस्ते पार्टनर! पिकअप, डिजिटल तौल या कबाड़ दरों में मैं आपकी कैसे मदद करूँ?',
    askAnything: 'कबाड़ के दाम, पिकअप या रीसाइक्लिंग के बारे में कुछ भी पूछें...',
    popularQuestions: 'अक्सर पूछे जाने वाले सवाल',
    languageLabel: 'भाषा',
    selectLanguage: 'ऐप की भाषा चुनें',
    langEn: 'English (अंग्रेजी)',
    langHi: 'हिन्दी (Hindi)',
    langHinglish: 'Hinglish (रोमन हिन्दी)',
    statusRequested: 'अनुरोध भेजा',
    statusAccepted: 'स्वीकृत',
    statusOnTheWay: 'रास्ते में है',
    statusPickedUp: 'कबाड़ उठाया गया',
    statusCompleted: 'पूर्ण हुआ',
  },
  hinglish: {
    appName: 'KabadiConnect',
    tagline: 'Kachre ko banao keemti value.',
    navHome: 'Home',
    navSell: 'Scrap Becho',
    navFind: 'Kabadiwala Dhoondho',
    navRequests: 'Mera Requests',
    navTrack: 'Track Karo',
    navProfile: 'Profile',
    navDashboard: 'Dashboard',
    sellScrap: 'Scrap Becho',
    findKabadiwala: 'Kabadiwala Dhoondho',
    trackPickup: 'Pickup Track Karo',
    viewDetails: 'Details Dekho',
    call: 'Call Karo',
    chat: 'Chat Karo',
    rateReview: 'Ratings & Reviews',
    writeReview: 'Collector ko Rate Karo',
    submitReview: 'Review Submit Karo',
    quickReplies: 'Quick Replies',
    aiAssistantTitle: 'KabadiConnect AI Guide',
    aiAssistantSubtitle: '24/7 Smart Scrap & Recycling Assistant',
    aiWelcomeCustomer: 'Namaste! Main hoon aapka KabadiConnect AI Guide. Scrap bechne ya recycle karne me main aapki kya madad kar sakta hoon?',
    aiWelcomeKabadiwala: 'Hello Partner! Pickups, digital scale weighing ya scrap rates me aapko kya jaankari chahiye?',
    askAnything: 'Scrap rates, pickup scheduling ya recycling process ke baare me poochhein...',
    popularQuestions: 'Popular Questions',
    languageLabel: 'Bhasha',
    selectLanguage: 'App Language Select Karein',
    langEn: 'English',
    langHi: 'हिन्दी (Hindi)',
    langHinglish: 'Hinglish (Roman Hindi)',
    statusRequested: 'Requested',
    statusAccepted: 'Accepted',
    statusOnTheWay: 'On the Way (Raaste me hai)',
    statusPickedUp: 'Scrap Picked Up',
    statusCompleted: 'Completed',
  },
};
