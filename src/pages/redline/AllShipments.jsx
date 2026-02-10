import { useNavigate } from 'react-router-dom';

export default function AllShipments() {
  const navigate = useNavigate();

  const shipments = [
    {
      id: '#RLF-99201',
      date: 'Oct 24, 2023',
      customer: 'Global Trade Inc.',
      status: 'At China Warehouse',
      statusColor: 'text-primary',
      payment: 'Pending',
      paymentColor: 'text-amber-600 dark:text-amber-500',
      paymentIcon: 'pending',
      progress: 25,
      progressColor: 'bg-primary',
      priority: 'URGENT',
      priorityBg: 'bg-primary/10 text-primary'
    },
    {
      id: '#RLF-98554',
      date: 'Oct 22, 2023',
      customer: 'Sarah Jenkins',
      status: 'In Transit',
      statusColor: 'text-blue-600 dark:text-blue-400',
      payment: 'Received',
      paymentColor: 'text-emerald-600 dark:text-emerald-500',
      paymentIcon: 'check_circle',
      progress: 75,
      progressColor: 'bg-blue-600',
      priority: 'STANDARD',
      priorityBg: 'bg-gray-100 dark:bg-gray-800 text-gray-500'
    },
    {
      id: '#RLF-98210',
      date: 'Oct 18, 2023',
      customer: 'Heavy Machineries Ltd',
      status: 'Delivered',
      statusColor: 'text-emerald-600 dark:text-emerald-500',
      payment: 'Received',
      paymentColor: 'text-emerald-600 dark:text-emerald-500',
      paymentIcon: 'check_circle',
      progress: 100,
      progressColor: 'bg-emerald-600',
      priority: 'SEA FREIGHT',
      priorityBg: 'bg-gray-100 dark:bg-gray-800 text-gray-500'
    }
  ];

  const filters = ['All', 'China Warehouse', 'In Transit', 'Port', 'Ready'];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-[#2d1616] border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div 
            onClick={() => navigate('/redline/dashboard')}
            className="text-[#181111] dark:text-white flex size-12 shrink-0 items-center cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>menu</span>
          </div>
          <h1 className="text-[#181111] dark:text-white text-xl font-bold leading-tight tracking-tight flex-1 text-center">All Shipments</h1>
          <div className="flex w-12 items-center justify-end">
            <button className="relative flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>notifications</span>
              <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary"></span>
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Filters */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar scroll-smooth">
          {filters.map((filter, index) => (
            <button 
              key={index}
              className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 transition-all ${
                index === 0 
                  ? 'bg-primary' 
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              }`}
            >
              <p className={`text-sm ${index === 0 ? 'text-white font-semibold' : 'text-[#181111] dark:text-gray-300 font-medium'}`}>
                {filter}
              </p>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2">
            <label className="flex flex-col flex-1 h-11">
              <div className="flex w-full flex-1 items-stretch rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <div className="text-gray-500 flex items-center justify-center pl-3">
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>search</span>
                </div>
                <input 
                  className="w-full border-none bg-transparent focus:ring-0 text-[#181111] dark:text-white placeholder:text-gray-500 text-sm" 
                  placeholder="Search Shipment ID or Client"
                />
              </div>
            </label>
            <button className="flex size-11 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>tune</span>
            </button>
          </div>
        </div>
      </header>

      {/* Shipment List */}
      <main className="flex-1 p-4 space-y-4">
        {shipments.map((shipment, index) => (
          <div 
            key={index}
            onClick={() => navigate(`/redline/shipment-details/${shipment.id.replace('#', '')}`)}
            className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm cursor-pointer hover:scale-[1.01] transition-transform"
          >
            <div className="p-4 flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 ${shipment.priorityBg} rounded uppercase`}>
                      {shipment.priority}
                    </span>
                    <p className="text-gray-500 text-xs font-medium">{shipment.date}</p>
                  </div>
                  <p className="text-[#181111] dark:text-white text-lg font-bold mt-1">{shipment.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 uppercase font-bold">Status</p>
                  <p className={`${shipment.statusColor} text-sm font-semibold`}>{shipment.status}</p>
                </div>
              </div>

              <div className="h-[1px] bg-gray-100 dark:bg-gray-800 w-full"></div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <p className="text-gray-400 text-xs font-medium">Customer</p>
                  <p className="text-[#181111] dark:text-white text-sm font-semibold">{shipment.customer}</p>
                </div>
                <div className="flex flex-col text-right">
                  <p className="text-gray-400 text-xs font-medium">Payment</p>
                  <p className={`${shipment.paymentColor} text-sm font-semibold flex items-center gap-1 justify-end`}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                      {shipment.paymentIcon}
                    </span>
                    {shipment.payment}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-1">
                <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className={`${shipment.progressColor} h-full rounded-full`} 
                    style={{ width: `${shipment.progress}%` }}
                  ></div>
                </div>
                <p className="text-[10px] font-bold text-gray-400">{shipment.progress}% Complete</p>
              </div>

              <button className={`w-full mt-2 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 ${
                shipment.progress === 100 
                  ? 'bg-gray-100 dark:bg-gray-800 text-[#181111] dark:text-white' 
                  : 'bg-primary text-white'
              }`}>
                {shipment.progress === 100 ? 'View History' : 'Track Details'}
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                  {shipment.progress === 100 ? 'history' : 'arrow_forward'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate('/redline/delivery-request')}
        className="fixed bottom-6 right-6 size-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform z-50"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>add</span>
      </button>

      {/* Navigation Bar */}
      <nav className="sticky bottom-0 bg-white dark:bg-[#2d1616] border-t border-gray-200 dark:border-gray-800 px-6 py-2 flex justify-between items-center">
        <div 
          onClick={() => navigate('/redline/dashboard')}
          className="flex flex-col items-center gap-0.5 text-gray-400 cursor-pointer"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-medium">Dashboard</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>package_2</span>
          <span className="text-[10px] font-bold">Shipments</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 text-gray-400 cursor-pointer">
          <span className="material-symbols-outlined">local_shipping</span>
          <span className="text-[10px] font-medium">Trucking</span>
        </div>
        <div 
          onClick={() => navigate('/redline/profile')}
          className="flex flex-col items-center gap-0.5 text-gray-400 cursor-pointer"
        >
          <span className="material-symbols-outlined">account_circle</span>
          <span className="text-[10px] font-medium">Profile</span>
        </div>
      </nav>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
