import { useState } from "react";
import { FileText, DollarSign, Building2, HeartPulse, CreditCard, Info } from "lucide-react";

const Calculator = () => {
  const [paymentMethod, setPaymentMethod] = useState<'monthly' | 'full' | null>(null);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const costItems = [
    {
      icon: FileText,
      iconBg: "bg-sky-100",
      iconColor: "text-sky-600",
      title: "2 Year Worker Visa Cost",
      description: "Complete visa processing and documentation",
      amount: 7999.00,
      amountColor: "text-slate-800"
    },
    {
      icon: DollarSign,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      title: "VAT (5%)",
      description: "Value added tax on visa processing",
      amount: 399.95,
      amountColor: "text-emerald-600"
    },
    {
      icon: Building2,
      iconBg: "bg-sky-100",
      iconColor: "text-sky-600",
      title: "Admin Fee",
      description: "AED 160/month for 24 months (WPS Processing)",
      amount: 3840.00,
      amountColor: "text-sky-600"
    },
    {
      icon: HeartPulse,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      title: "Worker Medical Insurance",
      description: "2 Year comprehensive coverage included",
      amount: null,
      amountText: "Free",
      amountColor: "text-emerald-600"
    },
    {
      icon: CreditCard,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      title: "Emirates ID/Debit Card Courier Charges",
      description: "Optional delivery service",
      amount: 400.00,
      amountColor: "text-amber-600"
    }
  ];

  return (
    <section id="calculator" className="py-16 md:py-24" style={{ background: 'linear-gradient(135deg, #e0f2fe 0%, #dbeafe 50%, #eff6ff 100%)' }}>
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-2 rounded-full mb-5 shadow-sm border border-slate-200/50">
            <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-slate-700 font-semibold text-sm">Imdad Center</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 mb-3">Maid Visa Cost Calculator</h2>
          <p className="text-slate-500 text-base md:text-lg">Transparent breakdown of all visa processing costs</p>
        </div>

        {/* Cost Cards */}
        <div className="space-y-4 mb-8">
          {costItems.map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-sm p-5 md:p-6 border border-slate-100 transition-all duration-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`${item.iconBg} p-3 rounded-xl flex-shrink-0`}>
                    <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>
                  <div>
                    <div className="text-slate-800 font-semibold text-base md:text-lg">{item.title}</div>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
                <div className={`text-xl md:text-2xl font-bold ${item.amountColor} whitespace-nowrap`}>
                  {item.amount !== null ? `AED ${formatCurrency(item.amount)}` : item.amountText}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Method Selection */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-slate-100 mb-6">
          <div className="text-center mb-6">
            <h3 className="text-slate-800 font-bold text-xl md:text-2xl mb-2">Select Your Payment Method</h3>
            <p className="text-slate-400 text-sm">Choose the payment plan that works best for you</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Monthly Payment Button */}
            <button
              onClick={() => setPaymentMethod('monthly')}
              className={`rounded-xl p-5 text-center transition-all duration-200 border-2 relative ${
                paymentMethod === 'monthly' 
                  ? 'border-emerald-500 bg-emerald-50' 
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              {paymentMethod === 'monthly' && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              <div className="font-bold text-lg text-slate-800 mb-1">Pay Monthly</div>
              <p className="text-slate-400 text-sm">Easy installments over 24 months</p>
            </button>

            {/* Full Payment Button */}
            <button
              onClick={() => setPaymentMethod('full')}
              className={`rounded-xl p-5 text-center transition-all duration-200 border-2 relative ${
                paymentMethod === 'full' 
                  ? 'border-emerald-500 bg-emerald-50' 
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              {paymentMethod === 'full' && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              <div className="font-bold text-lg text-slate-800 mb-1">Pay At Once</div>
              <p className="text-slate-400 text-sm">Single payment, all fees included</p>
            </button>
          </div>
        </div>

        {/* Payment Result Section */}
        {paymentMethod && (
          <div className="mb-6">
            {/* Result Card */}
            <div className="rounded-2xl p-6 md:p-8 text-center mb-4" style={{ background: 'linear-gradient(135deg, #d4a853 0%, #c9a045 50%, #b8923a 100%)' }}>
              <div className="text-white/80 text-sm font-semibold tracking-wide uppercase mb-2">
                {paymentMethod === 'full' ? 'Total Amount' : 'Initial Payment Due'}
              </div>
              <div className="text-white text-4xl md:text-5xl font-extrabold mb-3">
                AED {paymentMethod === 'full' ? formatCurrency(12638.95) : formatCurrency(8958.95)}
              </div>
              <p className="text-white/80 text-sm">
                {paymentMethod === 'full' 
                  ? 'One-time payment • All fees included' 
                  : 'Initial payment • Then AED 160/month for 23 months'}
              </p>
            </div>

            {/* WhatsApp CTA Button */}
            <a
              href="https://wa.me/971529581966?text=Hi%2C%20I%20would%20like%20to%20apply%20for%20the%20AED%201%2C050%20discount%20on%20maid%20visa."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl text-white font-bold text-lg transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#c53030' }}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Apply for AED 1,050 Discount
            </a>
          </div>
        )}

        {/* Note */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-5">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
            <p className="text-slate-500 text-sm">
              <span className="font-medium text-slate-600">Note:</span> Don't forget to ask your maid visa officer for exclusive discounts and installments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
