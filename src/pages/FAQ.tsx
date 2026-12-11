import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { company, services } from "@/lib/company";

const faqs = [
  {
    q: "What services does PMS provide?",
    a: `We offer specialized cleaning, cleaning and housekeeping manpower, security manpower, integrated facility support and additional property services such as tenancy agreements, rental-agent support and interior design.`,
  },
  {
    q: "Can you tailor services to our property?",
    a: "Yes. Every property and organization has different operational needs. PMS focuses on customized, efficient and cost-effective service solutions.",
  },
  {
    q: "How do you maintain service quality?",
    a: "Our approach includes trained and supervised manpower, professional service standards, effective monitoring and operational control.",
  },
  {
    q: "Do you provide several services under one arrangement?",
    a: "Yes. PMS offers integrated facility support, bringing cleaning, housekeeping, security and facility services together under one management platform.",
  },
  {
    q: "How can I ask about pricing?",
    a: "PMS aims to provide competitive and transparent pricing. Contact us with your property and service requirements to discuss a suitable package; exact rates were not included in the information provided.",
  },
  {
    q: "Where is PMS located?",
    a: `Our listed office address is ${company.address.join(" ")}. Please contact us to discuss service availability for your property.`,
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Layout>
      <section className="bg-gradient-to-br from-brand-blue-soft to-brand-green-soft py-20 text-center">
        <div className="container mx-auto px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue mb-4">Frequently Asked Questions</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Helpful information about PMS services, service quality and getting in touch.</p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="border border-border rounded-xl overflow-hidden bg-card">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-brand-green-soft transition-colors"
                >
                  <span className="font-semibold text-brand-blue pr-4">{faq.q}</span>
                  {openIndex === i ? <ChevronUp className="w-5 h-5 text-brand-green shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
                </button>
                {openIndex === i && <div className="px-5 pb-5 text-muted-foreground leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
          <div className="mt-14 bg-brand-blue text-primary-foreground p-9 md:p-12 text-center rounded-3xl">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Need a service plan for your property?</h2>
            <p className="text-primary-foreground/80 mb-6">Talk with PMS about your requirements and a tailored package.</p>
            <Link to="/contact" className="inline-block bg-brand-green text-primary-foreground font-semibold px-8 py-3 rounded-full hover:-translate-y-0.5 transition-transform">Contact Us</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;