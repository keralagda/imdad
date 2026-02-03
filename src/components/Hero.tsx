import { Diamond, CheckCircle2, Phone, Mail } from 'lucide-react';
const Hero = () => {
  return <section className="relative min-h-screen flex items-center overflow-hidden" style={{
    background: 'var(--gradient-hero)'
  }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
      backgroundSize: '50px 50px'
    }} />

      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left flex flex-col gap-5 lg:gap-6">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 self-center lg:self-start">
              <Diamond className="w-4 h-4 text-warning" />
              <span className="text-white/90 text-sm font-medium">MoHRE Diamond Category Recognition for Customer Service</span>
            </div>

            {/* Main Content */}
            <div>
              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4 lg:text-5xl">
                <span className="block">Get Your Maid Visa</span>
                <span className="block">Real Human Support</span>
                <span className="block text-accent">5 Working Days</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto lg:mx-0">
                A <strong className="text-white">MoHRE licensed</strong> domestic workers services center
              </p>
            </div>

            {/* Stats - Horizontal cards */}
            <div className="flex justify-center lg:justify-start gap-3">
              {[{
              number: '5,000+',
              label: 'Visa Processed'
            }, {
              number: '98%',
              label: 'Successful Cases'
            }, {
              number: '360°',
              label: 'Support on Phone & WhatsApp'
            }].map((stat, index) => <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl px-3 sm:px-4 py-3 border border-white/20 items-center gap-2 flex flex-col flex-1">
                  <div className="text-lg sm:text-2xl font-bold text-accent">{stat.number}</div>
                  <div className="text-[10px] sm:text-xs font-medium text-white/90 text-center">{stat.label}</div>
                </div>)}
            </div>
          </div>

          {/* Right Content - Lead Form */}
          <div id="services" className="w-full max-w-md mx-auto lg:ml-auto">
            <LeadForm />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>;
};
const LeadForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const countryCode = formData.get('countryCode');
    const phone = formData.get('phone');
    const service = formData.get('service');
    const fullPhone = `${countryCode}${phone}`;
    const message = `Hi Imdad HR, I'm ${name}. I need help with ${service}. Please contact me on ${fullPhone}. Email: ${email}`;
    window.open(`https://wa.me/971501234567?text=${encodeURIComponent(message)}`, '_blank');
  };
  return <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-border/50">
      <div className="text-center mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Start with a Free Consultation</h3>
        <p className="text-muted-foreground text-sm">Speak to a real advisor in minutes no obligation</p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
            Your Name
          </label>
          <input type="text" id="name" name="name" required placeholder="Enter your full name" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
            Email Address
          </label>
          <input type="email" id="email" name="email" required placeholder="your@email.com" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
            Phone Number
          </label>
          <div className="flex gap-2">
            <select id="countryCode" name="countryCode" defaultValue="+971" className="w-24 px-2 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-sm">
              <option value="+971">🇦🇪 +971</option>
              <option value="+966">🇸🇦 +966</option>
              <option value="+968">🇴🇲 +968</option>
              <option value="+974">🇶🇦 +974</option>
              <option value="+973">🇧🇭 +973</option>
              <option value="+965">🇰🇼 +965</option>
              <option value="+91">🇮🇳 +91</option>
              <option value="+92">🇵🇰 +92</option>
              <option value="+63">🇵🇭 +63</option>
              <option value="+1">🇺🇸 +1</option>
              <option value="+44">🇬🇧 +44</option>
            </select>
            <input type="tel" id="phone" name="phone" required className="flex-1 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" placeholder="5X-XXX-XXXX" />
          </div>
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-foreground mb-1.5">
            Service Required
          </label>
          <select id="service" name="service" required className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all">
            <option value="">Select a service</option>
            <option value="New Maid Visa">New Maid Visa</option>
            <option value="Visa Renewal">Visa Renewal</option>
            <option value="Visa Transfer">Visa Transfer</option>
            <option value="Entry Permit">Entry Permit (Fast Track)</option>
            <option value="Status Change">Status Change</option>
          </select>
        </div>

        <button type="submit" className="w-full btn-whatsapp py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Talk to a Human
        </button>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-4">
        🔒 Your details are secure.
      </p>
    </form>;
};
export default Hero;