import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { openWhatsApp, generalInquiryMessage } from '@/utils/whatsapp';

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 3500);
    const hideTimer = setTimeout(() => setShowTooltip(false), 11000);
    return () => {
      clearTimeout(tooltipTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {showTooltip && (
        <div className="animate-slide-in-right flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-xl ring-1 ring-black/5">
          <span className="text-sm font-medium text-charcoal-800">Chat with Awan Interior</span>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            aria-label="Dismiss tooltip"
            className="text-charcoal-400 transition-colors hover:text-charcoal-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => openWhatsApp(generalInquiryMessage())}
        aria-label="Chat with Awan Interior on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
        <MessageCircle className="relative h-7 w-7" />
      </button>
    </div>
  );
}
