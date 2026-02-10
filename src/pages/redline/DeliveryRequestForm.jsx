import { useNavigate } from 'react-router-dom';

export default function DeliveryRequestForm() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white dark:bg-black relative overflow-hidden font-inter">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-[#e6dbdb] dark:border-[#3d2a2a] px-4 py-3 flex items-center justify-between">
        <button 
          onClick={() => navigate('/redline/all-shipments')}
          className="w-10 h-10 flex items-center justify-start text-primary"
        >
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-center flex-1">Delivery Request</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        {/* Shipment ID Card */}
        <div className="p-4">
          <div className="bg-background-light dark:bg-[#321a1a] rounded-xl p-4 flex items-center justify-between border border-[#e6dbdb] dark:border-[#3d2a2a]">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2 rounded-lg">
                <span className="material-symbols-outlined text-[24px]">package_2</span>
              </div>
              <div>
                <p className="text-xs font-medium text-[#896161] dark:text-[#c4a4a4] uppercase tracking-wider">Shipment ID</p>
                <p className="text-base font-bold dark:text-white">RL-10293</p>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-[#e6dbdb] dark:bg-[#4d3535] px-2 py-1 rounded text-[#5e4545] dark:text-[#d9c5c5] uppercase">Read-only</span>
          </div>
        </div>

        <div className="px-4 pb-4">
          <h2 className="text-sm font-semibold text-[#896161] dark:text-[#c4a4a4] mb-4 uppercase tracking-widest">Recipient Details</h2>
          <div className="space-y-4">
            {/* Recipient Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1">Full Name</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#896161] text-[20px]">person</span>
                <input 
                  className="w-full h-14 pl-12 pr-4 bg-white dark:bg-[#1a0c0c] border border-[#e6dbdb] dark:border-[#3d2a2a] rounded-xl text-base focus:ring-1 focus:ring-primary focus:border-primary" 
                  placeholder="e.g. John Doe" 
                  type="text"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1">Mobile Number</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#896161] text-[20px]">smartphone</span>
                <input 
                  className="w-full h-14 pl-12 pr-4 bg-white dark:bg-[#1a0c0c] border border-[#e6dbdb] dark:border-[#3d2a2a] rounded-xl text-base focus:ring-1 focus:ring-primary focus:border-primary" 
                  placeholder="+1 (555) 000-0000" 
                  type="tel"
                />
              </div>
            </div>

            <h2 className="text-sm font-semibold text-[#896161] dark:text-[#c4a4a4] pt-4 mb-2 uppercase tracking-widest">Location Info</h2>

            {/* Address */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1">Delivery Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-4 text-[#896161] text-[20px]">location_on</span>
                <textarea 
                  className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#1a0c0c] border border-[#e6dbdb] dark:border-[#3d2a2a] rounded-xl text-base focus:ring-1 focus:ring-primary focus:border-primary resize-none" 
                  placeholder="Enter full street address" 
                  rows="3"
                ></textarea>
              </div>
            </div>

            {/* Landmark */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold pl-1">Landmark (Optional)</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#896161] text-[20px]">apartment</span>
                <input 
                  className="w-full h-14 pl-12 pr-4 bg-white dark:bg-[#1a0c0c] border border-[#e6dbdb] dark:border-[#3d2a2a] rounded-xl text-base focus:ring-1 focus:ring-primary focus:border-primary" 
                  placeholder="e.g. Near Central Park" 
                  type="text"
                />
              </div>
            </div>

            <h2 className="text-sm font-semibold text-[#896161] dark:text-[#c4a4a4] pt-4 mb-2 uppercase tracking-widest">Scheduling</h2>

            {/* Date & Time Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold pl-1">Date</label>
                <input 
                  className="w-full h-14 px-4 bg-white dark:bg-[#1a0c0c] border border-[#e6dbdb] dark:border-[#3d2a2a] rounded-xl text-base focus:ring-1 focus:ring-primary focus:border-primary" 
                  type="date"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold pl-1">Time</label>
                <input 
                  className="w-full h-14 px-4 bg-white dark:bg-[#1a0c0c] border border-[#e6dbdb] dark:border-[#3d2a2a] rounded-xl text-base focus:ring-1 focus:ring-primary focus:border-primary" 
                  type="time"
                />
              </div>
            </div>

            {/* Confirmation Checkbox */}
            <div className="flex items-start gap-3 pt-6 pb-4">
              <div className="flex items-center h-6">
                <input 
                  className="h-5 w-5 rounded-md border-[#e6dbdb] dark:border-[#3d2a2a] text-primary focus:ring-primary cursor-pointer" 
                  id="confirm" 
                  type="checkbox"
                />
              </div>
              <label className="text-sm leading-6 font-medium text-[#181111] dark:text-white cursor-pointer select-none" htmlFor="confirm">
                I confirm that the provided address and contact details are accurate and ready for delivery.
              </label>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed Bottom Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white dark:from-black dark:via-black to-transparent pt-8">
        <button className="w-full bg-primary hover:bg-[#d10f0f] text-white py-4 rounded-xl font-bold text-lg shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2">
          Submit Request
          <span className="material-symbols-outlined">send</span>
        </button>
      </div>
    </div>
  );
}
