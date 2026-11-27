import React, { useState } from 'react';
import { ScrapRequest } from '../../types';
import { 
  Grid3X3, 
  List, 
  Truck, 
  Recycle, 
  Gift, 
  Award, 
  Laptop, 
  Calendar, 
  ExternalLink,
  Clock,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface EcoJourneyProps {
  userRequests: ScrapRequest[];
  onSelectRequest: (requestId: string) => void;
  userName: string;
}

interface JourneyItem {
  id: string;
  type: 'sold' | 'recycled' | 'pickup' | 'ewaste' | 'achievement' | 'certificate' | 'product';
  title: string;
  subtitle: string;
  category: string;
  date: string;
  weight?: string;
  icon: string;
  imageUrl?: string;
  requestId?: string;
  badge?: string;
}

export const EcoJourneyGrid: React.FC<EcoJourneyProps> = ({
  userRequests,
  onSelectRequest,
  userName,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [activeFilter, setActiveFilter] = useState<'all' | 'pickups' | 'recycling' | 'milestones'>('all');
  const [selectedItem, setSelectedItem] = useState<JourneyItem | null>(null);

  // Synthesize requests + verified milestones into Instagram-style journey items
  const journeyItems: JourneyItem[] = [
    // Real user requests
    ...userRequests.map((req): JourneyItem => ({
      id: req.id,
      type: req.selectedOption === 'sell' ? 'sold' : req.selectedOption === 'recycle' ? 'recycled' : 'product',
      title: req.selectedOption === 'sell' 
        ? `Sold ${req.scrapCategory} Scrap` 
        : req.selectedOption === 'recycle' 
        ? `Recycled ${req.scrapCategory}` 
        : `Exchanged for Upcycled Product`,
      subtitle: `${req.verifiedQuantity || req.quantity} ${req.unit} • ${req.kabadiwalaName || 'Partner'}`,
      category: req.scrapCategory,
      date: req.date === 'Today' ? 'Today' : req.date,
      weight: `${req.verifiedQuantity || req.quantity} ${req.unit}`,
      icon: req.scrapCategory === 'E-waste' ? '💻' : req.scrapCategory === 'Paper' ? '📄' : req.scrapCategory === 'Metal' ? '🔩' : '🧴',
      imageUrl: req.photo || (req.scrapCategory === 'Plastic' 
        ? 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400&auto=format&fit=crop&q=80'),
      requestId: req.id,
      badge: req.status,
    })),
    // Additional realistic milestone events
    {
      id: 'm-1',
      type: 'ewaste',
      title: 'Recycled 2 kg Dead Gadgets',
      subtitle: 'Certified e-waste collection with safe PCB component recovery',
      category: 'E-waste',
      date: '28 Aug 2026',
      weight: '2.0 kg',
      icon: '💻',
      imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&auto=format&fit=crop&q=80',
      badge: 'Certified',
    },
    {
      id: 'm-2',
      type: 'achievement',
      title: 'Earned "Eco Starter" Badge',
      subtitle: 'Crossed 10 kg verified diverted waste milestone',
      category: 'Milestone',
      date: '20 Aug 2026',
      icon: '🏆',
      badge: 'Badge Unlocked',
    },
    {
      id: 'm-3',
      type: 'certificate',
      title: 'Responsible Recycling Certificate',
      subtitle: 'Issued by Smart India Hackathon Sustainability Board (KC-CERT-1024)',
      category: 'Credential',
      date: '15 Aug 2026',
      icon: '📜',
      badge: 'Verified',
    },
    {
      id: 'm-4',
      type: 'product',
      title: 'Received Recycled Notebook',
      subtitle: 'Made from 4 kg of recycled customer paper scrap',
      category: 'Upcycling',
      date: '04 Sep 2026',
      icon: '🎁',
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
      badge: 'Delivered',
    }
  ];

  const filteredItems = journeyItems.filter((item) => {
    if (activeFilter === 'pickups') return item.type === 'sold' || item.type === 'pickup';
    if (activeFilter === 'recycling') return item.type === 'recycled' || item.type === 'ewaste';
    if (activeFilter === 'milestones') return item.type === 'achievement' || item.type === 'certificate';
    return true;
  });

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs">
      {/* Header and View Toggle (Instagram Grid vs Timeline) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">♻️</span>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              My Eco Journey
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Documented history of scrap sold, recycled, and milestones
          </p>
        </div>

        {/* View Toggle Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl self-start sm:self-auto border border-slate-200/80">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              viewMode === 'grid'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
          <button
            onClick={() => setViewMode('timeline')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              viewMode === 'timeline'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Timeline</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 border-b border-slate-100">
        {[
          { id: 'all', label: 'All Activities' },
          { id: 'pickups', label: '🚚 Pickups' },
          { id: 'recycling', label: '🌱 Recycling' },
          { id: 'milestones', label: '🏆 Milestones' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeFilter === tab.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODE 1: Instagram-style Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.requestId) {
                  onSelectRequest(item.requestId);
                } else {
                  setSelectedItem(item);
                }
              }}
              className="group aspect-square rounded-2xl border border-slate-200 overflow-hidden relative cursor-pointer bg-slate-100 hover:shadow-md transition flex flex-col justify-between p-3"
            >
              {/* If photo exists, use as backdrop */}
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
              )}

              {/* Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 transition-opacity" />

              {/* Top pill inside card */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xl filter drop-shadow-sm">{item.icon}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold bg-white/90 backdrop-blur-xs text-slate-900 px-2 py-0.5 rounded-full shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Bottom text inside card */}
              <div className="relative z-10 text-white">
                <p className="text-xs font-black line-clamp-1 leading-tight text-white drop-shadow-xs">
                  {item.title}
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-200 mt-1">
                  <span>{item.date}</span>
                  {item.weight && <span className="font-bold text-emerald-300">{item.weight}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* MODE 2: Personal Timeline View */
        <div className="space-y-4 pl-2">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.requestId) {
                  onSelectRequest(item.requestId);
                } else {
                  setSelectedItem(item);
                }
              }}
              className="flex items-start gap-3.5 group cursor-pointer"
            >
              {/* Timeline marker with connecting vertical line */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-lg group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition shadow-xs">
                  {item.icon}
                </div>
                {idx !== filteredItems.length - 1 && (
                  <div className="w-0.5 h-10 bg-slate-200 my-1" />
                )}
              </div>

              {/* Activity details card */}
              <div className="flex-1 bg-slate-50/80 hover:bg-slate-100/80 p-3.5 rounded-2xl border border-slate-200/80 transition flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 font-mono uppercase">
                      {item.date}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 mt-0.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {item.weight && (
                    <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl">
                      {item.weight}
                    </span>
                  )}
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for items without a direct request ID */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 shadow-xl space-y-4 text-center">
            <div className="text-4xl">{selectedItem.icon}</div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase">{selectedItem.date}</span>
              <h3 className="text-base font-extrabold text-slate-900 mt-1">{selectedItem.title}</h3>
              <p className="text-xs text-slate-600 mt-2">{selectedItem.subtitle}</p>
            </div>
            <button
              onClick={() => setSelectedItem(null)}
              className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
