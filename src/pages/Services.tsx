import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/company";

const Services = () => (
  <Layout>
    <section className="bg-brand-blue text-primary-foreground py-20 text-center">
      <div className="container mx-auto px-4 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h1>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto">Customized, efficient and cost-effective facilities management solutions for every property.</p>
      </div>
    </section>
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-8 space-y-6 max-w-5xl">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={60}>
            <div className="grid md:grid-cols-[auto_1fr] gap-6 bg-card border border-border rounded-3xl p-7 md:p-9 hover:shadow-xl hover:border-brand-green transition-all">
              <span className="w-16 h-16 rounded-2xl bg-brand-green text-primary-foreground text-2xl font-extrabold flex items-center justify-center">{i + 1}</span>
              <div>
                <h2 className="text-2xl font-extrabold text-brand-blue mb-4">{s.title}</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2 text-muted-foreground"><CheckCircle2 className="w-5 h-5 text-brand-green shrink-0" />{it}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal className="text-center pt-6">
          <Link to="/contact" className="inline-block bg-brand-green text-primary-foreground px-8 py-3.5 rounded-full font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all">Request a Service</Link>
        </Reveal>
      </div>
    </section>
  </Layout>
);

export default Services;
