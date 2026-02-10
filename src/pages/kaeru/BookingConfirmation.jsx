import { useNavigate } from 'react-router-dom';

export default function BookingConfirmation() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Success Icon */}
        <div className="size-24 bg-primary-kaeru/10 rounded-full flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-primary-kaeru text-6xl" style={{ fontVariationSettings: '"FILL" 1' }}>
            check_circle
          </span>
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-center mb-3 text-[#1b0e0e] dark:text-white">
          Booking Confirmed!
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-8 max-w-sm">
          Your pickup has been scheduled. We'll send you a confirmation email with all the details.
        </p>

        {/* Booking Details Card */}
        <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-8">
          <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Booking Details</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Tracking Number</p>
              <p className="text-lg font-bold text-primary-kaeru">KBX-9283-JP</p>
            </div>
            
            <div className="h-px bg-gray-100 dark:bg-gray-700"></div>
            
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Pickup Date</p>
              <p className="text-base font-semibold text-[#1b0e0e] dark:text-white">October 24, 2023</p>
            </div>
            
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Time Window</p>
              <p className="text-base font-semibold text-[#1b0e0e] dark:text-white">09:00 - 12:00</p>
            </div>
            
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Box Size</p>
              <p className="text-base font-semibold text-[#1b0e0e] dark:text-white">Chu-box (Medium)</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-3">
          <button 
            onClick={() => navigate('/kaeru/track-shipment')}
            className="w-full bg-primary-kaeru text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-primary-kaeru/20 hover:bg-red-600 transition-colors"
          >
            Track Shipment
          </button>
          <button 
            onClick={() => navigate('/kaeru/home')}
            className="w-full bg-transparent border-2 border-gray-200 dark:border-gray-700 text-[#1b0e0e] dark:text-white py-4 rounded-xl font-bold text-base hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
