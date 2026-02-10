import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#1b0e0e] dark:text-[#fcf8f8] min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-4 pt-6 pb-2 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
        <button className="size-10 flex items-center justify-start text-[#1b0e0e] dark:text-[#fcf8f8]">
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>close</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Login to KaeruBox</h1>
        <div className="size-10"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 max-w-[480px] mx-auto w-full">
        {/* Logo Section */}
        <div className="mb-12 flex flex-col items-center">
          <div className="relative size-32 bg-primary-kaeru rounded-full flex items-center justify-center ios-shadow mb-6">
            <svg className="w-20 h-20 text-white fill-current" viewBox="0 0 100 100">
              <path d="M50 20c-15 0-25 10-25 25 0 8 5 15 12 18-2 3-2 6-2 9 0 5 4 8 8 8h14c4 0 8-3 8-8 0-3 0-6-2-9 7-3 12-10 12-18 0-15-10-25-25-25zm-10 25c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5zm20 0c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"></path>
            </svg>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-center mb-2">Hajimemashou</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 max-w-[280px]">
            Your minimalist gateway for shipping to the Philippines.
          </p>
        </div>

        {/* Action Buttons Container */}
        <div className="w-full space-y-4">
          {/* Primary Action */}
          <button 
            onClick={() => navigate('/kaeru/onboarding')}
            className="w-full h-[56px] bg-primary-kaeru text-white rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-transform active:scale-[0.98]"
          >
            <span className="material-symbols-outlined">mail</span>
            Continue with Email
          </button>

          {/* Social Action */}
          <button className="w-full h-[56px] bg-white dark:bg-white/10 border border-gray-200 dark:border-white/20 text-[#1b0e0e] dark:text-[#fcf8f8] rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-transform active:scale-[0.98]">
            <svg height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Continue with Google
          </button>

          {/* Guest Action */}
          <button 
            onClick={() => navigate('/kaeru/home')}
            className="w-full h-[56px] bg-transparent text-[#1b0e0e] dark:text-[#fcf8f8] rounded-xl font-bold text-base flex items-center justify-center transition-opacity hover:opacity-80 active:opacity-60"
          >
            Continue as Guest
          </button>
        </div>

        {/* Illustration/Pattern Element */}
        <div className="mt-12 w-full max-w-[320px] aspect-video rounded-2xl bg-gradient-to-br from-primary-kaeru/10 to-primary-kaeru/5 dark:from-primary-kaeru/20 dark:to-transparent flex items-center justify-center overflow-hidden">
          <div className="w-full h-full opacity-40 mix-blend-overlay bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-kaeru via-transparent to-transparent"></div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="mt-auto py-8 text-center px-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          New here? 
          <a className="text-primary-kaeru font-bold ml-1 hover:underline" href="#">Sign Up</a>
        </p>
        <div className="h-6"></div>
      </footer>
    </div>
  );
}
