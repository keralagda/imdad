import { Shield, UserCheck, Banknote, HeadphonesIcon } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: '100% Legal & Compliant',
    description: 'Fully licensed by MoHRE with Diamond status. All processes follow UAE labor laws.',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    icon: UserCheck,
    title: 'Dedicated Officer',
    description: 'Personal relationship manager assigned to your case from start to finish.',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    icon: Banknote,
    title: 'Zero Hidden Fees',
    description: 'Transparent pricing with no surprises. What we quote is what you pay.',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    icon: HeadphonesIcon,
    title: '360° Support',
    description: '24/7 assistance via WhatsApp, phone, and in-person at our Dubai office.',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
];

const Benefits = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            The Imdad HR Advantage
          </h2>
          <p className="text-muted-foreground text-lg">
            Experience hassle-free domestic worker visa services with UAE's most trusted Tadbeer center.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="card-feature group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${benefit.bgColor} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className={`w-7 h-7 ${benefit.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <div className="inline-flex items-center gap-4 bg-muted rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs font-bold text-primary"
                >
                  {['A', 'M', 'S', 'R'][i - 1]}
                </div>
              ))}
            </div>
            <div className="text-sm">
              <span className="font-semibold text-foreground">500+ families</span>
              <span className="text-muted-foreground"> trust us this month</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
