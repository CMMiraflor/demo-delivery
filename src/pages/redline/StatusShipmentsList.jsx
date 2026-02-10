import { useNavigate } from 'react-router-dom';

export default function StatusShipmentsList() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-gray-800 px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center">Status Shipments</h1>
          <div className="size-10"></div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <p className="text-center text-gray-500 dark:text-gray-400 mt-20">Status shipments list view</p>
      </main>
    </div>
  );
}
