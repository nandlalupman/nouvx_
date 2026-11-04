"use client";


import { motion } from "framer-motion";
import { Server, Eye, Bot, Database, Zap, Network, ArrowRight, CheckCircle } from "lucide-react";



const CASE_STUDIES = [{id:"autonomous-monitoring",number:"01",category:"OPERATIONS",title:"INFRASTRUCTURE MONITORING",description:"Connect telemetry, anomaly signals, alerts, and operator dashboards in one operational workflow.",metrics:["Telemetry","Anomaly signals","Human review"],technologies:["Telemetry","Anomaly signals","Human review"],outcomes:["Collect signals from services and infrastructure","Evaluate anomalies before automated action","Route alerts with context for investigation"],icon:Server,color:"#b45309"},
{id:"industrial-vision",number:"02",category:"COMPUTER VISION",title:"VISUAL INSPECTION WORKFLOW",description:"Use image models to flag visual patterns for inspection and review.",metrics:["Detection","Review","Edge inference"],technologies:["Detection","Review","Edge inference"],outcomes:["Prepare representative labeled images","Evaluate false alarms and missed detections","Connect model outputs to review tools"],icon:Eye,color:"#10b981"},
{id:"robotics-command",number:"03",category:"ROBOTICS",title:"ROBOTICS COMMAND INTERFACE",description:"Connect robot telemetry, control interfaces, and operator workflows.",metrics:["Perception","Planning","Telemetry"],technologies:["Perception","Planning","Telemetry"],outcomes:["Integrate sensor and state information","Test behavior in simulation and staged trials","Define operator controls and system constraints"],icon:Bot,color:"#d97706"},
{id:"predictive-infra",number:"04",category:"MACHINE LEARNING",title:"CAPACITY FORECASTING",description:"Explore forecasting and anomaly detection for infrastructure planning.",metrics:["Forecasting","Evaluation","Monitoring"],technologies:["Forecasting","Evaluation","Monitoring"],outcomes:["Establish a baseline from historical data","Compare predictions against observed outcomes","Monitor changing data patterns"],icon:Database,color:"#9a3412"},
{id:"smart-factory",number:"05",category:"NLP",title:"ENTERPRISE KNOWLEDGE WORKFLOW",description:"Connect document processing, semantic retrieval, and source-grounded summaries.",metrics:["Extraction","Retrieval","Source context"],technologies:["Extraction","Retrieval","Source context"],outcomes:["Retain permissions from source documents","Evaluate answers against source material","Include review when confidence is limited"],icon:Zap,color:"#f59e0b"},
{id:"realtime-analytics",number:"06",category:"CLOUD MLOPS",title:"MODEL DELIVERY PIPELINE",description:"Connect model evaluation, artifact versioning, deployment, and operational monitoring.",metrics:["Versioning","Deployment","Rollback"],technologies:["Versioning","Deployment","Rollback"],outcomes:["Track data and model versions","Validate releases against agreed criteria","Plan monitoring and rollback ownership"],icon:Network,color:"#78350f"}];

export function CaseStudiesSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#f8f4ee] relative overflow-hidden border-b border-[#e8dfd5]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[600px] h-[500px] bg-[radial-gradient(ellipse,rgba(217,119,6,0.06)_0%,transparent_65%)]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(180,83,9,0.04)_0%,transparent_65%)]" />
      </div>
      
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-header mb-16 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-[#fef3c7]/80 border border-[#fde68a] text-[#92400e] shadow-xs mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d97706] animate-pulse" />
            Application Patterns
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-[#1c1917] mb-4">
            ENTERPRISE APPLICATIONS,
            <br />
            <span className="bg-gradient-to-r from-[#1c1917] via-[#78350f] to-[#b45309] bg-clip-text text-transparent">
              DESIGNED AS SYSTEMS
            </span>
          </h2>
          <p className="text-[#78716c] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Illustrative engineering patterns for enterprise teams. These examples describe potential applications, not completed client projects or measured results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study, index) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <CaseStudyCard {...study} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ 
  number, 
  category, 
  title, 
  description, 
  metrics, 
  technologies, 
  outcomes, 
  icon: Icon, 
  color 
}: typeof CASE_STUDIES[0]) {

  return (
    <div className="relative group h-full">
      {/* Outer ambient glow */}
      <div
        className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${color}20, transparent 65%)` }}
      />

      <div 
        className="h-full rounded-2xl bg-white/95 border border-[#e8dfd5] shadow-[0_2px_12px_rgba(120,53,15,0.04)] group-hover:shadow-[0_16px_36px_rgba(180,83,9,0.12)] group-hover:border-[#b45309]/50 transition-all duration-300 relative overflow-hidden flex flex-col p-6"
      >
        {/* Top bar accent */}
        <div
          className="absolute top-0 left-6 right-6 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        />

        <div className="pb-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-display font-bold select-none text-[#e7dfd5]">{number}</span>
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-105" 
                style={{ backgroundColor: `${color}14`, borderColor: `${color}35` }}
              >
                <Icon className="w-6 h-6" style={{ color }} aria-hidden="true" />
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-[#f5efe6] border border-[#e8ded2] text-[#78350f] uppercase tracking-widest">
              {category}
            </span>
          </div>
          
          <h3 className="text-lg font-display font-bold text-[#1c1917] group-hover:text-[#9a3412] transition-colors line-clamp-2">
            {title}
          </h3>
        </div>
        
        <div className="pb-4 flex-1 flex flex-col">
          <p className="text-[#57534e] mb-6 leading-relaxed flex-1 text-sm font-normal">{description}</p>
          
          <div className="flex flex-wrap gap-1.5 mb-6">
            {metrics.map((metric, i) => (
              <span 
                key={i} 
                className="px-2.5 py-1 rounded-lg text-xs font-mono border transition-all duration-200"
                style={{ backgroundColor: `${color}0c`, borderColor: `${color}28`, color }}
              >
                {metric}
              </span>
            ))}
          </div>
          
          <div className="border-t border-[#e8dfd5] pt-4 mt-auto">
            <div className="mb-4">
              <h4 className="text-xs font-mono text-[#78350f] uppercase tracking-wider mb-2 flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                BUILDING BLOCKS
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {technologies.map((tech, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#faf6f0] border border-[#e8ded2] text-[#78350f]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <details className="group/details">
              <summary className="flex items-center justify-between cursor-pointer list-none py-1">
                <span className="text-sm font-semibold text-[#1c1917] group-hover/details:text-[#9a3412] transition-colors">
                  IMPLEMENTATION CONSIDERATIONS
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-open/details:rotate-90 transition-transform" />
              </summary>
              <div className="mt-3 space-y-2 pl-2 border-l-2 border-[#e8dfd5]">
                {outcomes.map((outcome, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-[#44403c]">
                    <CheckCircle className="w-4 h-4 text-[#d97706] flex-shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>
        
        <div 
          className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} 
        />
      </div>
    </div>
  );
}

export default CaseStudiesSection;