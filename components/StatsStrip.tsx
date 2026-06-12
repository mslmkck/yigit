"use client";

import { stats } from "@/data/siteContent";
import { motion } from "framer-motion";

export default function StatsStrip() {
  return (
    <section className="bg-navy pb-12 text-white">
      <div className="container-wide">
        <div className="grid border border-white/10 bg-white/[0.045] md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              className="border-b border-white/10 p-7 md:border-b-0 md:border-r last:md:border-r-0"
            >
              <p className="font-heading text-4xl font-semibold text-gold-soft md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/60">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
