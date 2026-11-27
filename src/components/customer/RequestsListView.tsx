import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ClipboardList, 
  Search, 
  Filter, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  IndianRupee, 
  Truck, 
  Recycle, 
  Plus 
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const RequestsListView: React.FC = () => {
  const { 
    scrapRequests, 
    currentUser, 
    setSelectedRequestId, 
    setActiveTab 
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter for current customer
  const myRequests = scrapRequests.filter(r => r.userId === currentUser?.id || currentUser?.role === 'kabadiwala');

  const filtered = myRequests.filter(r => {
    if (filter === 'active') return r.status !== 'Completed' && r.status !== 'Rejected';
    if (filter === 'completed') return r.status === 'Completed';
    return true;
  }).filter(r => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.id.toLowerCase().includes(q) ||
      r.scrapCategory.toLowerCase().includes(q) ||
      r.kabadiwalaName.toLowerCase().includes(q)
    );
  });

  const handleOpenRequest = (reqId: string, status: string, option: string) => {
    setSelectedRequestId(reqId);
    if (status === 'Completed' && option === 'sell') {
      setActiveTab('payment');
    } else if (option === 'recycle') {
      setActiveTab('recycling');
    } else {
      setActiveTab('track');
    }
  };

  return (
    <div className="space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
            My Scrap Requests
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            View real-time status and historical logs of all your scrap collections.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('sell')}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 self-start sm:self-auto transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Pickup Request</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
          {(['all', 'active', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition capitalize ${
                filter === tab
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab === 'all' ? 'All Requests' : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID or Category..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-6">
            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No requests found</p>
            <p className="text-xs text-slate-400 mt-1">Try changing filter or create a new scrap pickup.</p>
          </div>
        ) : (
          filtered.map((req) => (
            <div
              key={req.id}
              onClick={() => handleOpenRequest(req.id, req.status, req.selectedOption)}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 hover:border-emerald-400 transition cursor-pointer shadow-xs hover:shadow-md space-y-3 group"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    #{req.id}
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {req.scrapCategory} • {req.quantity} {req.unit}
                  </span>
                </div>
                <StatusBadge status={req.status} size="sm" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5 truncate">
                  <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Collector: <strong className="text-slate-900">{req.kabadiwalaName}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{req.date} ({req.time})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{req.address}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-emerald-800 capitalize">
                    {req.selectedOption === 'sell' ? '💰 Sell Scrap' : req.selectedOption === 'recycle' ? '♻️ Recycling' : '🎁 Product Exchange'}
                  </span>
                  {req.selectedOption === 'sell' && (
                    <span className="font-extrabold text-slate-900 ml-1">
                      (₹{req.finalPrice || req.estimatedPrice})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-emerald-700 font-bold group-hover:translate-x-1 transition">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
