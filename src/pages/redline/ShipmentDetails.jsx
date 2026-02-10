import { useNavigate, useParams } from 'react-router-dom';

export default function ShipmentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-gray-800 px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center">Shipment Details</h1>
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-2xl">more_vert</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4">
        {/* Shipment ID Card */}
        <div className="bg-primary text-white rounded-xl p-6 mb-6">
          <p className="text-sm font-medium opacity-90 mb-1">Tracking Number</p>
          <h2 className="text-2xl font-bold mb-4">#{id}</h2>
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">IN TRANSIT</span>
            <span className="text-sm opacity-90">• 65% Complete</span>
          </div>
        </div>

        {/* Details Section */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 mb-4">
          <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Shipment Information</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Customer</p>
              <p className="text-base font-semibold text-zinc-900 dark:text-white">Global Trade Inc.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Origin</p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">China</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Destination</p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">Philippines</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Weight</p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">450 kg</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Volume</p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">2.5 m³</p>
              </div>
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4">
          <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Timeline</h3>
          
          <div className="space-y-4 relative before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-700">
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 size-4 rounded-full bg-primary border-2 border-white dark:border-zinc-900"></div>
              <div>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">In Transit</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Oct 24, 2023 • 10:30 AM</p>
              </div>
            </div>
            
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 size-4 rounded-full bg-gray-300 dark:bg-gray-600 border-2 border-white dark:border-zinc-900"></div>
              <div>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Left China Port</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Oct 22, 2023 • 2:15 PM</p>
              </div>
            </div>
            
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 size-4 rounded-full bg-gray-300 dark:bg-gray-600 border-2 border-white dark:border-zinc-900"></div>
              <div>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Arrived at Warehouse</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Oct 20, 2023 • 9:00 AM</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
