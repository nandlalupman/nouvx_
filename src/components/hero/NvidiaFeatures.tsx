"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Bot, Eye, Network, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";

import { cn } from "@/lib/utils";

const NVIDIA_PILLARS = [{id:"accelerated-compute",tabTitle:"ACCELERATED COMPUTE",badge:"MODEL SERVING",icon:Cpu,color:"#b45309",title:"Model Serving & Inference Engineering",description:"Connect model runtimes, APIs, and deployment infrastructure. Evaluate response time, resource use, and model quality for the intended workload.",stats:[{"label":"DESIGN","value":"Evaluation"},{"label":"BUILD","value":"Serving"},{"label":"VALIDATE","value":"Batching"},{"label":"OPERATE","value":"Monitoring"}],specs:[{"key":"Evaluation","val":"Defined for your workload"},{"key":"Serving","val":"Defined for your workload"},{"key":"Batching","val":"Defined for your workload"},{"key":"Monitoring","val":"Defined for your workload"}],features:["Scope requirements and constraints","Develop with representative inputs","Validate against agreed criteria","Plan deployment and monitoring"]},
{id:"physical-ai",tabTitle:"PHYSICAL AI & ROBOTICS",badge:"PERCEPTION TO ACTION",icon:Bot,color:"#78350f",title:"Robotics Software & System Integration",description:"Connect perception, planning, and control with simulation and operational tools. Validate behavior against hardware and environmental constraints.",stats:[{"label":"DESIGN","value":"Perception"},{"label":"BUILD","value":"Planning"},{"label":"VALIDATE","value":"Simulation"},{"label":"OPERATE","value":"Telemetry"}],specs:[{"key":"Perception","val":"Defined for your workload"},{"key":"Planning","val":"Defined for your workload"},{"key":"Simulation","val":"Defined for your workload"},{"key":"Telemetry","val":"Defined for your workload"}],features:["Scope requirements and constraints","Develop with representative inputs","Validate against agreed criteria","Plan deployment and monitoring"]},
{id:"vision-ai",tabTitle:"COMPUTER VISION",badge:"IMAGE & VIDEO UNDERSTANDING",icon:Eye,color:"#10b981",title:"Image Understanding & Video Analytics",description:"Develop image and video pipelines for classification, detection, and tracking. Evaluate models against representative cameras and operating conditions.",stats:[{"label":"DESIGN","value":"Detection"},{"label":"BUILD","value":"Tracking"},{"label":"VALIDATE","value":"Evaluation"},{"label":"OPERATE","value":"Edge AI"}],specs:[{"key":"Detection","val":"Defined for your workload"},{"key":"Tracking","val":"Defined for your workload"},{"key":"Evaluation","val":"Defined for your workload"},{"key":"Edge AI","val":"Defined for your workload"}],features:["Scope requirements and constraints","Develop with representative inputs","Validate against agreed criteria","Plan deployment and monitoring"]},
{id:"enterprise-nim",tabTitle:"CLOUD MLOPS",badge:"MODEL OPERATIONS",icon:Network,color:"#f59e0b",title:"Model Pipelines & Cloud Infrastructure",description:"Connect versioned artifacts, deployment automation, and monitoring. Define release controls and service objectives for each workload.",stats:[{"label":"DESIGN","value":"Pipelines"},{"label":"BUILD","value":"Versioning"},{"label":"VALIDATE","value":"Deployment"},{"label":"OPERATE","value":"Monitoring"}],specs:[{"key":"Pipelines","val":"Defined for your workload"},{"key":"Versioning","val":"Defined for your workload"},{"key":"Deployment","val":"Defined for your workload"},{"key":"Monitoring","val":"Defined for your workload"}],features:["Scope requirements and constraints","Develop with representative inputs","Validate against agreed criteria","Plan deployment and monitoring"]}];

export function NvidiaFeatures() {
  const [activeTab, setActiveTab] = React.useState(0);
  const current = NVIDIA_PILLARS[activeTab];
  const Icon = current.icon;

  return (
    <section className="bg-white text-text-primary pt-16 lg:pt-20 pb-24 border-b border-border relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-slate-600 mb-3">Platform capabilities</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171b20] mb-4" style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}>
            Accelerated computing. From cloud to edge.
          </h2>
          <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
            Explore the compute, vision, and robotics technologies behind our engineering services.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {NVIDIA_PILLARS.map((pillar, i) => {
            const TabIcon = pillar.icon;
            const isActive = activeTab === i;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveTab(i)}
                aria-pressed={isActive}
                className={cn(
                  "px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold tracking-wider transition-all duration-300 flex items-center gap-2.5 border cursor-pointer",
                  isActive
                    ? "bg-[#09090b] text-white border-[#09090b] shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <TabIcon 
                  className={cn("w-4 h-4", isActive ? "text-amber-400" : "text-slate-500")} 
                />
                {pillar.tabTitle}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Card Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-white border border-border shadow-[0_8px_32px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            <div className="grid lg:grid-cols-[1.1fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-border">
              {/* Left Column — Content & Features */}
              <div className="p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase mb-5"
                    style={{ backgroundColor: `${current.color}15`, color: "#78350f", border: `1px solid ${current.color}35` }}>
                    <Icon className="w-3.5 h-3.5" />
                    {current.badge}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#09090b] mb-4 leading-snug">
                    {current.title}
                  </h3>

                  <p className="text-slate-600 text-base leading-relaxed mb-8">
                    {current.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      ARCHITECTURAL CAPABILITIES
                    </h4>
                    {current.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benchmark Metrics Bar */}
                <div className="pt-6 border-t border-border">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {current.stats.map((stat, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                        <div className="text-lg sm:text-xl font-bold font-display text-[#09090b]">
                          {stat.value}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mt-0.5">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column — Live Hardware/Software Spec Console (Modern DGX Console Style) */}
              <div className="bg-[#0c0f17] p-8 sm:p-10 flex flex-col justify-between text-white">
                <div>
                  {/* Console Header */}
                  <div className="flex items-center justify-between pb-5 border-b border-[#1e293b] mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-mono text-xs text-slate-300 tracking-wider uppercase">
                        ENGINEERING WORKFLOW · EXAMPLE
                      </span>
                    </div>
                    <span className="font-mono text-xs text-amber-400">
                      NUOVX
                    </span>
                  </div>

                  {/* Architecture Specs Table */}
                  <div className="space-y-4 mb-8">
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      PLANNING CHECKLIST
                    </div>
                    {current.specs.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#151a26] border border-[#232c3f]">
                        <span className="text-xs font-mono text-slate-400">{item.key}</span>
                        <span className="text-xs font-mono font-bold text-white">{item.val}</span>
                      </div>
                    ))}
                  </div>

                  {/* Simulated Telemetry Stream */}
                  <div className="p-4 rounded-xl bg-[#151a26] border border-[#232c3f]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono text-slate-400">ILLUSTRATIVE PROGRESS</span>
                      <span className="text-[11px] font-mono text-emerald-400">SAMPLE DATA</span>
                    </div>
                    <div className="w-full bg-[#1e293b] h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-emerald-500 to-amber-500 h-full w-[84%] rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-6 border-t border-[#1e293b] mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <Terminal className="w-4 h-4 text-amber-400" />
                    <span>SCOPE DEFINED WITH YOUR TEAM</span>
                  </div>
                  <a
                    href="#operations"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 hover:text-white transition-colors"
                  >
                    View Operations
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
