import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Bot, 
  Sparkles, 
  X, 
  Send, 
  ChevronRight, 
  HelpCircle, 
  Scale, 
  Truck, 
  IndianRupee, 
  Recycle, 
  ShieldCheck, 
  Award, 
  RotateCcw,
  Copy,
  Check
} from 'lucide-react';
import { SCRAP_RATES } from '../../mockData';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  actionButton?: {
    label: string;
    tab: string;
  };
}

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose }) => {
  const { 
    currentUser, 
    activeRole, 
    activeTab, 
    setActiveTab, 
    language, 
    t, 
    scrapRequests, 
    selectedRequestId,
    getRequestById
  } = useApp();

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeReq = (selectedRequestId ? getRequestById(selectedRequestId) : null) || scrapRequests[0];

  // Initialize welcome message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeText = activeRole === 'customer' ? t('aiWelcomeCustomer') : t('aiWelcomeKabadiwala');
      setMessages([
        {
          id: 'welcome-1',
          sender: 'ai',
          text: welcomeText,
          timestamp: 'Just now',
        },
      ]);
    }
  }, [isOpen, activeRole, language]);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  // Quick suggestions based on role and language
  const getSuggestions = () => {
    if (activeRole === 'customer') {
      if (language === 'hi') {
        return [
          { label: '📊 आज के कबाड़ के दाम क्या हैं?', query: 'आज कबाड़ के भाव क्या हैं?' },
          { label: '🚚 घर बैठे पिकअप कैसे बुक करें?', query: 'कबाड़ उठाने का पिकअप कैसे बुक करें?' },
          { label: '⚖️ डिजिटल तराजू और तौल की गारंटी?', query: 'क्या वजन सही होगा और तौल की गारंटी क्या है?' },
          { label: '🎁 कबाड़ के बदले रिसाइकल्ड सामान कैसे लें?', query: 'कबाड़ के बदले उत्पाद कैसे प्राप्त करें?' },
          { label: '🌱 मेरा कार्बन और इको स्कोर कैसे बढ़ता है?', query: 'इको स्कोर और रीसाइक्लिंग सर्टिफिकेट की जानकारी' },
        ];
      } else if (language === 'hinglish') {
        return [
          { label: '📊 Aaj ke scrap rates kya hain?', query: 'Aaj ke scrap market rates batao' },
          { label: '🚚 Doorstep pickup kaise schedule karein?', query: 'Pickup request kaise banayein?' },
          { label: '⚖️ Digital scale & weighing guarantee?', query: 'Digital scale se weighing kaise hoti hai?' },
          { label: '🎁 Scrap ke badle upcycled product kaise lein?', query: 'Scrap exchange product marketplace guide' },
          { label: '🌱 Eco streak aur certificate kaise milega?', query: 'Profile me certificate aur streak kaise unlock karein?' },
        ];
      } else {
        return [
          { label: '📊 What are today’s scrap market rates?', query: 'What are today scrap market rates per kg?' },
          { label: '🚚 How do I book a doorstep scrap pickup?', query: 'Step by step guide to schedule a pickup' },
          { label: '⚖️ How is scrap weighed accurately?', query: 'How does digital scale verification work?' },
          { label: '🎁 How to exchange scrap for recycled products?', query: 'How to exchange scrap for notebook or plant pot?' },
          { label: '🌱 How are CO₂ & water savings calculated?', query: 'How is environmental impact calculated?' },
        ];
      }
    } else {
      // Kabadiwala Partner Suggestions
      if (language === 'hi') {
        return [
          { label: '📦 नए कबाड़ अनुरोध कैसे स्वीकारें?', query: 'नए पिकअप अनुरोध कैसे स्वीकार करें?' },
          { label: '⚖️ डिजिटल तौल दर्ज कर फाइनल बिल कैसे बनाएं?', query: 'सत्यापित वजन और भुगतान कैसे दर्ज करें?' },
          { label: '💰 यूपीआई या नकद भुगतान कैसे सेटल करें?', query: 'ग्राहक को भुगतान कैसे ट्रांसफर करें?' },
          { label: '🟢 अपनी उपलब्धता ऑन/ऑफ कैसे करें?', query: 'अपनी उपलब्धता कैसे बदलें?' },
        ];
      } else if (language === 'hinglish') {
        return [
          { label: '📦 New requests accept kaise karein?', query: 'New customer requests accept karne ka process' },
          { label: '⚖️ Verified weight enter karke bill kaise banayein?', query: 'Verified weight aur final price calculate karna' },
          { label: '💰 UPI payment customer ko kaise send karein?', query: 'Customer ko instant payment settle kaise karein?' },
          { label: '🟢 Online/Offline status kaise switch karein?', query: 'Availability status update kaise karein?' },
        ];
      } else {
        return [
          { label: '📦 How to accept incoming pickup requests?', query: 'How to accept and fulfill customer pickup requests?' },
          { label: '⚖️ How to enter verified weight & scale reading?', query: 'How to verify scrap weight and set payout?' },
          { label: '💰 How to process and settle instant payment?', query: 'How does payment processing work for collectors?' },
          { label: '🟢 How to toggle my collector availability?', query: 'How to change my availability status?' },
        ];
      }
    }
  };

  // Generate intelligent context-aware response based on query, role, and language
  const generateAiResponse = (query: string): { text: string; actionButton?: { label: string; tab: string } } => {
    const q = query.toLowerCase();

    // Rates query
    if (q.includes('rate') || q.includes('daam') || q.includes('bhav') || q.includes('price') || q.includes('dam') || q.includes('cost')) {
      if (language === 'hi') {
        return {
          text: `📊 **कबाड़ीकनेक्ट आज की लाइव कबाड़ दरें (औसत प्रति किग्रा):**\n\n• **कागज (Paper):** ₹${SCRAP_RATES.Paper.avgRatePerKg}/kg (${SCRAP_RATES.Paper.rateRange})\n• **प्लास्टिक (Plastic):** ₹${SCRAP_RATES.Plastic.avgRatePerKg}/kg (${SCRAP_RATES.Plastic.rateRange})\n• **लोहा/धातु (Metal):** ₹${SCRAP_RATES.Metal.avgRatePerKg}/kg (${SCRAP_RATES.Metal.rateRange})\n• **ई-कचरा (E-waste):** ₹${SCRAP_RATES['E-waste'].avgRatePerKg}/kg (${SCRAP_RATES['E-waste'].rateRange})\n• **कांच (Glass):** ₹${SCRAP_RATES.Glass.avgRatePerKg}/kg (${SCRAP_RATES.Glass.rateRange})\n\n💡 हमारे सभी कबाड़ीवाले कैलिब्रेटेड डिजिटल तराजू लेकर आते हैं। तुरंत पिकअप बुक करने के लिए नीचे बटन दबाएं!`,
          actionButton: { label: 'कबाड़ बेचें (Sell Scrap)', tab: 'sell' },
        };
      } else if (language === 'hinglish') {
        return {
          text: `📊 **Aaj ke KabadiConnect Live Scrap Rates (Avg per kg):**\n\n• **Paper:** ₹${SCRAP_RATES.Paper.avgRatePerKg}/kg (${SCRAP_RATES.Paper.rateRange})\n• **Plastic:** ₹${SCRAP_RATES.Plastic.avgRatePerKg}/kg (${SCRAP_RATES.Plastic.rateRange})\n• **Metal/Loha:** ₹${SCRAP_RATES.Metal.avgRatePerKg}/kg (${SCRAP_RATES.Metal.rateRange})\n• **E-waste:** ₹${SCRAP_RATES['E-waste'].avgRatePerKg}/kg (${SCRAP_RATES['E-waste'].rateRange})\n• **Glass/Kanch:** ₹${SCRAP_RATES.Glass.avgRatePerKg}/kg (${SCRAP_RATES.Glass.rateRange})\n\nSabhi collectors certified digital scales use karte hain taaki accurate weight mile!`,
          actionButton: { label: 'Scrap Becho (Sell Now)', tab: 'sell' },
        };
      } else {
        return {
          text: `📊 **Today's Official Scrap Benchmark Rates:**\n\n• **Paper:** ₹${SCRAP_RATES.Paper.avgRatePerKg}/kg (${SCRAP_RATES.Paper.rateRange})\n• **Plastic:** ₹${SCRAP_RATES.Plastic.avgRatePerKg}/kg (${SCRAP_RATES.Plastic.rateRange})\n• **Metal:** ₹${SCRAP_RATES.Metal.avgRatePerKg}/kg (${SCRAP_RATES.Metal.rateRange})\n• **E-waste:** ₹${SCRAP_RATES['E-waste'].avgRatePerKg}/kg (${SCRAP_RATES['E-waste'].rateRange})\n• **Glass:** ₹${SCRAP_RATES.Glass.avgRatePerKg}/kg (${SCRAP_RATES.Glass.rateRange})\n\nAll verified partners carry Class-III calibrated digital scales with zero-tampering guarantees.`,
          actionButton: { label: 'Sell Scrap Now', tab: 'sell' },
        };
      }
    }

    // Pickup / booking query
    if (q.includes('pickup') || q.includes('book') || q.includes('schedule') || q.includes('uthane') || q.includes('kaise')) {
      if (language === 'hi') {
        return {
          text: `🚚 **कबाड़ पिकअप बुक करने की 3 आसान चरण:**\n\n1. **कबाड़ चुनें:** श्रेणी (कागज, प्लास्टिक, धातु) और अनुमानित वजन दर्ज करें।\n2. **कबाड़ीवाला चुनें:** अपने नजदीकी सत्यापित कबाड़ीवाले को चुनें या निकटतम पार्टनर से स्वतः कनेक्ट हों।\n3. **समय तय करें:** आज या कल का मनपसंद टाइम-स्लॉट चुनें। पार्टनर डिजिटल तराजू लेकर आपके दरवाजे पर आएगा!\n\nआप कबाड़ के बदले नकद/यूपीआई ले सकते हैं, रीसाइक्लिंग सर्टिफिकेट प्राप्त कर सकते हैं, या रीसायकल उत्पाद भी बदल सकते हैं।`,
          actionButton: { label: 'पिकअप बुक करें', tab: 'sell' },
        };
      } else if (language === 'hinglish') {
        return {
          text: `🚚 **Doorstep Scrap Pickup Schedule Kaise Karein:**\n\n1. **Sell Scrap tap karein:** Category (Plastic, Paper, Metal) aur estimated weight daalein.\n2. **Choose What You Want:** 'Sell for Cash/UPI', 'Recycling Pledge', ya 'Exchange for Product' select karein.\n3. **Select Kabadiwala & Slot:** Time slot fix karein. Collector aapke doorstep par calibrated digital scale lekar aayega!\n\nPickup track karne ke liye 'Track' tab use karein.`,
          actionButton: { label: 'Sell Scrap Screen', tab: 'sell' },
        };
      } else {
        return {
          text: `🚚 **How Doorstep Pickup Works:**\n\n1. Tap **Sell Scrap** and select your scrap category (Plastic, Paper, Metal, E-waste).\n2. **Choose What You Want**: Instant Cash/UPI Payout, Circular Recycling, or Recycled Product Exchange.\n3. Pick your preferred nearby collector and time slot.\n4. Collector arrives with a digital scale, verifies weight, and completes payout in seconds!`,
          actionButton: { label: 'Schedule Pickup', tab: 'sell' },
        };
      }
    }

    // Scale / verification / weight query
    if (q.includes('scale') || q.includes('weigh') || q.includes('vajan') || q.includes('taul') || q.includes('dispute') || q.includes('guarantee')) {
      if (language === 'hi') {
        return {
          text: `⚖️ **डिजिटल तौल और पारदर्शिता गारंटी:**\n\n• कबाड़ीकनेक्ट के सभी पार्टनर भारतीय मानक ब्यूरो (BIS) प्रमाणित क्लास-III डिजिटल तराजू का उपयोग करते हैं।\n• तौल हमेशा आपके सामने खुले स्थान पर की जाती है।\n• तौल के तुरंत बाद ऐप में सत्यापित वजन दर्ज होता है और रसीद बनती है।\n• यदि वजन में 2% से अधिक अंतर लगे, तो मौके पर ही दोबारा तौल कराई जाती है!`,
          actionButton: { label: 'सत्यापन विवरण देखें', tab: 'verification' },
        };
      } else if (language === 'hinglish') {
        return {
          text: `⚖️ **Calibrated Digital Weighing Scale Guarantee:**\n\n• Sabhi KabadiConnect collectors BIS certified Class-III electronic weighing scales use karte hain.\n• Scrap ki weighing hamesha aapke samne hoti hai.\n• Weighing ke turant baad app me verified weight reflect hota hai aur transparent digital bill banta hai!\n• Koi bhi dispute hone par instant dispute hotline available hai.`,
          actionButton: { label: 'Verification Details', tab: 'verification' },
        };
      } else {
        return {
          text: `⚖️ **Fair Digital Weighing Assurance:**\n\n• Every certified collector carries an official Class-III electronic weighing scale with precision calibration.\n• Weighing happens right at your doorstep in front of you.\n• The verified weight is inputted directly into the app to generate an instant transparent invoice.\n• 100% dispute protection guarantee with free re-weighing on demand.`,
          actionButton: { label: 'View Scrap Verification', tab: 'verification' },
        };
      }
    }

    // Product exchange query
    if (q.includes('product') || q.includes('exchange') || q.includes('badle') || q.includes('notebook') || q.includes('pot') || q.includes('marketplace')) {
      if (language === 'hi') {
        return {
          text: `🎁 **कबाड़ के बदले अपसाइकल उत्पाद एक्सचेंज:**\n\nपैसे लेने के बजाय, आप अपने कबाड़ को सीधे पर्यावरण अनुकूल उत्पादों में बदल सकते हैं!\n• **4 kg रद्दी कागज:** 1 प्रीमियम रीसाइक्लिंग नोटबुक\n• **2.5 kg प्लास्टिक:** 1 सेल्फ-वाटरिंग प्लांट पॉट\n• **1.5 kg प्लास्टिक:** 1 हेवी ड्यूटी ईको कैरी बैग\n\nकलेक्टर कबाड़ लेकर आता है और साथ में उत्पाद भी तुरंत डिलीवर करता है!`,
          actionButton: { label: 'उत्पाद मार्केटप्लेस देखें', tab: 'products' },
        };
      } else if (language === 'hinglish') {
        return {
          text: `🎁 **Scrap ke Badle Recycled Products:**\n\nCash payout ke alawa aap scrap ko circular products me exchange kar sakte hain:\n• **4 kg Paper Scrap:** 1 Recycled Eco Notebook\n• **2.5 kg Plastic Scrap:** 1 Self-Watering Planter Pot\n• **1.5 kg Plastic:** 1 Heavy-duty Recycled Tote Bag\n\nCollector scrap pickup ke waqt product direct deliver karta hai!`,
          actionButton: { label: 'Marketplace Kholo', tab: 'products' },
        };
      } else {
        return {
          text: `🎁 **Exchange Scrap for Recycled Goods:**\n\nInstead of cash payout, choose the **Recycled Product** service option:\n• **4 kg Paper** ➔ 1 Premium Recycled Notebook\n• **2.5 kg Plastic** ➔ 1 Self-Watering Eco Planter Pot\n• **1.5 kg Plastic** ➔ 1 Heavy Duty Recycled Tote Bag\n\nThe scrap collector picks up your waste and hands over the product during the same visit!`,
          actionButton: { label: 'Open Marketplace', tab: 'products' },
        };
      }
    }

    // Kabadiwala partner workflow
    if (activeRole === 'kabadiwala') {
      if (language === 'hi') {
        return {
          text: `👨‍🔧 **कबाड़ीवाला पार्टनर गाइड:**\n\n1. **अनुरोध स्वीकारें:** डैशबोर्ड पर 'New Requests' में जाकर 'Accept' दबाएं। ग्राहक को तुरंत लाइव सूचना मिल जाएगी।\n2. **सत्यापित वजन भरें:** ग्राहक के पते पर पहुंचकर डिजिटल तराजू से तौलें, 'Verify & Bill' बटन दबाकर सही वजन और दाम दर्ज करें।\n3. **भुगतान दें:** ग्राहक को कैश या यूपीआई द्वारा भुगतान पूरा करें।\n4. **रीसाइक्लिंग हब:** एकत्रित कबाड़ को पार्टनर रीसाइक्लिंग हब (GreenCycle Hub) में जमा कराएं।`,
          actionButton: { label: 'पार्टनर डैशबोर्ड', tab: 'dashboard' },
        };
      } else if (language === 'hinglish') {
        return {
          text: `👨‍🔧 **Collector Partner Step-by-Step Guide:**\n\n1. **Accept Request:** Dashboard ke 'New Requests' tab me Accept button click karein.\n2. **Navigate & Weigh:** Customer location par digital scale se exact weight measure karein.\n3. **Verify Scrap Modal:** 'Verify & Bill' click karke accurate weight aur final amount enter karein.\n4. **Settle Payment:** Customer ko instant UPI ya cash handover karein aur order complete karein!`,
          actionButton: { label: 'Go to Dashboard', tab: 'dashboard' },
        };
      } else {
        return {
          text: `👨‍🔧 **Collector Partner Workflow Guide:**\n\n1. **Accept Requests:** Go to 'New Requests' in your dashboard and click Accept to confirm slot.\n2. **Doorstep Verification:** Measure scrap with calibrated digital scale.\n3. **Input Verified Quantity:** Click 'Verify Scrap & Set Final Price' to generate transparent receipt.\n4. **Settle Payment:** Confirm UPI transfer or cash payment to complete pickup.`,
          actionButton: { label: 'Go to Dashboard', tab: 'dashboard' },
        };
      }
    }

    // General fallback
    if (language === 'hi') {
      return {
        text: `🌿 **कबाड़ीकनेक्ट एआई गाइड में आपका स्वागत है!**\n\nमैं आपकी कैसे सहायता करूँ? आप मुझसे कबाड़ के दाम, पिकअप शेड्यूल करने, डिजिटल तराजू सत्यापन, रीसाइक्लिंग यात्रा, या कबाड़ के बदले उत्पाद पाने के बारे में कभी भी पूछ सकते हैं।\n\nआप नीचे दिए गए त्वरित बटनों पर क्लिक करके भी तुरंत जानकारी पा सकते हैं!`,
        actionButton: { label: 'होम स्क्रीन पर जाएं', tab: 'home' },
      };
    } else if (language === 'hinglish') {
      return {
        text: `🌿 **KabadiConnect Smart AI Guide:**\n\nAap scrap rates, doorstep pickup booking, verified digital scale weighing, recycling carbon tracking, ya recycled product marketplace ke baare me pooch sakte hain.\n\nNeeche diye gaye quick prompts par tap karein ya apna question type karein!`,
        actionButton: { label: 'Home Page', tab: 'home' },
      };
    } else {
      return {
        text: `🌿 **KabadiConnect AI Smart Guide:**\n\nI can help you with today's scrap rates, scheduling doorstep pickups, digital scale calibration standards, circular recycling tracking, or exchanging waste for eco-products.\n\nFeel free to tap any of the popular questions below or type your inquiry!`,
        actionButton: { label: 'Go to Home', tab: 'home' },
      };
    }
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    // Simulate smart AI thinking delay
    setTimeout(() => {
      const response = generateAiResponse(query);
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        timestamp: 'Just now',
        actionButton: response.actionButton,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'ai',
        text: activeRole === 'customer' ? t('aiWelcomeCustomer') : t('aiWelcomeKabadiwala'),
        timestamp: 'Just now',
      },
    ]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-lg h-[620px] max-h-[90vh] border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 p-4 text-white flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-emerald-300 shadow-inner">
              <Bot className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-emerald-900 animate-pulse"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-sm sm:text-base font-['Outfit'] tracking-tight">
                  {t('aiAssistantTitle')}
                </h3>
                <span className="text-[10px] font-bold bg-emerald-400/20 text-emerald-200 px-1.5 py-0.5 rounded border border-emerald-400/30">
                  SIH 2026
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/90 font-medium">
                {activeRole === 'customer' ? 'Customer Eco Guide' : 'Collector Operations Assistant'} • {language.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleClear}
              title="Reset Conversation"
              className="p-1.5 text-emerald-200 hover:text-white rounded-xl hover:bg-white/10 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-emerald-200 hover:text-white rounded-xl hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Context Banner */}
        <div className="bg-emerald-50/90 px-4 py-2 border-b border-emerald-100 flex items-center justify-between text-[11px] text-emerald-900 shrink-0">
          <span className="flex items-center gap-1.5 font-medium truncate">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Context: <strong>{activeRole === 'customer' ? 'Priya Sharma (Household)' : 'Rajesh Kumar (Collector)'}</strong></span>
          </span>
          {activeReq && (
            <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-emerald-200 text-emerald-800 shrink-0">
              #{activeReq.id} ({activeReq.status})
            </span>
          )}
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isAi = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${isAi ? 'justify-start' : 'justify-end'}`}
              >
                {isAi && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2 ${isAi ? 'text-left' : 'text-right'}`}>
                  <div
                    className={`p-3.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed relative group ${
                      isAi
                        ? 'bg-white text-slate-800 border border-slate-200/90 shadow-xs'
                        : 'bg-emerald-600 text-white shadow-xs font-medium'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>

                    {isAi && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-700 bg-slate-50 rounded transition"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Optional Quick Action Button provided by AI */}
                  {msg.actionButton && (
                    <button
                      onClick={() => {
                        setActiveTab(msg.actionButton!.tab);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold transition shadow-xs"
                    >
                      <span>{msg.actionButton.label}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <span className="text-[10px] text-slate-400 block px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-slate-400 text-xs py-1 px-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center animate-pulse">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-emerald-700">KabadiConnect AI is analyzing...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 pt-2 pb-1 bg-white border-t border-slate-100 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
            {getSuggestions().map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug.query)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-900 hover:border-emerald-300 border border-slate-200 text-slate-700 text-[11px] font-semibold whitespace-nowrap transition shrink-0"
              >
                {sug.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={t('askAnything')}
              className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim()}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl transition shadow-xs shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
