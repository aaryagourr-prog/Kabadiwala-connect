import React, { useState } from 'react';
import { 
  Edit3, 
  MapPin, 
  Bell, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Check, 
  X,
  PhoneCall,
  FileText,
  Globe
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LanguageSelectorModal } from '../language/LanguageSelectorModal';

interface ProfileActionsMenuProps {
  onEditProfile: () => void;
  onChangeAddress: () => void;
  onLogout: () => void;
}

export const ProfileActionsMenu: React.FC<ProfileActionsMenuProps> = ({
  onEditProfile,
  onChangeAddress,
  onLogout,
}) => {
  const { language, t } = useApp();
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const langLabel = language === 'hi' ? 'हिन्दी (Hindi)' : language === 'hinglish' ? 'Hinglish (Roman)' : 'English';

  // Notification toggles state
  const [notifications, setNotifications] = useState({
    pickupStatus: true,
    kabadiwalaNearby: true,
    streakReminders: true,
    priceUpdates: false,
  });

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs space-y-2">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">
        Account & Settings
      </h3>

      {/* 1. Edit Profile */}
      <button
        onClick={onEditProfile}
        className="w-full p-3.5 rounded-2xl hover:bg-slate-50 transition flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
            <Edit3 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Edit Profile</h4>
            <p className="text-xs text-slate-500">Update photo, name, bio, and eco handle</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition" />
      </button>

      {/* 2. Change Address */}
      <button
        onClick={onChangeAddress}
        className="w-full p-3.5 rounded-2xl hover:bg-slate-50 transition flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Change Address</h4>
            <p className="text-xs text-slate-500">Manage pickup and doorstep service locations</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition" />
      </button>

      {/* 3. Notification Settings */}
      <button
        onClick={() => setShowNotificationsModal(true)}
        className="w-full p-3.5 rounded-2xl hover:bg-slate-50 transition flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Notification Settings</h4>
            <p className="text-xs text-slate-500">Pickup tracking alerts and streak reminders</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition" />
      </button>

      {/* 4. Language Selector */}
      <button
        onClick={() => setShowLanguageModal(true)}
        className="w-full p-3.5 rounded-2xl hover:bg-slate-50 transition flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-100 transition">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-800">Language / भाषा</h4>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                {langLabel}
              </span>
            </div>
            <p className="text-xs text-slate-500">English, हिन्दी, and Hinglish support</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition" />
      </button>

      {/* 5. Help & Support */}
      <button
        onClick={() => setShowHelpModal(true)}
        className="w-full p-3.5 rounded-2xl hover:bg-slate-50 transition flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Help & Support</h4>
            <p className="text-xs text-slate-500">FAQs, scrap weight dispute hotline, and SIH info</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition" />
      </button>

      {/* 6. Logout */}
      <div className="pt-2 border-t border-slate-100">
        <button
          onClick={onLogout}
          className="w-full p-3.5 rounded-2xl hover:bg-rose-50 text-rose-600 transition flex items-center justify-between text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:bg-rose-100 transition">
              <LogOut className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Logout</h4>
              <p className="text-xs text-rose-400">Exit current session and return to role selector</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-rose-400 group-hover:text-rose-600 transition" />
        </button>
      </div>

      {/* Notification Settings Modal */}
      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-slate-900">Notification Preferences</h3>
              </div>
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 pt-1">
              {[
                { key: 'pickupStatus', label: 'Pickup Live Status Tracking', desc: 'Alerts when partner is On the Way' },
                { key: 'kabadiwalaNearby', label: 'Nearby Kabadiwala Availability', desc: 'When collectors are active in your sector' },
                { key: 'streakReminders', label: 'Recycling Streak Reminders', desc: 'Weekly prompts to keep streaks going' },
                { key: 'priceUpdates', label: 'Scrap Benchmark Rate Changes', desc: 'Daily market price movements' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="pr-3">
                    <p className="text-xs font-bold text-slate-800">{item.label}</p>
                    <p className="text-[10px] text-slate-500">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications[item.key as keyof typeof notifications]}
                    onChange={(e) =>
                      setNotifications((prev) => ({ ...prev, [item.key]: e.target.checked }))
                    }
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowNotificationsModal(false)}
              className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}

      {/* Help & Support Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-slate-900">Help & Support</h3>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1">
                <h4 className="font-bold text-emerald-900 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                  SIH Prototype Grievance Helpline
                </h4>
                <p className="text-[11px] text-emerald-800">
                  Toll-free 1800-KABADI-CONNECT (1800-522-234) • Mon-Sat 9AM-7PM
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <h4 className="font-bold text-slate-800">Digital Scale Calibration Guarantee</h4>
                <p className="text-[11px] text-slate-500">
                  All KabadiConnect certified scrap collectors carry calibrated Class-III electronic weighing instruments. If discrepancy exceeds 2%, immediate doorstep dispute recalculation is applied.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <h4 className="font-bold text-slate-800">Smart India Hackathon 2026 Prototype</h4>
                <p className="text-[11px] text-slate-500">
                  KabadiConnect connects informal scrap collectors with households, digitizing the supply chain and promoting circular zero-waste economy.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowHelpModal(false)}
              className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Language Selector Modal */}
      <LanguageSelectorModal
        isOpen={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
      />
    </div>
  );
};
