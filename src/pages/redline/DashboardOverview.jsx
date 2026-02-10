import { useNavigate } from 'react-router-dom';

export default function DashboardOverview() {
  const navigate = useNavigate();

  const statusCards = [
    { icon: 'warehouse', count: 12, label: 'China Warehouse', color: 'text-primary' },
    { icon: 'anchor', count: 4, label: 'China Port', color: 'text-primary' },
    { icon: 'directions_boat', count: 8, label: 'In Transit', color: 'text-primary' },
    { icon: 'local_shipping', count: 15, label: 'Local Port', color: 'text-primary' },
    { icon: 'fact_check', count: 3, label: 'Customs', color: 'text-primary' },
    { icon: 'apartment', count: 22, label: 'At Destination', color: 'text-primary' },
    { icon: 'package_2', count: 6, label: 'Ready for Pickup', color: 'text-primary', highlighted: true },
    { icon: 'moped', count: 2, label: 'Out for Delivery', color: 'text-primary' },
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden pb-24">
      {/* TopAppBar */}
      <header className="sticky top-0 z-50 flex items-center bg-white dark:bg-zinc-900 px-4 py-3 justify-between shadow-sm border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="bg-primary size-9 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[24px]">rocket_launch</span>
          </div>
          <h2 className="text-zinc-900 dark:text-zinc-50 text-lg font-bold leading-tight tracking-tight">RedLine Freight</h2>
        </div>
        <div className="flex items-center gap-1">
          <button className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
            <span className="material-symbols-outlined text-zinc-700 dark:text-zinc-300">search</span>
          </button>
          <button className="relative flex size-10 cursor-pointer items-center justify-center rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
            <span className="material-symbols-outlined text-zinc-700 dark:text-zinc-300">notifications</span>
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary border-2 border-white dark:border-zinc-900"></span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col flex-1 px-4 pt-5 gap-6">
        {/* Search Bar Section */}
        <section>
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <span className="material-symbols-outlined text-zinc-400 text-[20px]">search</span>
            </div>
            <input 
              className="block w-full h-12 pl-11 pr-4 bg-white dark:bg-zinc-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 shadow-sm" 
              placeholder="Search tracking number or consignee" 
              type="text"
            />
          </div>
        </section>

        {/* Status Overview Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-zinc-900 dark:text-zinc-50 text-xl font-bold">Status Overview</h2>
            <button className="text-primary text-sm font-semibold">Refresh</button>
          </div>
          
          {/* 2 Column Grid of 8 Status Cards */}
          <div className="grid grid-cols-2 gap-3">
            {statusCards.map((card, index) => (
              <div 
                key={index}
                className={`flex flex-col gap-3 rounded-xl border ${
                  card.highlighted 
                    ? 'border-primary/50 dark:border-primary/50 bg-primary/5 dark:bg-primary/10' 
                    : 'border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                } p-4 shadow-sm cursor-pointer hover:scale-[1.02] transition-transform`}
              >
                <div className="flex items-center justify-between">
                  <span className={`material-symbols-outlined ${card.highlighted ? 'text-primary' : card.color} text-[24px]`}>
                    {card.icon}
                  </span>
                  <span className={`${card.highlighted ? 'text-primary' : 'text-zinc-900 dark:text-zinc-50'} text-lg font-bold leading-tight`}>
                    {card.count}
                  </span>
                </div>
                <p className={`${card.highlighted ? 'text-primary font-bold' : 'text-zinc-500 dark:text-zinc-400 font-medium'} text-xs uppercase tracking-wider`}>
                  {card.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Summary Metrics Section */}
        <section className="flex flex-col gap-4">
          <h2 className="text-zinc-900 dark:text-zinc-50 text-xl font-bold">Summary Metrics</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
              <p className="text-zinc-500 dark:text-zinc-400 text-xs font-medium mb-1">Total Delivered</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">1,284</h3>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
              <p className="text-zinc-500 dark:text-zinc-400 text-xs font-medium mb-1">Pending Items</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">72</h3>
            </div>
          </div>

          {/* Payment Breakdown Card */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-zinc-900 dark:text-zinc-50 font-bold">Payment Status</h4>
              <span className="text-xs text-zinc-400">This Month</span>
            </div>
            <div className="flex h-3 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-primary" style={{ width: '70%' }}></div>
              <div className="h-full bg-zinc-300 dark:bg-zinc-600" style={{ width: '30%' }}></div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-primary"></div>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Paid: $4,250</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-zinc-300 dark:bg-zinc-600"></div>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Unpaid: $1,120</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-t border-gray-100 dark:border-zinc-800 flex gap-3 z-50">
        <button 
          onClick={() => navigate('/redline/all-shipments')}
          className="flex-1 h-14 rounded-xl border border-primary text-primary font-bold text-base hover:bg-primary/5 active:scale-95 transition-all"
        >
          View All Shipments
        </button>
        <button 
          onClick={() => navigate('/redline/ready-for-pickup')}
          className="flex-1 h-14 rounded-xl bg-primary text-white font-bold text-base shadow-lg shadow-primary/20 hover:bg-red-700 active:scale-95 transition-all"
        >
          Ready for Pickup
        </button>
      </div>

      {/* Background Pattern Decoration */}
      <div className="fixed -top-24 -right-24 size-64 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed top-1/2 -left-32 size-80 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </div>
  );
}
