import { useNavigate } from 'react-router-dom';

export default function UserProfile() {
  const navigate = useNavigate();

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
          <h1 className="text-lg font-bold flex-1 text-center">Profile</h1>
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-2xl">settings</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4">
        {/* Profile Header */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 text-center mb-6">
          <div className="size-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-primary text-5xl">person</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">John Smith</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">john.smith@redlinefreight.com</p>
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">Premium Member</span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">47</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Total Shipments</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-primary mb-1">12</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">In Transit</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">35</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Delivered</p>
          </div>
        </div>

        {/* Menu Options */}
        <div className="space-y-2">
          <button className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">account_circle</span>
              <span className="font-semibold text-zinc-900 dark:text-white">Account Information</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>

          <button className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">payment</span>
              <span className="font-semibold text-zinc-900 dark:text-white">Payment Methods</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>

          <button className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">notifications</span>
              <span className="font-semibold text-zinc-900 dark:text-white">Notifications</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>

          <button className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">help</span>
              <span className="font-semibold text-zinc-900 dark:text-white">Help & Support</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>

          <button className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-red-600">logout</span>
              <span className="font-semibold text-red-600">Logout</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>
        </div>
      </main>
    </div>
  );
}
