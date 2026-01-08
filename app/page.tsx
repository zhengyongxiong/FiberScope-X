'use client';

import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Activity, 
  Zap, 
  Search, 
  Server, 
  Cpu, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MousePointerClick
} from 'lucide-react';
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ImageSlot from "@/components/ui/ImageSlot";
import MatrixBackground from "@/components/ui/MatrixBackground";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative flex flex-col gap-0 min-h-screen overflow-x-hidden">
      <MatrixBackground />
      
      {/* 1. HERO SECTION */}
      <Section className="relative pt-24 pb-12 md:pt-32 md:pb-24 z-10">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            <motion.div variants={item} className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                AxonGuard
              </h1>
              <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light">
                Continuously monitors fiber physical-layer health and predicts degradation risk — before errors cascade into outages.
              </p>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap gap-3">
              <Badge className="bg-emerald-950/30 border-emerald-800 text-emerald-300">
                <Activity className="w-3 h-3 mr-2" />
                Non-intrusive 1% optical tap
              </Badge>
              <Badge className="bg-emerald-950/30 border-emerald-800 text-emerald-300">
                <TrendingUp className="w-3 h-3 mr-2" />
                Trend-based risk scoring
              </Badge>
              <Badge className="bg-emerald-950/30 border-emerald-800 text-emerald-300">
                <Cpu className="w-3 h-3 mr-2" />
                Custom PCB prototype validated
              </Badge>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap gap-4">
              <Button href="#product" onClick={() => scrollToSection('product')} variant="primary" className="shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                View Product
              </Button>
              <Button href="#validation" onClick={() => scrollToSection('validation')} variant="secondary">
                See Validation
              </Button>
            </motion.div>
          </div>

          {/* Right Column - Hero Screenshot */}
          <motion.div variants={item} className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-900 shadow-[0_0_50px_rgba(16,185,129,0.1)] group">
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-zinc-800">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-medium text-emerald-400">LIVE</span>
              </div>
              
              <div className="aspect-[16/10] relative">
                <ImageSlot
                  src="/images/dashboard.png"
                  alt="Live Monitoring Dashboard"
                  fill
                  placeholderTitle="public/images/dashboard.png"
                  placeholderText="Screenshot of the real monitoring dashboard showing time-series trends."
                  priority
                />
              </div>
              
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-12">
                <div className="text-white font-medium">Live Monitoring Dashboard</div>
                <div className="text-sm text-zinc-400">Real-time anomaly detection & health scoring</div>
              </div>
            </div>
            
            {/* Decorative elements behind */}
            <div className="absolute -inset-4 bg-emerald-500/10 rounded-[2rem] blur-2xl -z-10" />
          </motion.div>
        </motion.div>
      </Section>

      {/* 2. KEY VALUE STRIP */}
      <Section className="py-8 border-y border-zinc-800 bg-zinc-900/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="text-2xl font-bold text-white">4-port HW BOM: $50</div>
            <div className="text-sm text-zinc-500">Cost-effective scale</div>
          </div>
          <div className="flex flex-col items-center text-center border-t md:border-t-0 md:border-l border-zinc-800 pt-4 md:pt-0">
            <div className="text-2xl font-bold text-white">Real-time Trends</div>
            <div className="text-sm text-zinc-500">Dashboard + Alerts</div>
          </div>
          <div className="flex flex-col items-center text-center border-t md:border-t-0 md:border-l border-zinc-800 pt-4 md:pt-0">
            <div className="text-2xl font-bold text-white">Validated</div>
            <div className="text-sm text-zinc-500">Bench + Simulation</div>
          </div>
        </div>
      </Section>

      {/* PROBLEM SECTION */}
      <Section id="problem" className="relative z-10 bg-zinc-900/40 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Critical Infrastructure at Risk</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="flex flex-col gap-4"
          >
            {/* Card 1 */}
            <motion.div variants={item}>
              <Card className="border-l-4 border-l-red-500 hover:bg-zinc-900 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl font-mono font-bold text-red-400">≈ $9,000 / min</div>
                    <div className="text-lg font-semibold text-white mt-1">Unplanned downtime cost</div>
                  </div>
                  <span className="text-zinc-600 text-sm font-mono">[1]</span>
                </div>
              </Card>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={item}>
              <Card className="hover:bg-zinc-900 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xl font-bold text-white mb-2">Degradation is the common failure mode</div>
                    <div className="text-zinc-400">
                      Micro-bend, contamination, thermal drift, vibration
                    </div>
                  </div>
                  <span className="text-zinc-600 text-sm font-mono">[3]</span>
                </div>
              </Card>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={item}>
              <Card className="hover:bg-zinc-900 transition-colors">
                <div className="text-xl font-bold text-white mb-2">Reactive OTDR scans → Continuous telemetry</div>
                <div className="text-zinc-400">
                  Modern density requires early warning, not post-mortems.
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl">
              <ImageSlot
                src="/images/ops-alert.png"
                alt="Operations Alert"
                fill
                placeholderTitle="public/images/ops-alert.png"
                placeholderText="Visual of a critical alert triggered before service failure."
              />
              <div className="absolute top-4 left-4 bg-red-500/10 border border-red-500/50 text-red-400 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-3 h-3" />
                Critical Alert
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* PRODUCT OVERVIEW */}
      <Section id="product" className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-3xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How AxonGuard Works</h2>
          <p className="text-xl text-zinc-400">
            AxonGuard turns the fiber link from a binary ‘up/down’ object into a continuously observed physical system.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {[
            { 
              icon: Activity, 
              title: "1% Tap (Passive)", 
              desc: "Non-intrusive monitoring without traffic disruption" 
            },
            { 
              icon: Server, 
              title: "Multi-physics sensing", 
              desc: "Optical power & noise + temperature + vibration telemetry" 
            },
            { 
              icon: TrendingUp, 
              title: "Time-series modeling", 
              desc: "Detects trends, shifts, and anomalies over time" 
            },
            { 
              icon: ShieldCheck, 
              title: "Actionable ops", 
              desc: "Risk score calculation & recommended maintenance" 
            }
          ].map((step, idx) => (
            <motion.div key={idx} variants={item}>
              <Card className="h-full bg-zinc-900/50 border-zinc-800 hover:border-emerald-500/50 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-emerald-900/30 transition-colors">
                  <step.icon className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Architecture Diagram */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl border border-zinc-800 bg-zinc-950 p-2 md:p-8"
        >
          <div className="aspect-[21/9] relative bg-zinc-900/50 rounded-xl overflow-hidden">
             <ImageSlot
                src="/images/architecture.png"
                alt="System Architecture"
                fill
                imageClassName="object-contain p-4"
                placeholderTitle="public/images/architecture.png"
                placeholderText="Fiber Link → 1% Tap → AxonGuard Hardware → Edge Processing → Dashboard"
              />
          </div>
        </motion.div>
      </Section>

      {/* VALIDATION PREVIEW */}
      <Section id="validation" className="relative z-10 bg-zinc-900/40 backdrop-blur-sm">
        <div className="flex flex-col gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end gap-6"
          >
             <div>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Built & Measured</h2>
               <div className="flex flex-wrap gap-2 mt-4">
                 {['Schematics', 'PCB Prototype', 'Controlled Test Setup', 'Real Time-Series Trends'].map((chip, i) => (
                   <span key={i} className="inline-flex items-center rounded-full border border-emerald-900 bg-emerald-950/30 px-3 py-1 text-xs font-medium text-emerald-400">
                     <CheckCircle2 className="w-3 h-3 mr-1.5" />
                     {chip}
                   </span>
                 ))}
               </div>
             </div>
          </motion.div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* PCB Image */}
            <motion.div variants={item} className="group">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mb-3">
                <ImageSlot 
                  src="/images/pcb.jpg" 
                  alt="Custom PCB prototype" 
                  fill 
                  className="group-hover:scale-105 transition-transform duration-500"
                  placeholderTitle="public/images/pcb.jpg"
                  placeholderText="Custom PCB prototype — hardware implementation"
                />
              </div>
              <div className="font-semibold text-white">Custom PCB prototype</div>
              <div className="text-sm text-zinc-500">Hardware implementation</div>
            </motion.div>

            {/* Testbench Image */}
            <motion.div variants={item} className="group">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mb-3">
                <ImageSlot 
                  src="/images/testbench.png" 
                  alt="Optical test bench" 
                  fill 
                  className="group-hover:scale-105 transition-transform duration-500"
                  placeholderTitle="public/images/testbench.png"
                  placeholderText="Optical test bench — controlled validation environment"
                />
              </div>
              <div className="font-semibold text-white">Optical test bench</div>
              <div className="text-sm text-zinc-500">Controlled validation environment</div>
            </motion.div>

            {/* Dashboard Image */}
            <motion.div variants={item} className="group">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mb-3">
                <ImageSlot 
                  src="/images/dashboard.png" 
                  alt="Live dashboard" 
                  fill 
                  className="group-hover:scale-105 transition-transform duration-500"
                  placeholderTitle="public/images/dashboard.png"
                  placeholderText="Live dashboard — real-time data visualization"
                />
              </div>
              <div className="font-semibold text-white">Live dashboard</div>
              <div className="text-sm text-zinc-500">Real-time data visualization</div>
            </motion.div>
          </motion.div>

          {/* Next Milestone */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-xl border border-dashed border-zinc-700 bg-zinc-900/30 p-6 flex items-start gap-4"
          >
            <div className="rounded-full bg-blue-500/10 p-2 text-blue-400 mt-1">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-blue-100 uppercase tracking-wide mb-1">Next Milestone</h4>
              <p className="text-zinc-300">
                Pilot deployment in a small data center to collect long-horizon telemetry and validate early-warning lead time.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* OPERATIONAL VALUE */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Operational Value</h2>
          
          <div className="grid grid-cols-2 border border-zinc-800 rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-zinc-900/80 p-6 border-b border-zinc-800">
              <div className="font-mono text-zinc-500 text-sm mb-2">Legacy Approach</div>
              <div className="text-xl font-bold text-zinc-300">Reactive Response</div>
            </div>
            <div className="bg-emerald-950/20 p-6 border-b border-zinc-800 border-l border-zinc-800">
              <div className="font-mono text-emerald-500 text-sm mb-2">With AxonGuard</div>
              <div className="text-xl font-bold text-white">Continuous Monitoring</div>
            </div>

            {/* Rows */}
            <div className="bg-zinc-950 p-6 border-b border-zinc-800 text-zinc-400">
              Manual OTDR Scans
            </div>
            <div className="bg-zinc-950 p-6 border-b border-zinc-800 border-l border-zinc-800 text-white font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-500" /> Early Warning System
            </div>

            <div className="bg-zinc-950 p-6 border-b border-zinc-800 text-zinc-400">
              Wide search radius
            </div>
            <div className="bg-zinc-950 p-6 border-b border-zinc-800 border-l border-zinc-800 text-white font-medium flex items-center gap-2">
              <MousePointerClick className="w-4 h-4 text-emerald-500" /> Targeted Maintenance
            </div>

            <div className="bg-zinc-950 p-6 text-zinc-400">
              High MTTR
            </div>
            <div className="bg-zinc-950 p-6 border-l border-zinc-800 text-white font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-500" /> Traceable History
            </div>
          </div>
        </motion.div>
      </Section>

      {/* SDG & BRAND FOOTER */}
      <Section id="sdg" className="relative z-10 pt-24 pb-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-12"
        >
          {/* SDG Badges */}
          <div className="flex gap-6 justify-center">
             <div className="w-32 h-32 relative rounded-2xl bg-[#fd6925] flex flex-col items-center justify-center text-white shadow-lg hover:scale-105 transition-transform overflow-hidden group">
               <ImageSlot
                 src="/images/sdg-9.png"
                 alt="SDG 9"
                 fill
                 className="object-cover z-0"
                 placeholderTitle="SDG 9"
                 placeholderText="Industry, Innovation & Infrastructure"
               />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
               <div className="absolute bottom-2 left-2 right-2 text-center z-20">
                  <span className="text-xs font-bold leading-tight drop-shadow-md">Industry, Innovation</span>
               </div>
             </div>
             <div className="w-32 h-32 relative rounded-2xl bg-[#bf8b2e] flex flex-col items-center justify-center text-white shadow-lg hover:scale-105 transition-transform overflow-hidden group">
               <ImageSlot
                 src="/images/sdg-12.png"
                 alt="SDG 12"
                 fill
                 className="object-cover z-0"
                 placeholderTitle="SDG 12"
                 placeholderText="Responsible Consumption"
               />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
               <div className="absolute bottom-2 left-2 right-2 text-center z-20">
                  <span className="text-xs font-bold leading-tight drop-shadow-md">Responsible Consumption</span>
               </div>
             </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent">
            Predict before failure.
          </h2>
        </motion.div>
      </Section>

      {/* Footer References */}
      <Section id="resources" className="relative z-10 py-12 border-t border-zinc-900 bg-zinc-950">
        <div className="flex flex-col gap-8">
          <div className="text-[10px] md:text-xs text-zinc-600 space-y-2 font-mono">
            <p>[1] Ponemon Institute. Cost of Data Center Outages. Sponsored by Vertiv, 2016.</p>
            <p>[2] Uptime Institute. Annual Outage Analysis.</p>
            <p>[3] Cisco Systems. Optical Fiber Reliability & Degradation Resources.</p>
          </div>
          
          <div className="text-center text-zinc-700 text-xs">
            © 2026 AxonGuard. Private demo site for judging review.
          </div>
        </div>
      </Section>
    </div>
  );
}
