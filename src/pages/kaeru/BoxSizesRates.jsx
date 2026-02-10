import { useNavigate } from 'react-router-dom';

export default function BoxSizesRates() {
  const navigate = useNavigate();

  const boxes = [
    {
      size: 'Small',
      name: 'Sho-box',
      dimensions: '54x34x42 cm',
      weight: 'Max 20kg',
      price: '¥6,000',
      phpPrice: '≈ ₱2,400 PHP',
      badge: 'SMALL',
      badgeColor: 'bg-primary-kaeru/10 text-primary-kaeru'
    },
    {
      size: 'Medium',
      name: 'Chu-box',
      dimensions: '55x55x55 cm',
      weight: 'Max 40kg',
      price: '¥9,000',
      phpPrice: '≈ ₱3,600 PHP',
      badge: 'MOST POPULAR',
      badgeColor: 'bg-primary-kaeru text-white'
    },
    {
      size: 'Large',
      name: 'Dai-box',
      dimensions: '73x55x63 cm',
      weight: 'Max 60kg',
      price: '¥12,000',
      phpPrice: '≈ ₱4,800 PHP',
      badge: 'LARGE',
      badgeColor: 'bg-primary-kaeru/10 text-primary-kaeru'
    }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto">
          <button 
            onClick={() => navigate('/kaeru/home')}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Box Sizes & Rates</h1>
          <div className="size-10"></div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-4 pb-32">
        {/* Hero Section */}
        <div className="py-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
            Choose the right fit for your Padala
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Reliable shipping from Japan to the Philippines. Prices include standard customs duties.
          </p>
        </div>

        {/* Box Grid */}
        <div className="grid grid-cols-1 gap-4">
          {boxes.map((box, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 p-4 rounded-xl ios-shadow border border-gray-100 dark:border-gray-800 flex items-center gap-4 group transition-all hover:ring-2 hover:ring-primary-kaeru/20 cursor-pointer"
            >
              <div className="w-24 h-24 bg-primary-kaeru/5 dark:bg-primary-kaeru/10 rounded-lg flex items-center justify-center shrink-0">
                <div className="w-16 h-16 bg-primary-kaeru/10 rounded flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-kaeru text-4xl">inventory_2</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <span className={`${box.badgeColor} text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full`}>
                    {box.badge}
                  </span>
                  <p className="text-xl font-extrabold text-primary-kaeru">{box.price}</p>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{box.name}</h3>
                <div className="flex flex-col text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">straighten</span> {box.dimensions}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">weight</span> {box.weight}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-2">{box.phpPrice}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-8 p-4 bg-primary-kaeru/5 dark:bg-primary-kaeru/10 rounded-xl border border-primary-kaeru/10">
          <h4 className="text-sm font-bold text-primary-kaeru flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-sm">info</span>
            Service Guarantee
          </h4>
          <ul className="text-xs space-y-2 text-slate-600 dark:text-slate-400">
            <li>• Door-to-door delivery anywhere in PH.</li>
            <li>• Free bubble wrap and tape for every box.</li>
            <li>• Real-time tracking through our app.</li>
          </ul>
        </div>
      </main>

      {/* Bottom Navigation & Action */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 pb-safe">
        <div className="max-w-md mx-auto">
          <div className="p-4">
            <button 
              onClick={() => navigate('/kaeru/book-pickup')}
              className="w-full bg-primary-kaeru text-white text-base font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary-kaeru/30 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined">add_box</span>
              Book Pickup
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
