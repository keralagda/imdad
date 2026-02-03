import { FileText, Bell, Briefcase, ShieldCheck, Stethoscope, Fingerprint, BadgeCheck, PartyPopper } from 'lucide-react';
const steps = [{
  icon: FileText,
  title: 'Document Review & Payment Confirmation',
  description: 'We review all submitted documents and check for visit visa validity, overstay fines, and any absconding records related to the maid.',
  duration: 'Day 1'
}, {
  icon: Bell,
  title: 'Clear Update & Next Steps',
  description: 'On the same day, we contact you with a clear status update. We will explain the full payment breakdown, what is included, and outline the next steps. Optional premium upgrades (if applicable) are explained, no pressure.',
  duration: 'Day 1'
}, {
  icon: Briefcase,
  title: 'Job Offer, Contract & Status Change',
  description: 'Once you approve, we share a secure payment link. After payment, we generate the job offer and labour contract for your review and e-signature before proceeding.',
  duration: 'Day 1-2'
}, {
  icon: ShieldCheck,
  title: 'E-Visa Issuance & Medical Appointment',
  description: 'We process the maid visa status change, issue the e-visa, and schedule the medical appointment. All appointment details are shared clearly with you.',
  duration: 'Day 2'
}, {
  icon: Stethoscope,
  title: 'Tawjeeh & Medical Tests',
  description: 'On day 3, tawjeeh and medical tests are completed. If you selected VIP service, we arrange maid pickup; otherwise, the maid visits our office as scheduled by you.',
  duration: 'Day 3'
}, {
  icon: Fingerprint,
  title: 'Medical Result & Emirates ID Biometrics',
  description: 'Within 24 hours, the medical result is issued. Once marked fit, Emirates ID biometric registration is completed. VIP pickup is available if selected.',
  duration: 'Day 4'
}, {
  icon: BadgeCheck,
  title: 'Residency Visa Approval',
  description: 'The residency visa is approved. You can track visa and Emirates ID status directly on the UAE pass and ICP mobile app.',
  duration: 'Day 5'
}];
const Timeline = () => {
  return <section id="process" className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            A TRANSPARENT, GUIDED PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Your 5-Day Maid Visa Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            A step-by-step process where you are informed, updated, and involved at every stage.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-8 md:space-y-0">
            {steps.map((step, index) => <div key={index} className={`relative md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center md:hidden">
                        <step.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-accent">{step.duration}</span>
                        <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </div>

                {/* Center Icon - Desktop */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-card border-4 border-accent items-center justify-center shadow-lg z-10">
                  <step.icon className="w-6 h-6 text-accent" />
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />
              </div>)}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
        {[{
          number: '5',
          label: 'Guided Working Days'
        }, {
          number: '1',
          label: 'Minimal Visits (VIP Optional)'
        }, {
          number: '8',
          label: 'Clear Updates at Every Step'
        }].map((stat, index) => <div key={index} className="text-center p-4 bg-card rounded-xl border border-border">
              <div className="text-3xl sm:text-4xl font-bold text-accent">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Timeline;