import { Award, Eye, Handshake, Heart, Leaf, ShieldCheck, Target } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Reveal from "@/components/Reveal";

const mission = [
  ["Professional Excellence", "Maintaining the highest standards of service delivery through experienced professionals and skilled manpower."],
  ["Integrated Solutions", "Providing comprehensive cleaning, housekeeping, security and facility support services under one management platform."],
  ["Quality & Reliability", "Ensuring consistent service quality through effective supervision, monitoring and operational control."],
  ["Customer Satisfaction", "Understanding individual client requirements and delivering customized, cost-effective solutions."],
  ["People Development", "Investing in workforce training, discipline, safety and professional development."],
  ["Innovation & Sustainability", "Adopting modern technologies, efficient processes and environmentally responsible practices."],
  ["Long-term Partnerships", "Building lasting business relationships based on integrity, accountability and mutual trust."],
];

const values = [
  { icon: ShieldCheck, t: "Integrity", d: "Transparency, honesty and ethical business practices in everything we do." },
  { icon: Award, t: "Excellence", d: "Consistently striving for superior service quality and performance." },
  { icon: Handshake, t: "Professionalism", d: "Delivering services through expertise, discipline and accountability." },
  { icon: Leaf, t: "Sustainability", d: "Promoting responsible resource management and environmentally conscious operations." },
  { icon: Heart, t: "Customer Focus", d: "Putting our clients' needs and satisfaction at the heart of our services." },
];

const AboutUs = () => (
  <Layout>
    <section className="bg-gradient-to-br from-brand-blue-soft to-brand-green-soft py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12">
        <div className="animate-fade-in-up">
          <p className="text-brand-green font-semibold uppercase tracking-widest text-sm mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue leading-tight">Redefining Facilities Management in Bangladesh</h1>
        </div>
        <div className="space-y-4 text-muted-foreground leading-relaxed animate-fade-in-up [animation-delay:150ms]">
          <p>Established in 2025 by a group of experienced and dedicated professionals in the Facilities Management industry, Property Management Service (PMS) was founded with a clear vision: to introduce a higher standard of professional, integrated and innovative Facilities Management services in Bangladesh.</p>
          <p>We aspire to go beyond conventional service delivery by establishing a new benchmark in quality, reliability, operational excellence and customer satisfaction.</p>
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl space-y-5 text-muted-foreground leading-relaxed">
        <Reveal><p>PMS provides a comprehensive range of Facilities Management solutions, including specialized cleaning services, housekeeping, cleaning manpower supply, security manpower supply and integrated facility support services.</p></Reveal>
        <Reveal><p>We understand that every property and organization has unique operational requirements. Therefore, we focus on delivering customized, efficient and cost-effective solutions that enhance the functionality, cleanliness, safety and overall value of our clients' properties.</p></Reveal>
        <Reveal><p className="text-brand-blue font-semibold text-lg">At PMS, we believe that Facilities Management is more than maintaining buildings; it is about creating better environments, supporting business operations and building lasting relationships through trust, professionalism and excellence.</p></Reveal>
      </div>
    </section>

    <section className="pb-20">
      <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-6">
        <Reveal>
          <div className="h-full bg-brand-blue text-primary-foreground rounded-3xl p-9">
            <Eye className="w-10 h-10 text-brand-green-light mb-4" />
            <h2 className="text-2xl font-extrabold mb-3">Our Vision</h2>
            <p className="text-primary-foreground/85 leading-relaxed">To become one of Bangladesh's leading and most trusted Facilities Management companies by setting higher standards of professionalism, innovation, service quality and operational excellence. We aspire to transform the industry through modern management practices, integrated service solutions and a commitment to creating cleaner, safer, smarter and more sustainable environments.</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="h-full bg-brand-green text-primary-foreground rounded-3xl p-9">
            <Target className="w-10 h-10 mb-4" />
            <h2 className="text-2xl font-extrabold mb-3">Our Mission</h2>
            <p className="text-primary-foreground/90 leading-relaxed">To deliver comprehensive, reliable and high-quality Facilities Management solutions that meet the evolving needs of our clients.</p>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-20 bg-brand-green-soft">
      <div className="container mx-auto px-4 md:px-8">
        <Reveal className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue">We are committed to</h2></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mission.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60}>
              <div className="h-full bg-background rounded-2xl p-6 border-t-4 border-brand-green hover:-translate-y-1 hover:shadow-lg transition-all">
                <h3 className="font-bold text-brand-blue mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <Reveal className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue">Our Core <span className="text-brand-green">Values</span></h2></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {values.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full text-center p-6 rounded-2xl hover:bg-brand-blue-soft transition-colors">
                <span className="w-14 h-14 mx-auto rounded-full bg-brand-blue text-primary-foreground flex items-center justify-center mb-4"><Icon className="w-6 h-6" /></span>
                <h3 className="font-bold text-brand-blue mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="text-center mt-14 text-lg italic text-brand-blue font-medium">We don't just manage properties; we create better environments, deliver operational excellence and build lasting value.</p></Reveal>
      </div>
    </section>
  </Layout>
);

export default AboutUs;
