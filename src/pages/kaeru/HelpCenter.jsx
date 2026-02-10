import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function HelpCenter() {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping from Japan to the Philippines typically takes 3-4 weeks by sea freight. Express air freight options are available for faster delivery (7-10 days).'
    },
    {
      question: 'What items are prohibited?',
      answer: 'Prohibited items include perishables, flammable materials, weapons, and illegal substances. Please check our complete list in the Terms & Conditions.'
    },
    {
      question: 'How do I track my shipment?',
      answer: 'Use your tracking number in the Track Shipment section. You will receive real-time updates via email and push notifications.'
    },
    {
      question: 'What are the box size limits?',
      answer: 'We offer three sizes: Sho-box (20kg), Chu-box (40kg), and Dai-box (60kg). Custom sizes available upon request.'
    },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button 
            onClick={() => navigate('/kaeru/home')}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center">Help Center & FAQ</h1>
          <div className="size-10"></div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="relative mb-8">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text"
            placeholder="Search for help..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary-kaeru/20 focus:border-primary-kaeru outline-none"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <button 
            onClick={() => navigate('/kaeru/support-chat')}
            className="bg-primary-kaeru text-white p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-red-600 transition-colors"
          >
            <span className="material-symbols-outlined text-3xl">chat</span>
            <span className="text-sm font-bold">Live Chat</span>
          </button>
          <button className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-3xl text-primary-kaeru">mail</span>
            <span className="text-sm font-bold">Email Us</span>
          </button>
        </div>

        {/* FAQ Section */}
        <h2 className="text-xl font-bold mb-4 text-[#1b0e0e] dark:text-white">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              >
                <span className="font-semibold text-[#1b0e0e] dark:text-white pr-4">{faq.question}</span>
                <span className="material-symbols-outlined text-primary-kaeru">
                  {expandedFaq === index ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {expandedFaq === index && (
                <div className="px-4 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-8 p-4 bg-primary-kaeru/5 dark:bg-primary-kaeru/10 rounded-xl border border-primary-kaeru/20">
          <h4 className="text-sm font-bold text-primary-kaeru mb-3">Still need help?</h4>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary-kaeru">phone</span>
              +81 3-1234-5678
            </p>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary-kaeru">mail</span>
              support@kaerubox.jp
            </p>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary-kaeru">schedule</span>
              Mon-Fri: 9:00 AM - 6:00 PM JST
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
