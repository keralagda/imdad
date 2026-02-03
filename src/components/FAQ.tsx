import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
const faqs = [{
  question: 'Where can I verify that you are MOHRE approved?',
  answer: 'You can find our name listed on the official MOHRE approved services centers page here: https://www.mohre.gov.ae/en/services/approved-services-centers'
}, {
  question: 'Is Ejari (tenancy contract) required?',
  answer: 'With Imdad Tadbeer maid visa, you do not need to submit Ejari. The documentation is very simple and much less compared to doing a self-sponsored maid visa.'
}, {
  question: 'What documents do I need to provide?',
  answer: 'You only need basic documents such as passport copies, passport-size photos, and sponsor details. We review everything first and inform you if anything is missing before proceeding, so there are no last-minute surprises.'
}, {
  question: 'Is there a minimum salary requirement?',
  answer: 'Yes. The minimum salary requirement for sponsoring a maid through Tadbeer is AED 1,100 per month for all nationalities. For Filipino domestic workers, the minimum salary requirement is AED 1,500 per month, as per embassy and contractual guidelines. Our team will confirm the applicable salary requirement with you in advance and ensure it is clearly reflected in the employment contract before proceeding.'
}, {
  question: 'Can I transfer my existing maid to Tadbeer?',
  answer: 'Yes. We can transfer your existing maid from private sponsorship to Tadbeer, ensuring clear legal protection and structured compliance for both employer and domestic worker.'
}, {
  question: 'What is included in the AED 7,999 package?',
  answer: 'The AED 7,999 + VAT package includes a 2-year residence visa, MoHRE work permit, medical fitness test, Emirates ID, 2-year medical insurance, document verification, and a dedicated human case officer.'
}, {
  question: 'Do you offer payment plans?',
  answer: 'Yes we do. Please check with our customer success team to get latest offers. No payment is taken without your confirmation, and you receive a clear cost breakdown before choosing to proceed.'
}];
const FAQ = () => {
  return <section id="faq" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Read This Before You Apply
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Clear answers to common questions, so you know exactly what to expect at every step.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-accent/50 transition-colors">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>)}
          </Accordion>
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a href="https://wa.me/971501234567?text=Hi%20Imdad%20HR%2C%20I%20have%20a%20question%20about%20your%20services" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 btn-whatsapp px-6 py-3 rounded-full font-semibold">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with a Real Advisor on WhatsApp
          </a>
        </div>
      </div>
    </section>;
};
export default FAQ;