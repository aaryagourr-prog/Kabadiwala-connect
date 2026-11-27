import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RecycledProduct } from '../../types';
import { 
  Gift, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  PackageCheck, 
  Truck, 
  Leaf, 
  X, 
  ShieldCheck 
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const RecycledProductsMarketplace: React.FC = () => {
  const { 
    recycledProducts, 
    productRequests, 
    currentUser, 
    createProductRequest, 
    setActiveTab 
  } = useApp();

  const [selectedProduct, setSelectedProduct] = useState<RecycledProduct | null>(null);
  const [customerScrapInfo, setCustomerScrapInfo] = useState<string>('Pledged 5 kg mixed paper/cartons');
  const [deliveryAddress, setDeliveryAddress] = useState<string>(currentUser?.address || 'Flat 402, Green Meadows, Jaipur Road, Laxmangarh');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [newReqId, setNewReqId] = useState<string>('');

  const handleOpenModal = (prod: RecycledProduct) => {
    setSelectedProduct(prod);
    setCustomerScrapInfo(`Pledged ${prod.requiredScrapQuantity} ${prod.unit} from home`);
    setIsSuccess(false);
  };

  const handleConfirmRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    const req = createProductRequest(selectedProduct.id, customerScrapInfo, deliveryAddress);
    setNewReqId(req.id);
    setIsSuccess(true);
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-200">
      {/* Top Banner (Section 13) */}
      <div className="rounded-3xl bg-gradient-to-br from-purple-700 via-indigo-800 to-slate-900 text-white p-6 shadow-lg shadow-purple-900/15 relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/30 border border-purple-400/30 text-purple-200 text-xs font-semibold mb-3">
            <Gift className="w-3.5 h-3.5" />
            <span>Upcycle & Exchange Marketplace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-['Outfit']">
            Get Recycled Products 🎁
          </h1>
          <p className="mt-1 text-sm text-purple-100 font-medium">
            “Turn your scrap into something useful.”
          </p>
          <p className="text-xs text-purple-200/80 mt-2">
            Pledge recyclable household waste to receive beautifully crafted, eco-certified upcycled lifestyle essentials directly at your door.
          </p>
        </div>
        <div className="absolute right-4 bottom-2 opacity-10 pointer-events-none">
          <Gift className="w-44 h-44" />
        </div>
      </div>

      {/* RECENT PRODUCT REQUESTS TRACKER IF ANY */}
      {productRequests.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Your Active Product Exchanges
          </h3>
          <div className="space-y-2">
            {productRequests.map((pr) => (
              <div
                key={pr.id}
                className="p-3 rounded-xl bg-purple-50/50 border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="font-extrabold text-xs text-slate-900">{pr.productName}</span>
                  <p className="text-[11px] text-slate-500">
                    Scrap: {pr.customerScrapInfo} • {pr.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={pr.status} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PRODUCTS GRID (Section 13 Requirements) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Available Recycled Products Catalog
            </h2>
            <p className="text-xs text-slate-500">Zero-waste exchange items</p>
          </div>
          <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
            {recycledProducts.length} Products Available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recycledProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-extrabold text-purple-900 shadow-xs">
                    Offset: {product.carbonOffset}
                  </div>
                  <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[11px] font-bold ${
                    product.availability === 'Available'
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}>
                    {product.availability === 'Available' ? '🟢 Available' : '🟡 Low Stock'}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-purple-800 transition">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Required Scrap:</span>
                    <span className="font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                      {product.requiredScrapQuantity} {product.unit}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => handleOpenModal(product)}
                  className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>Select Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCT REQUEST MODAL (Section 14 Requirements) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 overflow-hidden">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleConfirmRequest} className="space-y-4">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                      Product Request
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                      Exchange Scrap for Product
                    </h3>
                  </div>
                </div>

                <div className="p-3.5 bg-purple-50/60 rounded-2xl border border-purple-100 flex items-center gap-3">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">
                      {selectedProduct.name}
                    </h4>
                    <p className="text-xs text-purple-900 font-semibold mt-0.5">
                      Required: {selectedProduct.requiredScrapQuantity} {selectedProduct.unit}
                    </p>
                    <span className="text-[10px] text-slate-500">
                      Eco-Score: {selectedProduct.ecoScore} • {selectedProduct.carbonOffset}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Scrap Contribution
                  </label>
                  <input
                    type="text"
                    required
                    value={customerScrapInfo}
                    onChange={(e) => setCustomerScrapInfo(e.target.value)}
                    placeholder="e.g. 2 kg Paper or 3 kg Plastic containers"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Your delivery address"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/20 flex items-center gap-1.5 transition"
                  >
                    <span>Confirm Product Request</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            ) : (
              /* Confirmation Success Screen (Section 14) */
              <div className="text-center py-4 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-3xl">
                  🎉
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                    Product Requested Successfully!
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Your {selectedProduct.name} exchange has been logged.
                  </p>
                </div>

                {/* 4-stage tracking: Product Requested → Processing → Ready → Delivered */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Product Fulfillment Journey
                  </span>
                  <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-bold">
                    <div className="p-1.5 rounded-lg bg-purple-600 text-white">
                      ① Requested
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-200 text-slate-600">
                      ② Processing
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-200 text-slate-600">
                      ③ Ready
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-200 text-slate-600">
                      ④ Delivered
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    A collector will verify scrap during scheduled visit and dispatch your upcycled product.
                  </p>
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
