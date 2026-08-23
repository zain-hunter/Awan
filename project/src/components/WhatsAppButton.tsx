import { MessageCircle } from 'lucide-react';
import { openWhatsApp } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';

interface WhatsAppButtonProps {
  message?: string;
  productName?: string;
  variant?: 'default' | 'compact' | 'outline';
  label?: string;
  className?: string;
}

export default function WhatsAppButton({
  message,
  productName,
  variant = 'default',
  label = 'Order on WhatsApp',
  className,
}: WhatsAppButtonProps) {
  const text = message ?? (productName ? `Assalam-o-Alaikum Awan Interior, I am interested in the "${productName}". Please share its price, available colors and customization options.` : '');

  const handleClick = () => openWhatsApp(text);

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={`WhatsApp about ${productName ?? 'this product'}`}
        className={cn(
          'inline-flex items-center justify-center rounded-full bg-[#25D366] p-2.5 text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
          className,
        )}
      >
        <MessageCircle className="h-4 w-4" />
      </button>
    );
  }

  if (variant === 'outline') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-transparent px-6 py-3 text-sm font-medium tracking-wide text-[#1ebd5d] transition-all duration-300 hover:bg-[#25D366] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
          className,
        )}
      >
        <MessageCircle className="h-4 w-4" />
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-[#1ebd5d] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
        className,
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </button>
  );
}
