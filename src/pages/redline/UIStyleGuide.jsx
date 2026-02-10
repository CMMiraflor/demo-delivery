import { useNavigate } from 'react-router-dom';

export default function UIStyleGuide() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen">
      <div className="max-w-[430px] mx-auto bg-white dark:bg-[#1a0c0c] min-h-screen shadow-2xl">
        {/* Top App Bar */}
        <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#1a0c0c]/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span 
              onClick={() => navigate('/redline/dashboard')}
              className="material-symbols-outlined text-[#181111] dark:text-white cursor-pointer"
            >
              arrow_back_ios
            </span>
            <h1 className="text-[#181111] dark:text-white text-lg font-bold tracking-tight">RedLine Style Guide</h1>
          </div>
          <span className="material-symbols-outlined text-primary">palette</span>
        </div>

        <div className="p-5 space-y-8">
          {/* Color Palette Section */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Brand Colors</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="h-20 w-full bg-primary rounded-xl shadow-sm border border-primary/10"></div>
                <div>
                  <p className="text-sm font-bold text-[#181111] dark:text-white">Primary Red</p>
                  <p className="text-xs text-gray-500 font-mono">#ec1313</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-20 w-full bg-white dark:bg-[#221010] rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"></div>
                <div>
                  <p className="text-sm font-bold text-[#181111] dark:text-white">Background</p>
                  <p className="text-xs text-gray-500 font-mono">#f8f6f6</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 mt-4">
              <div className="h-10 bg-gray-900 rounded-lg"></div>
              <div className="h-10 bg-gray-500 rounded-lg"></div>
              <div className="h-10 bg-gray-300 rounded-lg"></div>
              <div className="h-10 bg-gray-100 rounded-lg"></div>
            </div>
          </section>

          {/* Typography Section */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Typography</h3>
            <div className="space-y-4 bg-gray-50 dark:bg-gray-800/30 p-4 rounded-xl">
              <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
                <p className="text-xs text-gray-400 mb-1">Headline (24px Bold)</p>
                <h2 className="text-2xl font-bold text-[#181111] dark:text-white">Shipment Tracking</h2>
              </div>
              <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
                <p className="text-xs text-gray-400 mb-1">Subhead (16px Medium)</p>
                <p className="text-base font-medium text-[#181111] dark:text-gray-200">Delivery Details</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Body (14px Regular)</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Your package has arrived at the local sorting facility and is being processed for delivery.
                </p>
              </div>
            </div>
          </section>

          {/* Buttons Section */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Action Buttons</h3>
            <div className="space-y-3">
              <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                REQUEST DELIVERY
                <span className="material-symbols-outlined text-sm">local_shipping</span>
              </button>
              <button className="w-full bg-transparent border-2 border-primary text-primary py-4 rounded-xl font-bold text-sm hover:bg-primary/5 transition-colors">
                VIEW TRACKING HISTORY
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-800 text-gray-400 py-4 rounded-xl font-bold text-sm cursor-not-allowed">
                CANCEL SHIPMENT
              </button>
            </div>
          </section>

          {/* Status Chips Section */}
          <section className="pb-10">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Status Chips</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="size-2 bg-gray-400 rounded-full"></span>
                China Warehouse
              </span>
              <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                Sea Transit
              </span>
              <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="size-2 bg-green-500 rounded-full"></span>
                Delivered
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
