import React from 'react';
import { PickupStatus, PaymentStatus, RecyclingStatus, ProductStatus } from '../../types';
import { CheckCircle2, Clock, Truck, PackageCheck, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

interface StatusBadgeProps {
  status: PickupStatus | PaymentStatus | RecyclingStatus | ProductStatus | string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs font-semibold',
    lg: 'px-3 py-1.5 text-sm font-semibold'
  }[size];

  switch (status) {
    // Pickup Statuses
    case 'Requested':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 ${sizeClasses}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping"></span>
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>Requested</span>
        </span>
      );
    case 'Accepted':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 ${sizeClasses}`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
          <span>Accepted</span>
        </span>
      );
    case 'On the Way':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 ${sizeClasses}`}>
          <Truck className="w-3.5 h-3.5 text-purple-600 animate-bounce" />
          <span>On the Way</span>
        </span>
      );
    case 'Picked Up':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 ${sizeClasses}`}>
          <PackageCheck className="w-3.5 h-3.5 text-teal-600" />
          <span>Picked Up</span>
        </span>
      );
    case 'Completed':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 ${sizeClasses}`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Completed</span>
        </span>
      );
    case 'Rejected':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 ${sizeClasses}`}>
          <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
          <span>Rejected</span>
        </span>
      );

    // Payment Statuses
    case 'Pending':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 ${sizeClasses}`}>
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>Payment Pending</span>
        </span>
      );
    case 'Processing':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 ${sizeClasses}`}>
          <RefreshCw className="w-3.5 h-3.5 text-sky-600 animate-spin" />
          <span>Processing</span>
        </span>
      );
    case 'Paid':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 ${sizeClasses}`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
          <span>Paid</span>
        </span>
      );

    // Recycling Statuses
    case 'Scrap Collected':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 ${sizeClasses}`}>
          <PackageCheck className="w-3.5 h-3.5 text-cyan-600" />
          <span>Scrap Collected</span>
        </span>
      );
    case 'Sent for Recycling':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 ${sizeClasses}`}>
          <Truck className="w-3.5 h-3.5 text-indigo-600" />
          <span>Sent for Recycling</span>
        </span>
      );
    case 'Under Processing':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 ${sizeClasses}`}>
          <RefreshCw className="w-3.5 h-3.5 text-amber-600 animate-spin" />
          <span>Under Processing</span>
        </span>
      );
    case 'Recycling Completed':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 ${sizeClasses}`}>
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Recycling Completed</span>
        </span>
      );

    // Product Statuses
    case 'Product Requested':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 ${sizeClasses}`}>
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>Product Requested</span>
        </span>
      );
    case 'Ready':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 ${sizeClasses}`}>
          <PackageCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Ready for Dispatch</span>
        </span>
      );
    case 'Delivered':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 ${sizeClasses}`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Delivered</span>
        </span>
      );

    default:
      return (
        <span className={`inline-flex items-center rounded-full bg-slate-100 text-slate-700 border border-slate-200 ${sizeClasses}`}>
          {status}
        </span>
      );
  }
};
