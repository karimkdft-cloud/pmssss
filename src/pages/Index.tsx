import { Link } from "react-router-dom";
import { ArrowRight, Brush, CheckCircle2, Home, ShieldCheck, Sparkles, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Reveal from "@/components/Reveal";
import logo from "@/assets/pms-logo.png.asset.json";
import { company, services, whyUs } from "@/lib/company";

const pillars = [
  { icon: Brush, label: "Clean Space" },
  { icon: Users, label: "Safe Environment" },
  { icon: Home, label: "Better Living" },
];

const icons = [Sparkles, Users, ShieldCheck, Home, CheckCircle2];

const Index = () => (
  <Layout>
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-brand-green-soft to-brand-blue-soft">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-green/20 blur-3xl animate-float" />
      <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-brand-blue/15 blur-3xl animate-float [animation-delay:2s]" />
      <div className="container relative mx-auto px-4 md:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-in-up">
          <span className="inline-block bg-brand-blue text-primary-foreground rounded-full px-4 py-1.5 text-sm font-semibold mb-6">{company.tagline}</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-brand-blue leading-tight mb-6">
            Redefining Facilities Management in <span className="text-brand-green">Bangladesh</span>
          </h1>
          <p className="text-lg text-muted-foreground italic mb-8">{company.promise}.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/services" className="group inline-flex items-center gap-2 bg-brand-green text-primary-foreground px-7 py-3 rounded-full font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Our Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="inline-flex items-center border-2 border-brand-blue text-brand-blue px-7 py-3 rounded-full font-semibold hover:bg-brand-blue hover:text-primary-foreground transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
        <div className="flex justify-center animate-scale-in">
          <div className="relative bg-background rounded-[2rem] p-10 shadow-2xl">
            <img src={logo.url} alt="Property Management Service logo" className="w-56 md:w-72 h-auto animate-float" />
          </div>
        </div>
      </div>
      <div className="relative bg-brand-blue">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-3 text-primary-foreground">
          {pillars.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col md:flex-row items-center justify-center gap-3 py-6 text-center">
              <span className="w-12 h-12 rounded-full border-2 border-primary-foreground/70 flex items-center justify-center"><Icon className="w-6 h-6" /></span>
              <span className="font-semibold text-sm md:text-base">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-8">
        <Reveal className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-blue">Our <span className="text-brand-green">Services</span></h2>
          <div className="w-20 h-1 bg-brand-green rounded-full mx-auto mt-4" />
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.title} delay={i * 90}>
                <div className="h-full bg-card border border-border rounded-2xl p-7 hover:-translate-y-1.5 hover:shadow-xl hover:border-brand-green transition-all duration-300">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-11 h-11 rounded-xl bg-brand-blue text-primary-foreground flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                    <h3 className="font-bold text-brand-blue leading-snug">{s.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {s.items.slice(0, 4).map((it) => (
                      <li key={it} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />{it}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28 bg-brand-green-soft">
      <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-blue mb-6">Why Choose <span className="text-brand-green">Us?</span></h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Our approach combines professional expertise, skilled manpower, effective supervision, modern operational practices and a strong commitment to service quality.
          </p>
          <div className="bg-brand-blue text-primary-foreground rounded-2xl p-7">
            <p className="text-xs uppercase tracking-widest text-brand-green-light font-semibold mb-2">Our Commitment</p>
            <p className="italic">To maintain clean, hygienic, safe and professionally managed environments for our valued clients.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4">
          {whyUs.map((w, i) => (
            <Reveal key={w} delay={i * 70}>
              <div className="flex items-center gap-3 bg-background rounded-full pr-5 shadow-sm hover:shadow-md transition-shadow">
                <span className="w-12 h-12 rounded-full bg-brand-green text-primary-foreground flex items-center justify-center shrink-0"><CheckCircle2 className="w-5 h-5" /></span>
                <span className="font-medium text-brand-blue text-sm py-2">{w}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <Reveal className="container mx-auto px-4 md:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-blue to-brand-green p-10 md:p-14 text-primary-foreground flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-2">Setting a New Standard in Facilities Management</h2>
            <p className="text-primary-foreground/85">Tell us about your property and we will tailor a solution for it.</p>
          </div>
          <a href={company.phoneHref} className="shrink-0 bg-background text-brand-blue font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform">{company.phoneDisplay}</a>
        </div>
      </Reveal>
    </section>
  </Layout>
);

export default Index;
