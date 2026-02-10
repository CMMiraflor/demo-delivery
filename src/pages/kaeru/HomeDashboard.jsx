import { useNavigate } from 'react-router-dom';

export default function HomeDashboard() {
  const navigate = useNavigate();

  const quickActions = [
    { icon: 'location_on', label: 'Find Station', path: '/kaeru/find-stations' },
    { icon: 'currency_exchange', label: 'Get Rates', path: '/kaeru/box-sizes-rates' },
    { icon: 'package_2', label: 'Book Pickup', path: '/kaeru/book-pickup' },
    { icon: 'local_shipping', label: 'Track', path: '/kaeru/track-shipment' }
  ];

  const recentShipments = [
    { id: 'KBX-9283-JP', status: 'In Transit', destination: 'Manila, Philippines', date: 'Feb 22', statusColor: 'blue' },
    { id: 'KBX-4102-JP', status: 'Delivered', destination: 'Cebu City, Philippines', date: 'Jan 28', statusColor: 'emerald' }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary-kaeru/10 border-2 border-primary-kaeru overflow-hidden">
              <img 
                alt="User Profile Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcBMaTqPsUD1XCw2LCTGP7c5t-3jlfjNCALOYRyb1oG9HoR7BorUb2Z1Kjw4GpFfPZUKm2rbRdVQ8cQthGysttdwzCbaO-txWD9IUDIsSs6TMsB7oyD-zJNAC_DJrrvBCj-BKEYPr1TUAef5shzfkOmlNgDXRsu9cuPT3bUIo7JDjAMJ52oKthVi6pGk__14izN21_5Er4Z7cP7NKfjVFmDP1wjcKgyi4OAh8lGMKvIVE-QOkf7jDn4LEpU5S3A2pAYO_SxLGrBiQ"
              />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Ohayou Gozaimasu!</p>
              <h2 className="text-lg font-bold leading-tight">Juan Dela Cruz</h2>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="size-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
          </div>
          <input 
            className="block w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border-none rounded-xl text-sm shadow-sm focus:ring-2 focus:ring-primary-kaeru/20 placeholder:text-slate-400" 
            placeholder="Search stations, rates, FAQs..." 
            type="text"
          />
        </div>
      </header>

      <main className="px-4 mt-6 space-y-6">
        {/* Quick Actions Grid */}
        <section>
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action, index) => (
              <div 
                key={index}
                onClick={() => navigate(action.path)}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div className="w-full aspect-square bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm border border-slate-50 dark:border-slate-700 hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-primary-kaeru text-3xl">{action.icon}</span>
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight">{action.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Promo Banner */}
        <section>
          <div className="relative overflow-hidden rounded-2xl bg-primary-kaeru text-white p-5 shadow-lg shadow-primary-kaeru/20">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none translate-x-8 -translate-y-8">
              <span className="material-symbols-outlined text-9xl">filter_vintage</span>
            </div>
            <div className="relative z-10 flex flex-col gap-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Urgent</span>
                <span className="text-xs font-medium opacity-90">Next Shipping Cut-off</span>
              </div>
              <h3 className="text-2xl font-extrabold">February 15</h3>
              <p className="text-sm opacity-90 mb-4 max-w-[240px]">Book your pickup now to secure your slot for this month's shipment!</p>
              <button 
                onClick={() => navigate('/kaeru/book-pickup')}
                className="w-fit px-6 py-2.5 bg-white text-primary-kaeru font-bold rounded-lg text-sm transition-transform active:scale-95 shadow-md"
              >
                Book Now
              </button>
            </div>
            <div className="absolute bottom-0 right-4 w-28 h-28">
              <img 
                alt="Shipping Box" 
                className="w-full h-full object-contain" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJfOOq_j1XjAoFEZHxnqP8KODu25-gq1sl63b9IK7a0MXdBdu0_EEoxANXHqxtjaAasr_zLfLUt74KFaGx0c37mB5VOnM08U6JjlLqCILvJJc3nTddDoN3cZkJkZQIXvg-7-kDEw4kZ719RTrArhuNdjWup3oNBwxl47hYzSmqzGKMt8ypCrQy9DrcrXkGMCokFvImAuepxCL3_qflaud8d7CN3_82i19R1DPLxN_teafXXDsn4dOUaKjoEpNXcq7WkmEJCp5P7J4"
              />
            </div>
          </div>
        </section>

        {/* Recent Shipments */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold tracking-tight">My Recent Shipments</h3>
            <button className="text-primary-kaeru text-sm font-bold">View All</button>
          </div>
          <div className="space-y-3">
            {recentShipments.map((shipment, index) => (
              <div 
                key={index}
                onClick={() => navigate('/kaeru/track-shipment')}
                className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <div className={`size-12 rounded-xl ${shipment.status === 'Delivered' ? 'bg-slate-100 dark:bg-slate-700' : 'bg-primary-kaeru/5'} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined ${shipment.status === 'Delivered' ? 'text-slate-400 dark:text-slate-500' : 'text-primary-kaeru'}`}>
                    {shipment.status === 'Delivered' ? 'package' : 'inventory_2'}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm">{shipment.id}</h4>
                    <span className={`bg-${shipment.statusColor}-50 dark:bg-${shipment.statusColor}-900/30 text-${shipment.statusColor}-600 dark:text-${shipment.statusColor}-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide border border-${shipment.statusColor}-100 dark:border-${shipment.statusColor}-800`}>
                      {shipment.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{shipment.destination} • Est. {shipment.date}</p>
                </div>
                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
              </div>
            ))}
          </div>
        </section>

        {/* Rates Preview Section */}
        <section className="pb-4">
          <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">info</span>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Current Rate: <span className="text-primary-kaeru font-bold">¥5,500</span> / Balikbayan Regular
              </p>
            </div>
            <span className="material-symbols-outlined text-slate-400">trending_up</span>
          </div>
        </section>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-3 flex items-center justify-between z-30">
        <button className="flex flex-col items-center gap-1 active-nav">
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: '"FILL" 1' }}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined text-[28px]">history</span>
          <span className="text-[10px] font-medium">History</span>
        </button>
        <div className="relative -top-8">
          <button 
            onClick={() => navigate('/kaeru/book-pickup')}
            className="size-14 bg-primary-kaeru text-white rounded-full flex items-center justify-center shadow-lg shadow-primary-kaeru/40 ring-4 ring-background-light dark:ring-background-dark"
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined text-[28px]">analytics</span>
          <span className="text-[10px] font-medium">Rates</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined text-[28px]">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>

      <div className="h-8"></div>
    </div>
  );
}
