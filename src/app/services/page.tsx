"use client";

import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import Link from "next/link";
import { services } from "@/lib/services";
import { companyDescription } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageGraph } from "@/lib/seo";
import { SiteHeader } from "@/components/navigation/SiteHeader";


import { motion } from "framer-motion";
import { ArrowRight, Cpu, Eye, Bot, Server, Database, Layers, Monitor, CheckCircle2, Sparkles, type LucideIcon } from "lucide-react";
import { Button, Badge } from "@/components/ui";
import { Footer } from "@/components/footer/Footer";

interface Service {
  id: string;
  slug: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  color: string;
  deliverables: string[];
}

const serviceIcons = [Cpu, Eye, Database, Monitor, Bot, Server];
const SERVICES: Service[] = services.map((service, index) => ({
  id: service.anchor, slug: service.slug, icon: serviceIcons[index], title: service.name,
  subtitle: service.shortName.toUpperCase(), description: service.description,
  capabilities: [...service.capabilities], technologies: [...service.technologies], color: service.color,
  deliverables: [...service.applications],
}));

const ENGAGEMENT_MODELS = [
  {
    title: "Project-Based",
    description: "Scoped engagement with fixed deliverables, timeline, and clear handoff.",
    features: ["Fixed scope & timeline", "Dedicated architect", "Full documentation", "Knowledge transfer"],
    color: "#b45309",
  },
  {
    title: "Embedded Teams",
    description: "Our engineers work alongside your team as embedded systems architects.",
    features: ["Integrated with your team", "Agile sprints", "Continuous delivery", "Direct communication"],
    color: "#10b981",
  },
  {
    title: "Managed Operations",
    description: "Deployment and operational support scoped to the needs of your system.",
    features: ["Operational planning", "Agreed service levels", "Monitoring design", "Incident workflows"],
    color: "#9a3412",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 selection:bg-accent/30 selection:text-white">
      {/* ── Header ── */}
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
      <Breadcrumbs items={[{ name: "Services" }]} />
      <JsonLd data={pageGraph("/services", "Services", companyDescription)} />

      {/* ── Hero ── */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse,rgba(180,83,9,0.14)_0%,transparent_70%)]" />
        </div>

        <div className="section-container relative z-10 text-center max-w-4xl mx-auto">
          <Badge variant="accent" size="md" className="mb-5 inline-flex">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            NUOVX ENGINEERING SERVICES
          </Badge>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6 text-text-primary">
            Production-Grade{" "}
            <span className="bg-gradient-to-r from-text-primary via-[#b45309] to-[#d97706] bg-clip-text text-transparent">
              AI & Robotics
            </span>{" "}
            Engineering
          </h1>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
            {companyDescription}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {services.map((service) => service.shortName).map((pill) => (
              <span
                key={pill}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono border border-border bg-bg-card text-text-secondary flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-16 lg:py-24 bg-bg-secondary/60 border-t border-border">
        <span id="operations" className="block scroll-mt-36" />
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-4">
              Engineering Services
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Six connected areas of engineering, from data and models to physical systems and deployment.
            </p>
          </motion.div>

          <div className="space-y-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <ServiceCard service={service} index={index} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Engagement Models ── */}
      <section className="py-16 lg:py-24 bg-bg-primary border-t border-border">
        <div className="section-container max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="accent" size="md" className="mb-4 inline-flex">
              ENGAGEMENT MODELS
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-4">
              How We{" "}
              <span className="gradient-text">Work Together</span>
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Choose the engagement model that fits your operational requirements and engineering culture.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map((model, i) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-2xl bg-bg-card border border-border hover:border-accent/50 transition-all duration-300 flex flex-col"
              >
                <div
                  className="w-full h-[3px] rounded-full mb-6"
                  style={{ background: `linear-gradient(90deg, transparent, ${model.color}, transparent)` }}
                />
                <h3 className="font-display font-bold text-xl text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {model.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6 flex-1">
                  {model.description}
                </p>
                <div className="space-y-2">
                  {model.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 lg:py-24 bg-bg-secondary/60 border-t border-border">
        <div className="section-container max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-5">
            Let&apos;s Build Your{" "}
            <span className="gradient-text">Next System</span>
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8 max-w-xl mx-auto">
            Describe your operational challenges and we&apos;ll scope a technical architecture within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-[#b45309] hover:bg-[#d97706] text-white font-bold rounded-2xl px-8 shadow-md"
              asChild
            >
              <a href="/contact">
                Request Architecture Call
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-2xl px-8" asChild>
              <a href="/careers">Join Our Team</a>
            </Button>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}

function ServiceCard({ service }: { service: Service; index: number }) {
  const Icon = service.icon;

  return (
    <div className="group rounded-2xl bg-bg-card border border-border hover:border-accent/50 transition-all duration-300 overflow-hidden">
      {/* Top accent bar */}
      <div
        className="h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
      />

      <div className="p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Left — Icon & Title */}
          <div className="flex-1">
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center border flex-shrink-0 transition-all duration-300 group-hover:scale-105"
                style={{ backgroundColor: `${service.color}12`, borderColor: `${service.color}30` }}
              >
                <Icon className="w-7 h-7" style={{ color: service.color }} />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: service.color }}>
                  {service.subtitle}
                </span>
                <h3 className="font-display font-bold text-xl lg:text-2xl text-text-primary group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
              </div>
            </div>

            <p className="text-text-secondary leading-relaxed mb-5">{service.description}</p>
            <Link href={`/services/${service.slug}`} className="inline-block mb-5 font-semibold text-accent">Explore {service.title} →</Link>

            {/* Capabilities */}
            <div className="space-y-2 mb-5">
              {service.capabilities.map((cap) => (
                <div key={cap} className="flex items-start gap-2 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  {cap}
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-bg-secondary border border-border text-text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Deliverables */}
          <div className="lg:w-[320px] flex-shrink-0">
            <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
              <h4 className="text-xs font-mono font-bold text-text-muted uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-accent" />
                POTENTIAL APPLICATIONS
              </h4>
              <div className="space-y-3">
                {service.deliverables.map((del, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <span
                      className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold border flex-shrink-0 mt-0.5"
                      style={{ borderColor: `${service.color}40`, color: service.color, backgroundColor: `${service.color}10` }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {del}
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-border">
                <Button
                  size="sm"
                  className="w-full bg-[#b45309] hover:bg-[#d97706] text-white font-bold text-xs rounded-xl shadow-xs"
                  asChild
                >
                  <a href="/contact">
                    Discuss This Service
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
