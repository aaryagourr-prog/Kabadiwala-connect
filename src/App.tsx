import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { SihDemoBanner } from './components/common/SihDemoBanner';
import { DemoGuideModal } from './components/common/DemoGuideModal';

import { LoginView } from './components/auth/LoginView';
import { CustomerHome } from './components/customer/CustomerHome';
import { SellScrapFlow } from './components/customer/SellScrapFlow';
import { TrackPickupView } from './components/customer/TrackPickupView';
import { ScrapVerificationView } from './components/customer/ScrapVerificationView';
import { PaymentView } from './components/customer/PaymentView';
import { RecyclingJourneyView } from './components/customer/RecyclingJourneyView';
import { RecycledProductsMarketplace } from './components/customer/RecycledProductsMarketplace';
import { RequestsListView } from './components/customer/RequestsListView';
import { FindKabadiwalaView } from './components/customer/FindKabadiwalaView';
import { CustomerProfileView } from './components/profile/CustomerProfileView';

import { KabadiwalaDashboard } from './components/kabadiwala/KabadiwalaDashboard';
import { AiAssistantFloatingButton } from './components/ai/AiAssistantFloatingButton';

const MainContent: React.FC = () => {
  const { currentUser, activeRole, activeTab } = useApp();
  const [showDemoGuide, setShowDemoGuide] = useState(false);

  // If not logged in, show Login / Signup screen
  if (!currentUser) {
    return <LoginView />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-['Plus_Jakarta_Sans'] antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Smart India Hackathon Live Presentation Control Banner */}
      <SihDemoBanner onOpenGuide={() => setShowDemoGuide(true)} />

      {/* App Header */}
      <Header onOpenGuide={() => setShowDemoGuide(true)} />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-4 pb-20">
        {activeRole === 'customer' ? (
          <>
            {activeTab === 'home' && <CustomerHome />}
            {activeTab === 'sell' && <SellScrapFlow />}
            {activeTab === 'find-kabadiwala' && <FindKabadiwalaView />}
            {activeTab === 'requests' && <RequestsListView />}
            {activeTab === 'track' && <TrackPickupView />}
            {activeTab === 'verification' && <ScrapVerificationView />}
            {activeTab === 'payment' && <PaymentView />}
            {activeTab === 'recycling' && <RecyclingJourneyView />}
            {activeTab === 'products' && <RecycledProductsMarketplace />}
            {activeTab === 'profile' && <CustomerProfileView />}
          </>
        ) : (
          /* Kabadiwala Dashboard */
          <KabadiwalaDashboard />
        )}
      </main>

      {/* Floating AI Assistant for SIH Hackathon */}
      <AiAssistantFloatingButton />

      {/* Sticky Role-Specific Bottom Navigation Bar */}
      <BottomNav />

      {/* SIH Presentation Walkthrough Modal */}
      <DemoGuideModal
        isOpen={showDemoGuide}
        onClose={() => setShowDemoGuide(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
