import { Shield, Users, CreditCard, Phone } from 'lucide-react';
const trustFeatures = [{
  icon: Shield,
  title: '100% Legal. Fully Accountable.',
  description: 'Licensed MoHRE Diamond Tadbeer Center. Every step follows UAE regulations with documented proof and verified submissions.'
}, {
  icon: Users,
  title: 'One Dedicated Case Officer',
  description: 'You are assigned one named officer who owns your case end-to-end. No handovers. No repeating yourself. No confusion.'
}, {
  icon: CreditCard,
  title: 'Clear Pricing. No Surprises.',
  description: 'What we explain before you proceed is exactly what you pay. No post-payment charges. No unexplained deductions.'
}, {
  icon: Phone,
  title: '360° Support',
  description: 'Speak to real advisors on WhatsApp, phone, or in person. No bots when your case is urgent. No silence after payment.'
}];
const WhyTrust = () => {
  return <section className="py-16 md:py-24 bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            Why Families Trust Imdad Center
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            What Makes Imdad Center Different Even After Payment
          </h2>
          <p className="text-muted-foreground text-lg">
            When it comes to maid and nanny visas, what matters most is accountability, clarity, and human support not just speed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {trustFeatures.map((feature, index) => <div key={index} className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>)}
        </div>

        {/* Bottom Social Proof Bar */}
        <div className="bg-card rounded-full py-4 px-6 flex items-center justify-center gap-4 max-w-3xl mx-auto border border-border shadow-sm">
          <div className="flex -space-x-2">
            {[
              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
              'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop&crop=face',
              'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
            ].map((src, i) => <img key={i} src={src} alt="Customer" className="w-8 h-8 rounded-full border-2 border-card object-cover" />)}
          </div>
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-foreground">500+ families</span> choose Imdad Center this month for clarity, accountability, and peace of mind
          </p>
        </div>
      </div>
    </section>;
};
export default WhyTrust;