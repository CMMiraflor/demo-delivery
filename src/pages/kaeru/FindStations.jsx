import { useNavigate } from 'react-router-dom';

export default function FindStations() {
  const navigate = useNavigate();

  const stations = [
    { name: 'Tokyo Station Depot', address: '1-9-1 Marunouchi, Chiyoda-ku', distance: '2.5 km', open: true, lat: 35.6812, lng: 139.7671 },
    { name: 'Shinjuku Hub', address: '3-38-1 Shinjuku, Shinjuku-ku', distance: '5.1 km', open: true, lat: 35.6938, lng: 139.7034 },
    { name: 'Shibuya Collection Point', address: '2-21-1 Shibuya, Shibuya-ku', distance: '6.8 km', open: false, lat: 35.6595, lng: 139.7004 },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            onClick={() => navigate('/kaeru/home')}
            className="text-[#1b0e0e] dark:text-white flex size-12 shrink-0 items-center justify-start"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
          </button>
          <h1 className="text-[#1b0e0e] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Find Shipping Stations
          </h1>
        </div>
      </header>

      <main className="flex-1 w-full px-4 py-6">
        {/* Search Bar */}
        <div className="relative mb-6">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text"
            placeholder="Search by area or station name..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary-kaeru/20 focus:border-primary-kaeru outline-none"
          />
        </div>

        {/* OpenStreetMap */}
        <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-xl mb-6 relative overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
          <iframe
            title="Station Map"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src="https://www.openstreetmap.org/export/embed.html?bbox=139.6234%2C35.6095%2C139.8434%2C35.7529&layer=mapnik&marker=35.6812%2C139.7671"
            style={{ border: 0 }}
          ></iframe>
          <div className="absolute bottom-2 right-2 bg-white dark:bg-slate-800 px-2 py-1 rounded shadow-sm text-xs">
            <a 
              href="https://www.openstreetmap.org/?mlat=35.6812&mlon=139.7671#map=12/35.6812/139.7671" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-kaeru font-semibold hover:underline"
            >
              View Larger Map
            </a>
          </div>
        </div>

        {/* Stations List */}
        <h3 className="text-lg font-bold mb-4 text-[#1b0e0e] dark:text-white">Nearby Stations</h3>
        <div className="space-y-3 pb-6">
          {stations.map((station, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:ring-2 hover:ring-primary-kaeru/20 transition-all cursor-pointer shadow-sm"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-lg bg-primary-kaeru/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-kaeru text-xl">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1b0e0e] dark:text-white">{station.name}</h4>
                    {station.open ? (
                      <span className="text-xs font-bold text-green-600 dark:text-green-400 flex items-center gap-1">
                        <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                        OPEN NOW
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                        <span className="size-2 rounded-full bg-gray-400"></span>
                        CLOSED
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 ml-12">{station.address}</p>
              <div className="flex items-center justify-between ml-12">
                <span className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">near_me</span>
                  {station.distance} away
                </span>
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-kaeru text-sm font-bold hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">directions</span>
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
