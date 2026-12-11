import { MapPin, MessageCircle, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Reveal from "@/components/Reveal";
import { company } from "@/lib/company";

const Contact = () => (
  <Layout>
    <section className="bg-gradient-to-br from-brand-blue-soft to-brand-green-soft py-20 text-center">
      <div className="container mx-auto px-4 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue mb-4">Contact Us</h1>
        <p className="text-muted-foreground">Call or message us to discuss your property's needs.</p>
      </div>
    </section>
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-6 max-w-5xl">
        {[
          { icon: MapPin, title: "Office", body: company.address.join(" "), href: undefined },
          { icon: Phone, title: "Call us", body: company.phoneDisplay, href: company.phoneHref },
          { icon: MessageCircle, title: "WhatsApp", body: company.phoneDisplay, href: company.whatsappHref },
        ].map(({ icon: Icon, title, body, href }, i) => (
          <Reveal key={title} delay={i * 100}>
            <div className="h-full text-center bg-card border border-border rounded-3xl p-8 hover:-translate-y-1 hover:shadow-xl transition-all">
              <span className="w-14 h-14 mx-auto rounded-full bg-brand-green text-primary-foreground flex items-center justify-center mb-4"><Icon className="w-6 h-6" /></span>
              <h2 className="font-bold text-brand-blue mb-2">{title}</h2>
              {href ? (
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-muted-foreground hover:text-brand-green font-medium">{body}</a>
              ) : (
                <p className="text-muted-foreground">{body}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="container mx-auto px-4 md:px-8 max-w-5xl mt-10">
        <div className="rounded-3xl overflow-hidden h-80 border border-border">
          <iframe
            title="PMS office location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(company.address.join(" "))}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>
      </Reveal>
    </section>
  </Layout>
);

export default Contact;
