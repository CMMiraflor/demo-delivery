import { useNavigate } from 'react-router-dom';

export default function ReadyForPickup() {
  const navigate = useNavigate();

  const readyShipments = [
    { id: 'RL-88291', customer: 'ABC Logistics', date: 'Oct 25', location: 'Warehouse A' },
    { id: 'RL-88156', customer: 'DEF Trading Co.', date: 'Oct 25', location: 'Warehouse B' },
    { id: 'RL-87932', customer: 'GHI Industries', date: 'Oct 24', location: 'Warehouse A' },
    { id: 'RL-87801', customer: 'JKL Exports', date: 'Oct 24', location: 'Warehouse C' },
    { id: 'RL-87645', customer: 'MNO Imports', date: 'Oct 23', location: 'Warehouse B' },
    { id: 'RL-87521', customer: 'PQR Freight', date: 'Oct 23', location: 'Warehouse A' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-gray-800 px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/redline/dashboard')}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center">Ready for Pickup</h1>
          <div className="size-10"></div>
        </div>
      </header>

      <main className="flex-1 p-4">
        {/* Summary Card */}
        <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Total Ready</p>
              <h2 className="text-3xl font-bold text-primary">{readyShipments.length}</h2>
            </div>
            <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-4xl">package_2</span>
            </div>
          </div>
        </div>

        {/* Shipments List */}
        <h3 className="text-lg font-bold mb-4">Available Shipments</h3>
        <div className="space-y-3">
          {readyShipments.map((shipment, index) => (
            <div 
              key={index}
              onClick={() => navigate(`/redline/shipment-details/${shipment.id}`)}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 shadow-sm hover:scale-[1.01] transition-transform cursor-pointer"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-lg font-bold text-zinc-900 dark:text-white">{shipment.id}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{shipment.customer}</p>
                </div>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded uppercase">Ready</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {shipment.date}
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="material-symbols-outlined text-sm">warehouse</span>
                  {shipment.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
