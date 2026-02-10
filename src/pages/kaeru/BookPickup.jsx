import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function BookPickup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-[480px] mx-auto bg-background-light dark:bg-background-dark overflow-x-hidden">
      {/* Header */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between border-b border-gray-100 dark:border-gray-800">
        <div 
          onClick={() => navigate('/kaeru/home')}
          className="text-[#1b0e0e] dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h2 className="text-[#1b0e0e] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Book Pickup</h2>
      </div>

      {/* Progress Stepper */}
      <div className="flex w-full flex-row items-center justify-center gap-3 py-6">
        <div className="flex flex-col items-center gap-1">
          <div className={`h-2 w-12 rounded-full ${step >= 0 ? 'bg-primary-kaeru' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
          <span className={`text-[10px] font-bold uppercase ${step >= 0 ? 'text-primary-kaeru' : 'text-gray-400 dark:text-gray-500'}`}>Pickup</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className={`h-2 w-12 rounded-full ${step >= 1 ? 'bg-primary-kaeru' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
          <span className={`text-[10px] font-medium uppercase ${step >= 1 ? 'text-primary-kaeru' : 'text-gray-400 dark:text-gray-500'}`}>Receiver</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className={`h-2 w-12 rounded-full ${step >= 2 ? 'bg-primary-kaeru' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
          <span className={`text-[10px] font-medium uppercase ${step >= 2 ? 'text-primary-kaeru' : 'text-gray-400 dark:text-gray-500'}`}>Review</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-32">
        <h3 className="text-[#1b0e0e] dark:text-white tracking-tight text-2xl font-bold leading-tight pt-2">Pickup Details</h3>
        <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-6 pt-1">
          Provide the Japanese address where we should collect your luggage or boxes.
        </p>

        {/* Form Section */}
        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1b0e0e] dark:text-white text-sm font-semibold">Hotel Name / Building Name</label>
            <input 
              className="flex w-full rounded-lg text-[#1b0e0e] dark:text-white border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2d1a1a] h-14 placeholder:text-gray-400 px-4 text-base focus:ring-1 focus:ring-primary-kaeru focus:border-primary-kaeru outline-none transition-all" 
              placeholder="e.g. Park Hyatt Tokyo" 
              type="text"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1b0e0e] dark:text-white text-sm font-semibold">Room Number / Floor</label>
            <input 
              className="flex w-full rounded-lg text-[#1b0e0e] dark:text-white border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2d1a1a] h-14 placeholder:text-gray-400 px-4 text-base focus:ring-1 focus:ring-primary-kaeru focus:border-primary-kaeru outline-none transition-all" 
              placeholder="e.g. Room 402" 
              type="text"
            />
          </div>

          <div className="h-px bg-gray-100 dark:bg-gray-800 my-4"></div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1b0e0e] dark:text-white text-sm font-semibold">Street Address</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-kaeru">location_on</span>
              <input 
                className="flex w-full rounded-lg text-[#1b0e0e] dark:text-white border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2d1a1a] h-14 placeholder:text-gray-400 pl-12 pr-20 text-base focus:ring-1 focus:ring-primary-kaeru focus:border-primary-kaeru outline-none transition-all" 
                placeholder="Search address in Japan..." 
                type="text"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-kaeru font-semibold text-sm">Detect</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1b0e0e] dark:text-white text-sm font-semibold">Pickup Date</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">calendar_today</span>
                <input 
                  className="flex w-full rounded-lg text-[#1b0e0e] dark:text-white border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2d1a1a] h-14 px-4 text-base cursor-pointer" 
                  readOnly 
                  type="text" 
                  defaultValue="Oct 24, 2023"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[#1b0e0e] dark:text-white text-sm font-semibold">Time Window</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">schedule</span>
                <select className="appearance-none flex w-full rounded-lg text-[#1b0e0e] dark:text-white border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2d1a1a] h-14 px-4 text-base cursor-pointer focus:ring-primary-kaeru outline-none">
                  <option>09:00 - 12:00</option>
                  <option>12:00 - 15:00</option>
                  <option>15:00 - 18:00</option>
                  <option>18:00 - 21:00</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Map Hint */}
        <div className="mt-8 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 relative h-32 w-full bg-gray-200">
          <img 
            alt="Map of Tokyo neighborhood" 
            className="w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwZFst0NilLRuiVbLQFtk_-UoRr_GsgZpPD1I8cFtCpkLsl2g7E4naQOmtUX-1zsX1PXwGgGJBDXEy2QsWCOfQVofawNSUbiJDErHD1afK5O2gJDj0y3W_6Jgk-TySukJhQTEOAeTYRLVRSQ4qNnd2APYrjXOAjZ3DAoNI7-46XAZ36jjzWyK8PhsQn1cNM3JI1t-AJxW_t2wlGTSnehxtiEeHyfRQh9ja7NaKQ7UQasrgk1xizOAWuYe1ys9Mfmz4ieT32AgcPo4"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 dark:bg-black/90 px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-kaeru text-sm">info</span>
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">Door-to-door service area</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-4 bg-background-light dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 pb-8">
        <button 
          onClick={() => navigate('/kaeru/booking-confirmation')}
          className="w-full bg-primary-kaeru hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-kaeru/20 transition-colors flex items-center justify-center gap-2"
        >
          Continue to Receiver Info
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
