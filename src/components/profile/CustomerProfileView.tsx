import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { ProfileHeader } from './ProfileHeader';
import { EcoImpactStats } from './EcoImpactStats';
import { EnvironmentalImpactCard } from './EnvironmentalImpactCard';
import { ScrapBreakdownCard } from './ScrapBreakdownCard';
import { StreakCard } from './StreakCard';
import { EcoLevelCard } from './EcoLevelCard';
import { AchievementsBadges } from './AchievementsBadges';
import { CertificatesSection } from './CertificatesSection';
import { ShareImpactModal } from './ShareImpactModal';
import { EcoJourneyGrid } from './EcoJourneyGrid';
import { MonthlyImpactCard } from './MonthlyImpactCard';
import { ProfileActionsMenu } from './ProfileActionsMenu';
import { EditProfileModal } from './EditProfileModal';
import { ScrapCategory } from '../../types';
import { Share2, Sparkles } from 'lucide-react';

export const CustomerProfileView: React.FC = () => {
  const { 
    currentUser, 
    scrapRequests, 
    payments, 
    recyclingRecords, 
    updateUserProfile, 
    setActiveTab, 
    setSelectedRequestId,
    logout 
  } = useApp();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Compute realistic dynamic values from user's history + baseline
  const userRequests = useMemo(() => {
    if (!currentUser) return [];
    return scrapRequests.filter((r) => r.userId === currentUser.id);
  }, [scrapRequests, currentUser]);

  // Dynamic calculations
  const dynamicStats = useMemo(() => {
    // Pickups count
    const completedRequests = userRequests.filter((r) => r.status === 'Completed' || r.status === 'On the Way' || r.status === 'Picked Up');
    const dynamicPickups = Math.max(24, completedRequests.length + 20);

    // Total Kg
    let calculatedKg = userRequests.reduce((acc, curr) => acc + (curr.verifiedQuantity || curr.quantity || 0), 0);
    // Baseline realistic total for prototype demonstration
    const totalKg = calculatedKg > 0 ? Number((calculatedKg + 40.5).toFixed(1)) : 86.5;

    // Total Earned
    const userPayments = payments.filter((p) => userRequests.some((r) => r.id === p.requestId));
    const paidSum = userPayments.reduce((acc, curr) => acc + (curr.amount || 0), 0);
    const totalEarned = paidSum > 0 ? paidSum + 1850 : 2450;

    // Category breakdown
    const categoryTotals: Record<ScrapCategory, number> = {
      Paper: 32.0,
      Plastic: 24.0,
      Metal: 18.0,
      Glass: 7.0,
      'E-waste': 5.5,
      Other: 0.0,
    };

    // Add extra from active requests
    userRequests.forEach((r) => {
      const q = r.verifiedQuantity || r.quantity || 0;
      if (categoryTotals[r.scrapCategory] !== undefined) {
        categoryTotals[r.scrapCategory] = Number((categoryTotals[r.scrapCategory] + q * 0.1).toFixed(1));
      }
    });

    // Environmental metrics based on totalKg
    // ~0.213 kg CO2 saved per kg waste diverted
    const co2SavedKg = Number((totalKg * 0.213).toFixed(1));
    // ~7.2 kg scrap diverted ~ 1 tree offset
    const treesSaved = Math.max(1, Math.round(totalKg / 7.2));
    // ~14.45 L water saved per kg scrap diverted
    const waterSavedLiters = Math.round(totalKg * 14.45);

    // Eco Title determination
    let dynamicEcoTitle = '🌱 Eco Champion';
    if (totalKg < 25) dynamicEcoTitle = '🌱 Eco Starter';
    else if (totalKg < 75) dynamicEcoTitle = '🌿 Eco Warrior';
    else if (totalKg < 150) dynamicEcoTitle = '🌱 Eco Champion';
    else dynamicEcoTitle = '🌍 Planet Guardian';

    return {
      pickupsCount: dynamicPickups,
      totalKg,
      totalEarned,
      co2SavedKg,
      treesSaved,
      waterSavedLiters,
      categoryTotals,
      dynamicEcoTitle,
    };
  }, [userRequests, payments]);

  if (!currentUser) return null;

  const currentGoalKg = currentUser.ecoGoalKg || 100;
  const userHandle = currentUser.username || `@${currentUser.name.toLowerCase().replace(/\s+/g, '_')}_recycles`;

  const handleSelectRequestFromJourney = (requestId: string) => {
    setSelectedRequestId(requestId);
    setActiveTab('track');
  };

  const handleUpdateGoal = (newGoal: number) => {
    updateUserProfile({ ecoGoalKg: newGoal });
  };

  return (
    <div className="space-y-5 pb-24 animate-in fade-in duration-200 max-w-4xl mx-auto">
      {/* 1. PROFILE HEADER */}
      <ProfileHeader
        user={currentUser}
        onEditProfile={() => setIsEditModalOpen(true)}
        onShareImpact={() => setIsShareModalOpen(true)}
        onChangeGoal={() => setIsEditModalOpen(true)}
        ecoTitle={currentUser.ecoTitle || dynamicStats.dynamicEcoTitle}
        ecoGoalKg={currentGoalKg}
        totalKg={dynamicStats.totalKg}
      />

      {/* 2. ECO IMPACT SUMMARY (Instagram-Style Stat Counters Row) */}
      <EcoImpactStats
        pickupsCount={dynamicStats.pickupsCount}
        totalKg={dynamicStats.totalKg}
        totalEarned={dynamicStats.totalEarned}
        co2SavedKg={dynamicStats.co2SavedKg}
      />

      {/* Prominent Quick Share Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 rounded-3xl p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md shadow-emerald-600/10">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-emerald-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Social Sustainability Identity
          </div>
          <h3 className="text-base sm:text-lg font-black font-['Outfit']">
            Showcase Your Green Achievements
          </h3>
          <p className="text-xs text-emerald-100">
            Share your verified landfill diversion and CO₂ reduction story card with friends on Instagram & WhatsApp.
          </p>
        </div>

        <button
          onClick={() => setIsShareModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-white text-emerald-900 font-extrabold text-xs hover:bg-emerald-50 transition shadow-xs flex items-center justify-center gap-1.5 self-start sm:self-auto shrink-0 active:scale-95"
        >
          <Share2 className="w-4 h-4 text-emerald-600" />
          <span>Share My Impact</span>
        </button>
      </div>

      {/* 3. ENVIRONMENTAL IMPACT CARD */}
      <EnvironmentalImpactCard
        totalKg={dynamicStats.totalKg}
        treesSaved={dynamicStats.treesSaved}
        waterSavedLiters={dynamicStats.waterSavedLiters}
        co2SavedKg={dynamicStats.co2SavedKg}
      />

      {/* 4. SCRAP CONTRIBUTION BREAKDOWN */}
      <ScrapBreakdownCard
        categoryTotals={dynamicStats.categoryTotals}
        totalKg={dynamicStats.totalKg}
      />

      {/* 5. RECYCLING STREAK 🔥 */}
      <StreakCard
        currentStreakDays={12}
        longestStreakDays={21}
        totalActivitiesCount={32}
      />

      {/* 6. ECO LEVEL / GAMIFICATION */}
      <EcoLevelCard
        currentLevelTitle="ECO WARRIOR"
        nextLevelTitle="RECYCLING CHAMPION 🏆"
        currentPoints={820}
        nextLevelPoints={1000}
      />

      {/* 7. ACHIEVEMENTS / BADGES 🏆 */}
      <AchievementsBadges
        totalKg={dynamicStats.totalKg}
        pickupsCount={dynamicStats.pickupsCount}
      />

      {/* 8. CERTIFICATES 📜 */}
      <CertificatesSection
        userName={currentUser.name}
        totalKg={dynamicStats.totalKg}
      />

      {/* 10 & 11. INSTAGRAM-STYLE ACTIVITY GRID & PERSONAL TIMELINE */}
      <EcoJourneyGrid
        userRequests={userRequests}
        onSelectRequest={handleSelectRequestFromJourney}
        userName={currentUser.name}
      />

      {/* 12 & 14. MONTHLY IMPACT & ECO GOAL PERSONALIZATION */}
      <MonthlyImpactCard
        totalKg={dynamicStats.totalKg}
        currentGoalKg={currentGoalKg}
        onUpdateGoal={handleUpdateGoal}
      />

      {/* 13. PROFILE ACTIONS & SETTINGS */}
      <ProfileActionsMenu
        onEditProfile={() => setIsEditModalOpen(true)}
        onChangeAddress={() => setIsEditModalOpen(true)}
        onLogout={logout}
      />

      {/* Modals */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={currentUser}
        onSave={(data) => {
          updateUserProfile(data);
        }}
      />

      <ShareImpactModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        userName={currentUser.name}
        userHandle={userHandle}
        totalKg={dynamicStats.totalKg}
        treesSaved={dynamicStats.treesSaved}
        co2SavedKg={dynamicStats.co2SavedKg}
        streakDays={12}
      />
    </div>
  );
};
