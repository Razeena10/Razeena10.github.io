import { motion } from 'framer-motion'

/**
 * Reusable section heading with gradient accent line
 * @param {string} label  - small uppercase label above title
 * @param {string} title  - main heading (can include <span> for gradient)
 * @param {string} subtitle - optional paragraph below
 */
export default function SectionHeader({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      {label && (
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-blue-400 mb-3 px-4 py-1.5 rounded-full"
          style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)' }}>
          {label}
        </span>
      )}

      <h2 className="section-title gradient-text">{title}</h2>

      {/* Decorative accent line */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-500" />
        <div className="w-2 h-2 rounded-full bg-purple-500" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-500" />
      </div>

      {subtitle && (
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
