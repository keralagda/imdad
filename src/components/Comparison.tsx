import { Check, X, AlertTriangle } from 'lucide-react';
const comparisonData = {
  headers: ['Feature', 'Private Sponsorship', 'Imdad HR Tadbeer'],
  rows: [{
    feature: 'Legal Protection',
    private: {
      value: 'Limited',
      status: 'warning'
    },
    imdad: {
      value: 'Full MoHRE oversight and institutional accountability',
      status: 'success'
    }
  }, {
    feature: 'Processing Time',
    private: {
      value: '2-4 Weeks',
      status: 'warning'
    },
    imdad: {
      value: 'Processed in up to 5 working days with active follow-ups',
      status: 'success'
    }
  }, {
    feature: 'Ejari Required',
    private: {
      value: 'Mandatory',
      status: 'negative'
    },
    imdad: {
      value: 'No Ejari suitable for shared or company accommodation',
      status: 'success'
    }
  }, {
    feature: 'Bank Statement',
    private: {
      value: 'AED 10,000+',
      status: 'negative'
    },
    imdad: {
      value: 'No large balance proof required',
      status: 'success'
    }
  }, {
    feature: 'Medical & Emirates ID',
    private: {
      value: 'Self-Arranged',
      status: 'warning'
    },
    imdad: {
      value: 'Managed and scheduled for you',
      status: 'success'
    }
  }, {
    feature: 'Number of Visits',
    private: {
      value: '5-6 Times',
      status: 'negative'
    },
    imdad: {
      value: 'Zero Visits',
      status: 'success'
    }
  }, {
    feature: 'Visa Cost',
    private: {
      value: 'AED 15,000–17,000',
      status: 'negative'
    },
    imdad: {
      value: 'One transparent price, no hidden additions',
      status: 'success'
    }
  }, {
    feature: 'Deposit',
    private: {
      value: 'AED 2000',
      status: 'negative'
    },
    imdad: {
      value: 'Zero',
      status: 'success'
    }
  }, {
    feature: '360 Degree Support',
    private: {
      value: 'No',
      status: 'negative'
    },
    imdad: {
      value: 'Real advisors, not automated replies',
      status: 'success'
    }
  }]
};
const StatusIcon = ({
  status
}: {
  status: string;
}) => {
  switch (status) {
    case 'success':
      return <Check className="w-5 h-5 text-accent" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-warning" />;
    case 'negative':
      return <X className="w-5 h-5 text-destructive" />;
    default:
      return null;
  }
};
const Comparison = () => {
  return <section className="section-padding bg-muted/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Smart Comparison
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Tadbeer Beats Private Sponsorship
          </h2>
          <p className="text-muted-foreground text-lg">
            See why smart families choose Imdad Center for their domestic worker needs.
          </p>
        </div>

        {/* Comparison Table - Desktop */}
        <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
          <table className="w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left py-4 px-6 font-semibold">Feature</th>
                <th className="text-center py-4 px-6 font-semibold">Private Sponsorship</th>
                <th className="text-center py-4 px-6 font-semibold bg-accent text-accent-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <span>Imdad HR Tadbeer</span>
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Recommended</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.rows.map((row, index) => <tr key={index} className={`border-t border-border ${index % 2 === 0 ? 'bg-card' : 'bg-muted/30'}`}>
                  <td className="py-4 px-6 font-medium text-foreground">{row.feature}</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <StatusIcon status={row.private.status} />
                      <span className="text-muted-foreground">{row.private.value}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center bg-accent/5">
                    <div className="flex items-center justify-center gap-2">
                      <StatusIcon status={row.imdad.status} />
                      <span className="font-medium text-foreground">{row.imdad.value}</span>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>

        {/* Comparison Cards - Mobile */}
        <div className="md:hidden space-y-4">
          {comparisonData.rows.map((row, index) => <div key={index} className="bg-card rounded-xl border border-border p-4 shadow-sm">
              <div className="font-semibold text-foreground mb-3">{row.feature}</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <div className="text-xs text-muted-foreground mb-1">Private</div>
                  <div className="flex items-center justify-center gap-1">
                    <StatusIcon status={row.private.status} />
                    <span className="text-sm text-muted-foreground">{row.private.value}</span>
                  </div>
                </div>
                <div className="text-center p-3 rounded-lg bg-accent/10 border border-accent/20">
                  <div className="text-xs text-accent font-medium mb-1">Imdad HR</div>
                  <div className="flex items-center justify-center gap-1">
                    <StatusIcon status={row.imdad.status} />
                    <span className="text-sm font-medium text-foreground">{row.imdad.value}</span>
                  </div>
                </div>
              </div>
            </div>)}
        </div>

        {/* Bottom Message */}
        <p className="text-center text-muted-foreground text-lg mt-8 mb-6">
          With Imdad Center, responsibility stays with us, it is not pushed back to you.
        </p>

        {/* Bottom CTA */}
        <div className="text-center">
          <a href="#services" className="inline-flex items-center gap-2 btn-accent px-8 py-4 rounded-full font-bold text-lg">
            Speak to a Tadbeer Advisor Before You Decide
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>;
};
export default Comparison;