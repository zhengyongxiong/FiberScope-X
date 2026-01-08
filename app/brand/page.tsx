'use client';

import { motion } from 'framer-motion';
import { 
  Target, 
  BrainCircuit, 
  ShieldCheck, 
  Users,
  Compass,
  Lightbulb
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

export default function BrandPage() {
  return (
    <div className="relative flex flex-col gap-0 min-h-screen overflow-x-hidden">
      <MatrixBackground />
      
      {/* SECTION 1 — Brand Introduction (Hero) */}
      <Section className="relative pt-24 pb-12 md:pt-32 md:pb-16 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-wider mb-6">
            <ShieldCheck className="w-3 h-3" />
            Brand Philosophy
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            AxonGuard
          </h1>
          <p className="text-xl md:text-2xl text-emerald-400 font-medium mb-8">
            Physical Layer Risk Intelligence for the Age of AI Infrastructure
          </p>
          <div className="max-w-2xl mx-auto">
            <p className="text-zinc-400 leading-relaxed text-lg">
              AxonGuard is built on the belief that reliability at scale begins at the physical layer. As compute systems grow denser and more interconnected, invisible physical degradation becomes a dominant source of risk. AxonGuard exists to make those risks visible, measurable, and manageable.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto mt-12 relative aspect-[21/9] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950"
        >
          <ImageSlot
            src="/images/brand-hero.png"
            alt="AxonGuard Brand Concept"
            fill
            placeholderTitle="public/images/brand-hero.png"
            placeholderText="AxonGuard brand concept — infrastructure-level intelligence"
          />
          <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-500 text-center">
            AxonGuard brand concept — infrastructure-level intelligence
          </div>
        </motion.div>
      </Section>

      {/* SECTION 2 — Brand Mission */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-emerald-500" />
              <span className="text-emerald-400 font-mono text-sm uppercase tracking-wider">Our Mission</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              To transform invisible physical-layer risk into actionable operational intelligence.
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center h-full"
          >
            <p className="text-zinc-400 leading-relaxed text-lg border-l-2 border-emerald-500/30 pl-6">
              We believe that modern compute infrastructure requires a new class of visibility — one that operates below the network and system layers. AxonGuard is designed to serve as a persistent physical-layer sensing and intelligence layer for data centers.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 3 — Brand Philosophy (Engineering Principles) */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Philosophy</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Every design decision behind AxonGuard is guided by a small set of principles derived from first principles of physics and systems engineering.
            </p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[
              "Physical degradation is continuous, not discrete",
              "Signals precede failures",
              "Monitoring must be non-intrusive",
              "Insight matters more than raw data",
              "Systems must be designed for long-term operation"
            ].map((principle, i) => (
              <motion.div key={i} variants={item}>
                <Card className="h-full p-6 flex flex-col justify-center items-center text-center bg-zinc-900/50 border-zinc-800 hover:border-emerald-500/30 transition-colors">
                  <Compass className="w-6 h-6 text-emerald-500 mb-3 opacity-50" />
                  <p className="text-zinc-300 font-medium">{principle}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* SECTION 4 — Why the Name “AxonGuard” */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow-2xl">
              <ImageSlot
                src="/images/logo-mark.png"
                alt="AxonGuard Logo"
                fill
                imageClassName="object-contain p-8"
                placeholderTitle="public/images/logo-mark.png"
                placeholderText="AxonGuard logo and mark"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-500" />
              <span className="text-yellow-500/80 font-mono text-sm uppercase tracking-wider">Origin Story</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Why AxonGuard</h2>
            <div className="space-y-6 text-zinc-400 leading-relaxed">
              <p>
                The name AxonGuard combines two ideas. <span className="text-white font-medium">'Axon'</span> refers to the fundamental transmission pathways in biological nervous systems, emphasizing signal propagation and connectivity.
              </p>
              <p>
                <span className="text-white font-medium">'Guard'</span> reflects the system’s role in continuously protecting infrastructure by detecting risk before failure.
              </p>
              <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800">
                <p className="text-emerald-400 font-medium">
                  Together, AxonGuard represents a protective intelligence layer for the nervous system of modern compute infrastructure.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 5 — Team Story */}
      <Section className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium uppercase tracking-wider mb-6">
              <Users className="w-3 h-3" />
              FiberScope-X Team
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">The Team Behind AxonGuard</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              FiberScope-X is a small, focused team formed around a shared belief: that the reliability of AI infrastructure depends on understanding its physical foundations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 bg-zinc-900/30 border-zinc-800 hover:bg-zinc-900/50 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-xl font-bold text-white">
                  ZY
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Zhihuan Yang</h3>
                  <div className="text-xs text-zinc-500 uppercase tracking-wide">Product Strategy & System Design</div>
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Leads overall product vision, system-level design decisions, and customer-facing strategy. Focused on translating physical-layer insight into operational and business value.
              </p>
            </Card>

            <Card className="p-8 bg-zinc-900/30 border-zinc-800 hover:bg-zinc-900/50 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-xl font-bold text-white">
                  MH
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Michael Huang</h3>
                  <div className="text-xs text-zinc-500 uppercase tracking-wide">Hardware & Signal Processing</div>
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Leads hardware architecture, sensor integration, signal processing, and modeling of physical degradation patterns.
              </p>
            </Card>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 6 — Brand Values in Practice */}
      <Section className="relative z-10 pt-24 pb-24 border-t border-zinc-900 bg-zinc-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="mb-8">
            <BrainCircuit className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Engineering with Purpose
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed">
              AxonGuard is not designed as a one-off product, but as a long-term infrastructure capability. The brand reflects a commitment to durability, transparency, and engineering rigor — values that are increasingly critical as global compute infrastructure scales.
            </p>
          </div>
          
          <div className="inline-block px-8 py-4 border border-zinc-800 bg-zinc-900 rounded-full">
            <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Predict before failure.
            </span>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
