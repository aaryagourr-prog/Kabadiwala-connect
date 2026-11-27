import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, ClipboardList, Gift, User, LayoutDashboard, Truck, WalletCards } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeRole, activeTab, setActiveTab, scrapRequests, currentKabadiwala } = useApp();

  // Incoming new requests count for Kabadiwala
  const pendingCount = currentKabadiwala
    ? scrapRequests.filter(r => r.kabadiwalaId === currentKabadiwala.id && r.status === 'Requested').length
    : 0;

  if (activeRole === 'customer') {
    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="max-w-md mx-auto grid grid-cols-4 h-16">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center gap-1 transition ${
              activeTab === 'home' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Home className={`w-5 h-5 ${activeTab === 'home' ? 'text-emerald-600' : ''}`} />
            <span className="text-[11px] font-medium leading-none">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('requests')}
            className={`flex flex-col items-center justify-center gap-1 transition ${
              activeTab === 'requests' || activeTab === 'track' || activeTab === 'verification' || activeTab === 'payment' || activeTab === 'recycling'
                ? 'text-emerald-700 font-bold' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ClipboardList className={`w-5 h-5 ${
              activeTab === 'requests' || activeTab === 'track' ? 'text-emerald-600' : ''
            }`} />
            <span className="text-[11px] font-medium leading-none">Requests</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`flex flex-col items-center justify-center gap-1 transition ${
              activeTab === 'products' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Gift className={`w-5 h-5 ${activeTab === 'products' ? 'text-emerald-600' : ''}`} />
            <span className="text-[11px] font-medium leading-none">Products</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 transition ${
              activeTab === 'profile' || activeTab === 'history' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className={`w-5 h-5 ${activeTab === 'profile' ? 'text-emerald-600' : ''}`} />
            <span className="text-[11px] font-medium leading-none">Profile</span>
          </button>
        </div>
      </nav>
    );
  }

  // Kabadiwala Bottom Nav
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
      <div className="max-w-md mx-auto grid grid-cols-4 h-16">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center gap-1 transition ${
            activeTab === 'dashboard' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutDashboard className={`w-5 h-5 ${activeTab === 'dashboard' ? 'text-emerald-600' : ''}`} />
          <span className="text-[11px] font-medium leading-none">Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('kabadiwala-requests')}
          className={`relative flex flex-col items-center justify-center gap-1 transition ${
            activeTab === 'kabadiwala-requests' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <Truck className={`w-5 h-5 ${activeTab === 'kabadiwala-requests' ? 'text-emerald-600' : ''}`} />
            {pendingCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-amber-500 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {pendingCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium leading-none">Pickups</span>
        </button>

        <button
          onClick={() => setActiveTab('earnings')}
          className={`flex flex-col items-center justify-center gap-1 transition ${
            activeTab === 'earnings' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <WalletCards className={`w-5 h-5 ${activeTab === 'earnings' ? 'text-emerald-600' : ''}`} />
          <span className="text-[11px] font-medium leading-none">Earnings</span>
        </button>

        <button
          onClick={() => setActiveTab('kabadiwala-profile')}
          className={`flex flex-col items-center justify-center gap-1 transition ${
            activeTab === 'kabadiwala-profile' ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className={`w-5 h-5 ${activeTab === 'kabadiwala-profile' ? 'text-emerald-600' : ''}`} />
          <span className="text-[11px] font-medium leading-none">Profile</span>
        </button>
      </div>
    </nav>
  );
};
