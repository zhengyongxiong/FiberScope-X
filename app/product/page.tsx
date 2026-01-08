'use client';

import { motion } from 'framer-motion';
import { 
  Cpu, 
  Activity, 
  Layers, 
  Network, 
  Zap, 
  Database,
  MonitorCheck
} from 'lucide-react';
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import ImageSlot from "@/components/ui/ImageSlot";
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

export default function ProductPage() {
  return (
    <div className="relative flex flex-col gap-0 min-h-screen overflow-x-hidden">
      <MatrixBackground />
      
      {/* SECTION 1 — Product Overview (Hero Section) */}
      <Section className="relative pt-24 pb-12 md:pt-32 md:pb-16 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              AxonGuard — Physical Layer Risk Intelligence for Optical Interconnects
            </h1>
            <p className="text-lg text-zinc-300 leading-relaxed font-light">
              AxonGuard is an intelligent system designed to continuously monitor the physical health of optical fiber links in data centers and predict degradation risks before failures occur. It operates non-invasively at the physical layer, transforming subtle optical and environmental signals into actionable operational insight.
            </p>
          </div>
          
          <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
            <ImageSlot
              src="/images/product-hero.png"
              alt="Conceptual view of continuous physical-layer monitoring"
              fill
              placeholderTitle="public/images/product-hero.png"
              placeholderText="Conceptual view of continuous physical-layer monitoring"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-400 text-center">
              Conceptual view of continuous physical-layer monitoring
            </div>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 2 — First-Principles Design Philosophy */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Designed from First Principles</h2>
          <p className="text-zinc-400 leading-relaxed mb-8">
            AxonGuard is built on the understanding that optical link failures are not discrete events, but the result of continuous physical degradation processes. Any effective monitoring system must therefore observe these processes directly, continuously, and without interfering with live traffic.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Degradation is continuous, not binary",
              "Physical signals precede failures",
              "Monitoring must be non-intrusive",
              "Multiple physical dimensions must be observed together",
              "Outputs must translate into operational decisions"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-zinc-950/50 border border-zinc-800 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-zinc-300 text-sm">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* SECTION 3 — System Architecture (Core of the Page) */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
        >
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">System Architecture</h2>
              <p className="text-zinc-400">
                AxonGuard adopts a three-layer architecture that enables long-term deployment and scalable operation in real data center environments.
              </p>
            </div>

            <div className="space-y-6">
              <div className="pl-4 border-l-2 border-emerald-500/30">
                <h3 className="text-lg font-bold text-white mb-2">Sensing Layer</h3>
                <p className="text-sm text-zinc-400">
                  Non-intrusive optical tapping extracts a fixed fraction of light from live fiber links. Optical power, noise characteristics, temperature, and vibration are continuously captured at the port level.
                </p>
              </div>
              
              <div className="pl-4 border-l-2 border-emerald-500/30">
                <h3 className="text-lg font-bold text-white mb-2">Edge Processing Layer</h3>
                <p className="text-sm text-zinc-400">
                  Raw signals are conditioned, synchronized, and pre-processed at the edge to ensure stability, noise control, and time alignment.
                </p>
              </div>
              
              <div className="pl-4 border-l-2 border-emerald-500/30">
                <h3 className="text-lg font-bold text-white mb-2">Analytics & Prediction Layer</h3>
                <p className="text-sm text-zinc-400">
                  Time-series models analyze trends, correlations, and deviations to generate degradation indicators and risk scores.
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
            <ImageSlot
              src="/images/architecture.png"
              alt="System Architecture Diagram"
              fill
              imageClassName="object-contain p-8"
              placeholderTitle="public/images/architecture.png"
              placeholderText="Three-layer system architecture: sensing, edge processing, analytics"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-400 text-center">
              Three-layer system architecture: sensing, edge processing, analytics
            </div>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 4 — Non-Intrusive Optical Monitoring */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Non-Intrusive Optical Monitoring</h2>
            <p className="text-zinc-400 leading-relaxed mb-8">
              AxonGuard uses passive optical splitting to extract a fixed fraction of the optical signal from active fiber links. This design ensures that monitoring does not introduce additional insertion loss or alter existing network configurations.
            </p>
            
            <div className="flex flex-col gap-3">
              {[
                "No traffic interruption",
                "No topology change",
                "Suitable for long-term deployment"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-500">
                    <Network className="w-4 h-4" />
                  </div>
                  <span className="text-zinc-300 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950"
          >
            <ImageSlot
              src="/images/optical-tap.png"
              alt="Passive Optical Tapping"
              fill
              placeholderTitle="public/images/optical-tap.png"
              placeholderText="Passive optical tapping without service disruption"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-400 text-center">
              Passive optical tapping without service disruption
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 5 — Multi-Physical Signal Fusion */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Multi-Physical Signal Fusion</h2>
          <p className="text-zinc-400 max-w-2xl">
            Instead of relying on a single metric, AxonGuard observes multiple physical dimensions simultaneously.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-4"
          >
            {[
              { icon: Zap, text: "Optical power and photoelectric response" },
              { icon: Activity, text: "Transient noise and reflection characteristics" },
              { icon: Layers, text: "Temperature-induced drift" },
              { icon: Database, text: "Vibration and micro-mechanical stress patterns" }
            ].map((sig, i) => (
              <Card key={i} className="flex items-center gap-4 p-4 border-zinc-800 bg-zinc-900/50">
                <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400">
                  <sig.icon className="w-5 h-5" />
                </div>
                <span className="text-zinc-300 text-sm font-medium">{sig.text}</span>
              </Card>
            ))}
            
            <p className="text-emerald-400 text-sm font-medium mt-4 pl-1 border-l-2 border-emerald-500">
              Together, these signals form a continuous fiber health time series rather than isolated measurements.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square md:aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950"
          >
            <ImageSlot
              src="/images/signal-fusion.png"
              alt="Signal Fusion"
              fill
              placeholderTitle="public/images/signal-fusion.png"
              placeholderText="Unified physical-layer time series representation"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-400 text-center">
              Unified physical-layer time series representation
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 6 — Hardware Implementation (Proof of Execution) */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-3xl"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Hardware Implementation</h2>
          <p className="text-zinc-400 leading-relaxed">
            The system has been realized through custom-designed and manufactured PCB modules integrating optical, analog, environmental sensing, and control components. These modules operate as independent monitoring units suitable for real-world deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mb-3">
              <ImageSlot
                src="/images/pcb.jpg"
                alt="PCB Prototype"
                fill
                className="group-hover:scale-105 transition-transform duration-500"
                placeholderTitle="public/images/pcb.jpg"
                placeholderText="Custom monitoring PCB prototype"
              />
            </div>
            <div className="text-sm font-medium text-zinc-300">Custom monitoring PCB prototype</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mb-3">
              <ImageSlot
                src="/images/testbench.png"
                alt="Test Bench"
                fill
                className="group-hover:scale-105 transition-transform duration-500"
                placeholderTitle="public/images/testbench.png" // Using .png as per previous renaming
                placeholderText="Controlled experimental test setup"
              />
            </div>
            <div className="text-sm font-medium text-zinc-300">Controlled experimental test setup</div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 7 — Software & Monitoring Interface */}
      <Section className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Monitoring Software & Visualization</h2>
            <p className="text-zinc-400 leading-relaxed mb-8">
              A web-based monitoring platform presents port-level health states, time-series trends, and degradation indicators. Alerts can be acknowledged, tracked, and linked to maintenance actions.
            </p>
            
            <div className="grid grid-cols-1 gap-3">
              {[
                "Port-level health visualization",
                "Trend-based risk indicators",
                "Alert acknowledgment and logging",
                "Historical health traceability"
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <MonitorCheck className="w-4 h-4 text-emerald-500" />
                  <span className="text-zinc-300 text-sm">{feat}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl"
          >
            <ImageSlot
              src="/images/dashboard.png"
              alt="Dashboard"
              fill
              placeholderTitle="public/images/dashboard.png"
              placeholderText="Operational dashboard showing fiber health trends"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-400 text-center">
              Operational dashboard showing fiber health trends
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 8 — From Data to Decisions */}
      <Section className="relative z-10 pt-24 pb-24 border-t border-zinc-900 bg-zinc-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            From Physical Signals to Operational Decisions
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed mb-12">
            By transforming continuous physical-layer telemetry into predictive risk indicators, AxonGuard shifts fiber operations from reactive troubleshooting to proactive maintenance.
          </p>
          
          <div className="inline-block px-8 py-4 border border-emerald-900/30 bg-emerald-900/10 rounded-full">
            <span className="text-2xl md:text-3xl font-bold text-emerald-400 tracking-tight">
              Predict degradation before failure.
            </span>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
