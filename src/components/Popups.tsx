import { useState, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

// Exit Intent Popup
export const ExitIntentPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);
  const handleWhatsApp = () => {
    window.open('https://wa.me/971501234567?text=Hi%20Imdad%20HR%2C%20I%20want%20a%20free%20consultation%20about%20maid%20visa%20services', '_blank');
    setIsOpen(false);
  };
  return <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-destructive/50">
        <DialogTitle className="sr-only">Free Consultation Offer</DialogTitle>
        <div className="bg-destructive/10 p-4 flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-destructive" />
          <span className="font-bold text-destructive">Wait! Don't Risk MoHRE Fines</span>
        </div>
        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Get a Free Consultation
          </h3>
          <p className="text-muted-foreground mb-6">
            Hiring domestic workers without proper documentation can lead to <strong>AED 50,000+</strong> in fines. Let us help you stay compliant.
          </p>
          <button onClick={handleWhatsApp} className="w-full btn-whatsapp py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Get Free Consultation
          </button>
          <button onClick={() => setIsOpen(false)} className="mt-3 text-sm text-muted-foreground hover:text-foreground">
            No thanks, I'll risk it
          </button>
        </div>
      </DialogContent>
    </Dialog>;
};

// Scroll Triggered Popup (30%)
export const ScrollPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
      if (scrollPercent >= 30 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasShown]);
  const handleFastTrack = () => {
    window.open('https://wa.me/971501234567?text=Hi%20Imdad%20HR%2C%20I%20need%20the%20fast-track%20maid%20visa%20service', '_blank');
    setIsOpen(false);
  };
  return <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-accent/50">
        <DialogTitle className="sr-only">Maid Visa Timeline</DialogTitle>
        <div className="bg-accent text-accent-foreground p-4 flex items-center justify-center gap-2">
          <span className="font-bold text-lg">Know Your Timeline</span>
        </div>
        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-3">
            2 Year Maid Visa
          </h3>
          <p className="text-muted-foreground mb-6">
            We follow the official MoHRE process. No shortcuts. No hidden costs.
          </p>
          
          <div className="bg-muted rounded-xl p-5 mb-6">
            <div className="text-sm text-muted-foreground mb-1">Complete the process in</div>
            <div className="text-4xl font-bold text-foreground mb-3">5 working days</div>
            <div className="text-sm text-muted-foreground leading-relaxed">
              Entry permit (Day 1) → Medical & EID (Day 2–3) → Residency stamping (Day 4–5)
            </div>
          </div>

          <button onClick={handleFastTrack} className="w-full btn-accent py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2">
            Get Fast Track Maid Visa
          </button>
          <button onClick={() => setIsOpen(false)} className="mt-3 text-sm text-muted-foreground hover:text-foreground">
            Maybe later
          </button>
        </div>
      </DialogContent>
    </Dialog>;
};