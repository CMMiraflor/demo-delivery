import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Pack. Ship. Smile.",
      description: "Reliable luggage and box shipping from Japan to your loved ones in the Philippines.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd0Bz2pBIWrFklhy8FnIsGlYgDKY72m_Nul1FF4tEWwDXaymp7ylKfFrsyrSPjeB0FbvcOjz21Lpp-37hfhnmnkQJLihDV7i9oKcde6BdnhG0QUcsRQge4pPV61riR-v2cyWYZ0YyOrmccn7_owDQ_qV3kDqZCCFWJJf_VFgkfr2b0wViq6yY7SsAayL94QcgVflTfVrLJGp2TYOn1TzXXOxRSWSKVJLSRg_kNHmIoaXoe3Z47OcjDmmqMOjqau3oCTH1Ij3uHLuc"
    },
    {
      title: "Track Every Step",
      description: "Real-time updates on your shipment from pickup to delivery at your doorstep.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd0Bz2pBIWrFklhy8FnIsGlYgDKY72m_Nul1FF4tEWwDXaymp7ylKfFrsyrSPjeB0FbvcOjz21Lpp-37hfhnmnkQJLihDV7i9oKcde6BdnhG0QUcsRQge4pPV61riR-v2cyWYZ0YyOrmccn7_owDQ_qV3kDqZCCFWJJf_VFgkfr2b0wViq6yY7SsAayL94QcgVflTfVrLJGp2TYOn1TzXXOxRSWSKVJLSRg_kNHmIoaXoe3Z47OcjDmmqMOjqau3oCTH1Ij3uHLuc"
    },
    {
      title: "Affordable Rates",
      description: "Best prices for balikbayan boxes and luggage shipping with no hidden fees.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd0Bz2pBIWrFklhy8FnIsGlYgDKY72m_Nul1FF4tEWwDXaymp7ylKfFrsyrSPjeB0FbvcOjz21Lpp-37hfhnmnkQJLihDV7i9oKcde6BdnhG0QUcsRQge4pPV61riR-v2cyWYZ0YyOrmccn7_owDQ_qV3kDqZCCFWJJf_VFgkfr2b0wViq6yY7SsAayL94QcgVflTfVrLJGp2TYOn1TzXXOxRSWSKVJLSRg_kNHmIoaXoe3Z47OcjDmmqMOjqau3oCTH1Ij3uHLuc"
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/kaeru/home');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-[#1b0e0e] dark:text-white antialiased">
      {/* Header */}
      <div className="flex items-center justify-between p-6 pt-8">
        <div className="flex items-center gap-2">
          <div className="bg-primary-kaeru h-8 w-8 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xl">package_2</span>
          </div>
          <span className="font-bold text-lg tracking-tight">KaeruBox</span>
        </div>
        <button 
          onClick={() => navigate('/kaeru/home')}
          className="text-primary-kaeru text-base font-bold leading-normal tracking-[0.015em] hover:opacity-80 transition-opacity"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex w-full grow flex-col items-center justify-center px-6">
        <div className="relative w-full max-w-[320px] aspect-square rounded-full bg-primary-kaeru/5 dark:bg-primary-kaeru/10 flex items-center justify-center overflow-hidden">
          <div 
            className="w-full h-full bg-center bg-no-repeat bg-contain" 
            style={{ backgroundImage: `url("${slides[currentSlide].image}")` }}
          ></div>
        </div>

        <div className="mt-10 text-center">
          <h1 className="tracking-tight text-[32px] font-extrabold leading-tight">
            {slides[currentSlide].title}
          </h1>
          <p className="mt-4 text-[#4d2a2a] dark:text-gray-300 text-base font-normal leading-relaxed px-4">
            {slides[currentSlide].description}
          </p>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="p-6 pb-12 flex flex-col items-center gap-8">
        {/* Pagination Indicators */}
        <div className="flex flex-row items-center justify-center gap-2">
          {slides.map((_, index) => (
            <div 
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'w-6 bg-primary-kaeru' 
                  : 'w-2 bg-[#e7d0d1] dark:bg-gray-700'
              }`}
            ></div>
          ))}
        </div>

        {/* Primary Action */}
        <button 
          onClick={handleNext}
          className="w-full max-w-md bg-primary-kaeru hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-kaeru/20 transition-all flex items-center justify-center gap-2"
        >
          {currentSlide < slides.length - 1 ? 'Next' : 'Get Started'}
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
