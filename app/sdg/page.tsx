'use client';

import { motion } from 'framer-motion';
import { 
  Leaf, 
  Recycle, 
  Factory, 
  TrendingUp, 
  Zap,
  Globe2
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

export default function SdgPage() {
  return (
    <div className="relative flex flex-col gap-0 min-h-screen overflow-x-hidden">
      <MatrixBackground />
      
      {/* SECTION 1 — Sustainability Overview */}
      <Section className="relative pt-24 pb-12 md:pt-32 md:pb-16 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-wider mb-6">
            <Leaf className="w-3 h-3" />
            Sustainability by Design
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Sustainability by Infrastructure Design
          </h1>
          <div className="max-w-3xl mx-auto">
            <p className="text-zinc-400 leading-relaxed text-lg mb-8">
              Digital infrastructure underpins modern society — from AI systems and cloud services to healthcare, transportation, and education. As compute density increases, so does energy consumption, material usage, and operational risk. AxonGuard addresses sustainability not through offsets or downstream mitigation, but by improving the efficiency and reliability of infrastructure at its physical foundation.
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
            src="/images/sdg-overview.png"
            alt="Reliable infrastructure as a foundation for sustainable digital growth"
            fill
            placeholderTitle="public/images/sdg-overview.png"
            placeholderText="Reliable infrastructure as a foundation for sustainable digital growth"
          />
          <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-500 text-center">
            Reliable infrastructure as a foundation for sustainable digital growth
          </div>
        </motion.div>
      </Section>

      {/* SECTION 2 — SDG 9: Industry, Innovation and Infrastructure */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#fd6925] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                9
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Industry, Innovation and Infrastructure</h2>
                <p className="text-sm text-zinc-400">Build resilient infrastructure, promote inclusive and sustainable industrialization, and foster innovation.</p>
              </div>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mt-4">
              <ImageSlot
                src="/images/sdg-9.png"
                alt="SDG 9"
                fill
                imageClassName="object-contain p-8"
                placeholderTitle="public/images/sdg-9.png"
                placeholderText="SDG 9 — Resilient digital infrastructure"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center h-full pt-4 lg:pt-0"
          >
            <h3 className="text-xl font-bold text-white mb-4">Engineering Resilience</h3>
            <p className="text-zinc-400 leading-relaxed mb-8">
              AxonGuard directly strengthens infrastructure resilience by introducing continuous physical-layer monitoring into data center operations. By detecting optical degradation before failure, the system reduces unplanned outages, improves service reliability, and supports the stable operation of high-density AI and cloud infrastructure.
            </p>

            <div className="space-y-4">
              {[
                "Improves resilience of critical digital infrastructure",
                "Enables predictive maintenance instead of reactive repair",
                "Supports innovation in AI-scale computing environments"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-full bg-[#fd6925]/10 text-[#fd6925]">
                    <Factory className="w-4 h-4" />
                  </div>
                  <span className="text-zinc-300 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 3 — SDG 12: Responsible Consumption and Production */}
      <Section className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center h-full order-2 lg:order-1 pt-4 lg:pt-0"
          >
            <h3 className="text-xl font-bold text-white mb-4">Optimizing Resources</h3>
            <p className="text-zinc-400 leading-relaxed mb-8">
              Unplanned failures in data centers lead to wasted energy, premature hardware replacement, and inefficient maintenance practices. AxonGuard reduces unnecessary resource consumption by enabling targeted intervention, extending the usable life of optical components, and minimizing redundant inspections.
            </p>

            <div className="space-y-4">
              {[
                "Reduces waste caused by avoidable hardware replacement",
                "Improves energy efficiency by preventing failure-induced inefficiencies",
                "Encourages data-driven maintenance instead of over-provisioning"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-full bg-[#bf8b2e]/10 text-[#bf8b2e]">
                    <Recycle className="w-4 h-4" />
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
            className="flex flex-col gap-6 order-1 lg:order-2"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#bf8b2e] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                12
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Responsible Consumption and Production</h2>
                <p className="text-sm text-zinc-400">Ensure sustainable consumption and production patterns.</p>
              </div>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mt-4">
              <ImageSlot
                src="/images/sdg-12.png"
                alt="SDG 12"
                fill
                imageClassName="object-contain p-8"
                placeholderTitle="public/images/sdg-12.png"
                placeholderText="SDG 12 — Efficient use of infrastructure resources"
              />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 4 — Engineering-Driven Sustainability */}
      <Section className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border-y border-zinc-800">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="mb-8">
            <Zap className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Sustainability Through Engineering, Not Assumptions
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed">
              AxonGuard embodies a first-principles approach to sustainability. Rather than adding complexity or overhead, it introduces visibility at the physical layer, allowing operators to make precise, informed decisions. This reduces waste, improves efficiency, and aligns infrastructure growth with long-term sustainability goals.
            </p>
          </div>
          
          <div className="inline-block px-8 py-4 border border-zinc-800 bg-zinc-900 rounded-full">
            <span className="text-xl md:text-2xl font-medium text-emerald-400 tracking-tight">
              "Efficiency gained through insight is the most scalable form of sustainability."
            </span>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 5 — Scalable Global Impact */}
      <Section className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Globe2 className="w-5 h-5 text-blue-500" />
              <span className="text-blue-400 font-mono text-sm uppercase tracking-wider">Global Scale</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Scalable Global Impact</h2>
            <p className="text-zinc-400 leading-relaxed text-lg">
              As AI infrastructure expands globally, even small efficiency gains per data center can translate into significant reductions in energy use, material waste, and operational disruption at scale. AxonGuard is designed to integrate into existing infrastructure, making its sustainability impact cumulative rather than isolated.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950"
          >
            <ImageSlot
              src="/images/sdg-scale.png"
              alt="Scalable Impact"
              fill
              placeholderTitle="public/images/sdg-scale.png"
              placeholderText="Scaling sustainability through infrastructure intelligence"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-xs text-zinc-500 text-center">
              Scaling sustainability through infrastructure intelligence
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 6 — Closing Statement */}
      <Section className="relative z-10 pt-24 pb-24 border-t border-zinc-900 bg-zinc-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-2xl md:text-3xl font-bold text-white leading-tight">
            By making physical-layer risk visible and manageable, AxonGuard supports a future where digital infrastructure grows not only more powerful, but more responsible.
          </p>
        </motion.div>
      </Section>
    </div>
  );
}
