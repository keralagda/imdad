import { Check, Diamond, Sparkles } from 'lucide-react';
const includedFeatures = ['2-Year Residence Visa', 'Full Document Verification & Submission', '2-Year Free Medical Insurance', 'Medical Fitness Test', 'Emirates ID', 'MoHRE Work Permit', 'Dedicated Human Case Officer'];
const Pricing = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/971501234567?text=Hi%20Imdad%20HR%2C%20I%20want%20to%20start%20the%20AED%206%2C999%20maid%20visa%20package', '_blank');
  };
  return <section id="pricing" className="section-padding bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            ALL-INCLUSIVE PACKAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Clear, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            One simple price. No hidden fees. Everything included.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="relative">
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="flex items-center gap-1.5 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                <Sparkles className="w-4 h-4" />
                Most Chosen by Families
              </div>
            </div>

            <div className="bg-card rounded-3xl border-2 border-accent shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-primary text-primary-foreground p-6 sm:p-8 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Diamond className="w-6 h-6 text-warning" />
                  <span className="font-semibold">Diamond Tadbeer Visa Package</span>
                </div>
                <div className="text-5xl sm:text-6xl font-extrabold mb-2">
                  AED 7,999
                </div>
                <div className="text-primary-foreground/80 text-lg">
                  + 5% VAT
                </div>
                <div className="text-sm text-primary-foreground/60 mt-2">
                  2-Year Maid Visa • Core Government Fees Included
                </div>
              </div>

              {/* Features */}
              <div className="p-6 sm:p-8">
                <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                  Package Includes:
                </div>
                <ul className="space-y-3">
                  {includedFeatures.map((feature, index) => <li key={index} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-accent" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>)}
                </ul>

                {/* CTA */}
                <button onClick={handleWhatsAppClick} className="w-full mt-8 btn-accent py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Speak to an Advisor Before You Proceed
                </button>

                <p className="text-center text-xs text-muted-foreground mt-4">
                  No upfront payment • Pay only when you proceed
                </p>
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="mt-8 text-center">
            <div className="text-sm text-muted-foreground mb-3">Flexible Payment Options</div>
            <div className="flex flex-wrap justify-center gap-3">
              {['Cash', 'Bank Transfer', 'Credit Card', 'Tabby (4 payments)'].map(method => <span key={method} className="px-3 py-1.5 bg-muted rounded-full text-sm text-foreground">
                  {method}
                </span>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Pricing;