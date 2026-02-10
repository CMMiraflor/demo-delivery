import { useNavigate } from 'react-router-dom';

export default function TrackShipment() {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden pb-20 bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 justify-between border-b border-slate-200 dark:border-slate-800">
        <div 
          onClick={() => navigate('/kaeru/home')}
          className="text-primary-kaeru flex size-10 shrink-0 items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </div>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Track Your Shipment</h2>
      </div>

      {/* Search Section */}
      <div className="px-4 py-6 bg-[#f8f6f6] dark:bg-[#211111] japanese-pattern">
        <div className="max-w-md mx-auto">
          <label className="flex flex-col w-full">
            <div className="flex w-full items-stretch rounded-xl h-14 bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="text-primary-kaeru flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input 
                className="form-input flex w-full border-none bg-transparent focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-400 text-base font-normal px-3" 
                placeholder="Enter Tracking Number (e.g. PH123456)"
              />
              <div className="p-2">
                <button className="bg-primary-kaeru text-white px-5 rounded-lg h-full font-semibold text-sm hover:bg-primary-kaeru/90 transition-colors">
                  Track
                </button>
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* Active Shipment Card */}
      <div className="px-4 py-4">
        <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest px-1 pb-4">Active Shipment</h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          {/* Card Header */}
          <div className="p-5 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-primary-kaeru text-xs font-bold uppercase tracking-wider">Tracking ID: PH778899</p>
              <h4 className="text-slate-900 dark:text-white text-xl font-bold">Dai-box to Manila</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Expected Delivery: Oct 25, 2023</p>
            </div>
            <div className="bg-primary-kaeru/10 dark:bg-primary-kaeru/20 text-primary-kaeru px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <span className="size-2 rounded-full bg-primary-kaeru animate-pulse"></span>
              In Transit
            </div>
          </div>

          {/* Progress Visual */}
          <div className="px-5 pb-8">
            <div className="relative flex justify-between items-center w-full mt-4">
              {/* Background Line */}
              <div className="absolute h-1 w-full bg-slate-100 dark:bg-slate-800 top-1/2 -translate-y-1/2 rounded-full"></div>
              {/* Active Line */}
              <div className="absolute h-1 w-2/3 bg-primary-kaeru top-1/2 -translate-y-1/2 rounded-full"></div>
              
              {/* Steps */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="size-8 rounded-full bg-primary-kaeru text-white flex items-center justify-center shadow-lg shadow-primary-kaeru/30">
                  <span className="material-symbols-outlined text-sm">package_2</span>
                </div>
                <span className="text-[10px] font-bold text-slate-900 dark:text-white uppercase tracking-tighter">Preparing</span>
              </div>
              
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="size-8 rounded-full bg-primary-kaeru text-white flex items-center justify-center shadow-lg shadow-primary-kaeru/30">
                  <span className="material-symbols-outlined text-sm">local_shipping</span>
                </div>
                <span className="text-[10px] font-bold text-slate-900 dark:text-white uppercase tracking-tighter">In Transit</span>
              </div>
              
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Timeline */}
      <div className="px-4 py-4 flex-1">
        <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest px-1 pb-4">Timeline</h3>
        <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {/* Current Step */}
          <div className="relative">
            <div className="absolute -left-8 top-1 size-6 rounded-full bg-primary-kaeru border-4 border-white dark:border-slate-900 z-10"></div>
            <div>
              <div className="flex justify-between items-start mb-1">
                <h5 className="text-slate-900 dark:text-white font-bold text-base">Arrived at Narita Hub</h5>
                <span className="text-slate-400 text-xs">Today, 10:30 AM</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Your shipment has been processed at the Tokyo consolidation center and is awaiting air freight assignment.
              </p>
            </div>
          </div>

          {/* Past Step */}
          <div className="relative">
            <div className="absolute -left-8 top-1 size-6 rounded-full bg-slate-300 dark:bg-slate-700 border-4 border-white dark:border-slate-900 z-10"></div>
            <div>
              <div className="flex justify-between items-start mb-1">
                <h5 className="text-slate-500 dark:text-slate-400 font-bold text-base">Departed Chiba Warehouse</h5>
                <span className="text-slate-400 text-xs">Oct 18, 14:20 PM</span>
              </div>
              <p className="text-slate-400 dark:text-slate-500 text-sm leading-relaxed">
                Package was scanned and left the origin warehouse in Chiba, Japan.
              </p>
            </div>
          </div>

          {/* Past Step */}
          <div className="relative">
            <div className="absolute -left-8 top-1 size-6 rounded-full bg-slate-300 dark:bg-slate-700 border-4 border-white dark:border-slate-900 z-10"></div>
            <div>
              <div className="flex justify-between items-start mb-1">
                <h5 className="text-slate-500 dark:text-slate-400 font-bold text-base">Shipment Created</h5>
                <span className="text-slate-400 text-xs">Oct 17, 09:00 AM</span>
              </div>
              <p className="text-slate-400 dark:text-slate-500 text-sm leading-relaxed">
                Tracking number PH778899 was generated by the sender.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-6 pb-4">
        <div 
          onClick={() => navigate('/kaeru/home')}
          className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-medium">Home</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-primary-kaeru">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>location_on</span>
          <span className="text-[10px] font-medium">Track</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer">
          <span className="material-symbols-outlined">history</span>
          <span className="text-[10px] font-medium">History</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </div>
      </div>
    </div>
  );
}
