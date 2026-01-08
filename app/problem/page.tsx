'use client';

import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  DollarSign, 
  Activity, 
  Search, 
  ZapOff,
  Clock,
  ArrowRight,
  TrendingDown,
  EyeOff,
  Microscope,
  Thermometer,
  Vibrate,
  ListChecks,
  AlertOctagon
} from 'lucide-react';
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import MatrixBackground from "@/components/ui/MatrixBackground";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProblemPage() {
  return (
    <div className="relative flex flex-col gap-0 min-h-screen overflow-x-hidden">
      <MatrixBackground />
      
      {/* PAGE TITLE & FRAMING */}
      <Section className="relative pt-24 pb-12 md:pt-32 md:pb-16 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-medium uppercase tracking-wider mb-6">
            <AlertTriangle className="w-3 h-3" />
            Problem Statement
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            The Invisible Risk in Critical Infrastructure
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light mb-8">
            Why most data center failures are detected too late — and why existing tools cannot see them coming.
          </p>
          <div className="max-w-3xl mx-auto p-6 border-l-2 border-zinc-700 bg-zinc-900/30 text-left">
            <p className="text-zinc-400 leading-relaxed">
              Modern data centers rely on dense optical interconnects as their physical backbone. While higher bandwidth and density enable cloud-scale computing, they also amplify a hidden vulnerability: gradual physical degradation of fiber links that remains invisible until failure occurs.
            </p>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 1 — ECONOMIC IMPACT */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-red-500"></span>
              <span className="text-red-400 font-mono text-sm uppercase tracking-wider">Economic Impact</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              When Failure Happens, the Cost Is Immediate
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Industry studies show that even brief unplanned outages can cause cascading operational and financial damage. As workloads become more latency-sensitive and interdependent, recovery time directly translates into lost revenue, SLA penalties, and reputational harm. <span className="text-zinc-600 text-xs align-super">[1]</span>
            </p>
            
            <div className="flex flex-col gap-4 mt-8">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-zinc-500 mt-1" />
                <div>
                  <div className="text-white font-medium">Prolonged Downtime</div>
                  <div className="text-sm text-zinc-500">Average outage duration often exceeds 90 minutes [1]</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-zinc-500 mt-1" />
                <div>
                  <div className="text-white font-medium">Rising Complexity</div>
                  <div className="text-sm text-zinc-500">Outage frequency and cost continue to rise with infrastructure density [2]</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Card className="w-full max-w-md bg-zinc-950 border-zinc-800 p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-red-500/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-red-500/10 transition-colors duration-700"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <DollarSign className="w-12 h-12 text-red-500 mb-4" />
                <div className="text-5xl md:text-6xl font-mono font-bold text-white mb-2 tracking-tighter">
                  ≈$9,000
                </div>
                <div className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-6">Per Minute</div>
                <div className="w-full h-px bg-zinc-800 mb-6"></div>
                <p className="text-zinc-400">
                  Average cost of unplanned data center downtime
                </p>
              </div>
            </Card>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 2 — THE TECHNICAL ROOT CAUSE */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-emerald-500"></span>
            <span className="text-emerald-400 font-mono text-sm uppercase tracking-wider">Root Cause</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Failure Is Rarely Sudden — Degradation Is
          </h2>
          
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-12">
            <p className="text-xl text-white font-medium mb-6">
              Most optical link failures are not caused by abrupt breaks, but by slow, continuous physical degradation.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              Optical fibers degrade over time due to a combination of mechanical, thermal, and environmental stressors. These effects accumulate gradually, reducing signal margin long before a link crosses the failure threshold.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                icon: Microscope, 
                title: "Micro-bending", 
                desc: "Signal loss from cable stress and tight routing" 
              },
              { 
                icon: AlertOctagon, 
                title: "Contamination", 
                desc: "Connector dust and surface wear accumulation" 
              },
              { 
                icon: Thermometer, 
                title: "Thermal Drift", 
                desc: "Temperature fluctuations affecting optical alignment" 
              },
              { 
                icon: Vibrate, 
                title: "Vibration", 
                desc: "Mechanical disturbance in dense server racks" 
              }
            ].map((mech, i) => (
              <Card key={i} className="flex items-start gap-4 hover:border-zinc-600 transition-colors">
                <div className="mt-1 p-2 bg-zinc-800 rounded-lg text-zinc-400">
                  <mech.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">{mech.title}</h3>
                  <p className="text-sm text-zinc-400">{mech.desc}</p>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center">
             <p className="text-sm text-zinc-500 italic">
               Reference: Degradation mechanisms affecting optical reliability <span className="text-zinc-600">[3]</span>
             </p>
          </div>

          <div className="mt-12 p-6 border-l-2 border-emerald-500 bg-emerald-900/10">
            <p className="text-emerald-200 font-medium">
              Key Insight: These mechanisms do not cause immediate outages. Instead, they manifest as subtle, continuous changes in physical-layer behavior — changes that are technically measurable but operationally ignored.
            </p>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 3 — WHY CURRENT TOOLS FAIL */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-orange-500"></span>
              <span className="text-orange-400 font-mono text-sm uppercase tracking-wider">Current State</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why Existing Monitoring Is Fundamentally Reactive
            </h2>
            
            <div className="space-y-6">
              <p className="text-zinc-400 leading-relaxed">
                Today’s fiber monitoring relies primarily on periodic manual OTDR scans, post-failure diagnostics, and binary link status indicators (up/down).
              </p>
              <p className="text-zinc-400 leading-relaxed">
                These tools are designed to locate faults <span className="text-white font-semibold">after service degradation has already occurred</span>. They treat fiber links as static components rather than evolving physical systems.
              </p>
              
              <div className="p-4 bg-orange-900/10 border border-orange-900/30 rounded-lg">
                <p className="text-orange-200 text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  By the time OTDR scans are triggered, the operational impact has already occurred.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 flex items-center justify-between opacity-50">
              <div className="flex items-center gap-4">
                <Search className="w-6 h-6 text-zinc-500" />
                <span className="text-zinc-400 font-mono">Reactive Diagnostics</span>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-600" />
              <span className="text-zinc-500 font-mono text-right">Post-mortem<br/>visibility</span>
            </div>
            
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 flex items-center justify-between border-l-4 border-l-red-500">
              <div className="flex items-center gap-4">
                <Activity className="w-6 h-6 text-red-500" />
                <span className="text-white font-mono font-bold">Continuous Degradation</span>
              </div>
              <div className="flex items-center gap-2 text-red-400 font-mono text-right">
                <EyeOff className="w-5 h-5" />
                <span>Remains<br/>unobserved</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 4 — THE OBSERVABILITY GAP */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-block mb-4">
            <span className="text-zinc-500 font-mono text-sm uppercase tracking-wider">The Gap</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            The Missing Layer:<br/>Continuous Physical Observability
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            Modern data centers have advanced monitoring for compute, network traffic, and application performance — yet the physical layer of optical interconnects remains largely unobserved during normal operation.
          </p>
          <p className="text-zinc-500 leading-relaxed mb-12">
            As link density increases, a single degraded fiber can silently erode system-level reliability, creating latent risk across multiple services.
          </p>
          
          <div className="inline-block px-8 py-4 border border-zinc-700 rounded-full bg-zinc-900">
            <span className="text-white font-medium tracking-wide">
              What cannot be continuously observed cannot be predicted.
            </span>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 5 — DEFINING THE IDEAL REQUIREMENTS */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-t border-zinc-800">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-8 h-[1px] bg-blue-500"></span>
            <span className="text-blue-400 font-mono text-sm uppercase tracking-wider">Solution Requirements</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            What an Effective Solution Must Do
          </h2>
          <p className="text-zinc-400 mb-12">
            If fiber degradation is a continuous physical process, then an effective solution must satisfy the following fundamental constraints:
          </p>

          <div className="grid gap-4">
            {[
              "Degradation must be observed as a continuous time-based process, not as isolated events.",
              "Monitoring must operate without interrupting live traffic or altering network topology.",
              "Multiple physical signals must be considered together; no single metric is sufficient.",
              "Changes must be interpreted as trends, not single-point measurements.",
              "Observations must translate into actionable operational decisions, not raw data alone."
            ].map((req, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-950/50">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 font-mono text-sm font-bold border border-zinc-700">
                  {i + 1}
                </div>
                <p className="text-zinc-300 pt-1">{req}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center border-t border-zinc-800 pt-12">
            <p className="text-lg text-zinc-400 mb-8">
              These constraints define the problem space — and expose why existing tools fall short.
              <br />
              They also set the foundation for a fundamentally different approach.
            </p>
            <Button href="/product" variant="primary">
              See The Solution <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </Section>

      {/* REFERENCES (FOOTER) */}
      <Section className="relative z-10 py-12 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">References</h3>
          <div className="space-y-3 text-[10px] md:text-xs text-zinc-600 font-mono">
            <p>[1] Ponemon Institute. Cost of Data Center Outages. Sponsored by Vertiv, 2016. <a href="https://www.vertiv.com/en-us/about/news-and-insights/articles/white-papers/cost-of-data-center-outages/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 underline">Link</a></p>
            <p>[2] Uptime Institute. Annual Outage Analysis. <a href="https://uptimeinstitute.com/resources/research-and-reports" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 underline">Link</a></p>
            <p>[3] Cisco Systems. Understanding Optical Fiber Reliability and Degradation Mechanisms. <a href="https://www.cisco.com/c/en/us/solutions/data-center-virtualization/data-center.html" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 underline">Link</a></p>
          </div>
        </div>
      </Section>
    </div>
  );
}
