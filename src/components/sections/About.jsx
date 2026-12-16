import { motion } from 'framer-motion'
import { FolderOpen, Code2, Briefcase, Trophy, MapPin, GraduationCap, Cpu, Brain } from 'lucide-react'
import { stats } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const iconMap = { FolderOpen, Code2, Briefcase, Trophy }

const interests = [
  { icon: Code2,        label: 'Software Development', color: 'blue'   },
  { icon: Brain,        label: 'AI / Machine Learning', color: 'purple' },
  { icon: Cpu,          label: 'Front-End Development', color: 'cyan'   },
  { icon: FolderOpen,   label: 'Data Analytics',        color: 'green'  },
]

const colorMap = {
  blue:   { bg: 'rgba(59,130,246,0.1)',   border: 'rgba(59,130,246,0.25)',   text: '#60a5fa' },
  purple: { bg: 'rgba(139,92,246,0.1)',   border: 'rgba(139,92,246,0.25)',   text: '#a78bfa' },
  cyan:   { bg: 'rgba(34,211,238,0.1)',   border: 'rgba(34,211,238,0.25)',   text: '#22d3ee' },
  green:  { bg: 'rgba(34,197,94,0.1)',    border: 'rgba(34,197,94,0.25)',    text: '#4ade80' },
  yellow: { bg: 'rgba(234,179,8,0.1)',    border: 'rgba(234,179,8,0.25)',    text: '#facc15' },
  pink:   { bg: 'rgba(236,72,153,0.1)',   border: 'rgba(236,72,153,0.25)',   text: '#f472b6' },
}

export default function About() {
  return (
    <section id="about" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #0a0f1e 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="About Me"
          title="Who I Am"
          subtitle="A passionate Computer Science student with a knack for building elegant digital solutions."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left – Bio card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass rounded-2xl p-8 gradient-border"
          >
            {/* Avatar placeholder */}
            <div className="flex items-center gap-5 mb-7">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white"
                  style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>
                  R
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-dark-900" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">MD Razeena Nishad</h3>
                <p className="text-slate-400 text-sm">SDE · Front-End Dev · AI Enthusiast</p>
                <div className="flex items-center gap-1 mt-1 text-slate-500 text-xs">
                  <MapPin size={12} className="text-blue-400" />
                  Hyderabad, India
                </div>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed mb-5">
              I'm a B.Tech Computer Science & Information Technology student at MLR Institute of Technology
              with a CGPA of <span className="text-blue-400 font-semibold">8.82</span>. I'm an
              <span className="text-purple-400 font-semibold"> AI & Automation Developer</span> passionate
              about building intelligent applications and reliable software systems.
            </p>
            <p className="text-slate-400 leading-relaxed mb-7">
              I build and evaluate AI agents, explore Responsible AI and fairness, work on MLOps workflows,
              and develop full-stack products. Currently learning AWS and cloud technologies — always
              building, always improving.
            </p>

            {/* Education badge */}
            <div className="flex items-start gap-3 p-4 rounded-xl mb-6"
              style={{ background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.2)' }}>
              <GraduationCap size={20} className="text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-white text-sm font-semibold">B.Tech – CS &amp; IT</p>
                <p className="text-slate-400 text-xs">MLR Institute of Technology · CGPA 8.82 · 2022–2026</p>
              </div>
            </div>

            {/* Interests */}
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Interests</p>
              <div className="flex flex-wrap gap-2">
                {interests.map(({ icon: Icon, label, color }) => {
                  const c = colorMap[color]
                  return (
                    <span key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
                      <Icon size={12} />
                      {label}
                    </span>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right – Stats + code snippet */}
          <div className="flex flex-col gap-6">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = iconMap[stat.icon]
                const gradients = [
                  'from-blue-600 to-blue-400',
                  'from-purple-600 to-purple-400',
                  'from-cyan-600 to-cyan-400',
                  'from-yellow-500 to-orange-400',
                ]
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ scale: 1.04, y: -3 }}
                    className="glass-hover rounded-2xl p-6 text-center cursor-default"
                  >
                    <div className={`w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center bg-gradient-to-br ${gradients[i]}`}>
                      {Icon && <Icon size={20} className="text-white" />}
                    </div>
                    <p className={`text-3xl font-black gradient-text mb-1`}>{stat.value}</p>
                    <p className="text-slate-400 text-xs font-medium">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Code snippet card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Header bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5"
                style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-slate-500 text-xs ml-2 font-mono">razeena.py</span>
              </div>
              <pre className="p-5 text-xs font-mono leading-relaxed text-slate-300 overflow-x-auto">
                <span className="text-purple-400">class</span>{' '}
                <span className="text-cyan-400">RazeenaNishad</span>
                <span className="text-white">:</span>{'\n'}
                {'  '}<span className="text-slate-500"># AI & Automation Developer</span>{'\n\n'}
                {'  '}<span className="text-blue-400">skills</span>{' = [\n'}
                {'    '}<span className="text-green-400">"Python"</span>{', '}
                <span className="text-green-400">"MLflow"</span>{', '}
                <span className="text-green-400">"Kubeflow"</span>{',\n'}
                {'    '}<span className="text-green-400">"React"</span>{', '}
                <span className="text-green-400">"Next.js"</span>{', '}
                <span className="text-green-400">"Gymnasium"</span>
                {'\n  ]\n\n'}
                {'  '}<span className="text-blue-400">current_focus</span>{' = [\n'}
                {'    '}<span className="text-green-400">"AI Agent Development"</span>{',\n'}
                {'    '}<span className="text-green-400">"MLOps & Model Deployment"</span>{',\n'}
                {'    '}<span className="text-green-400">"Responsible AI"</span>
                {'\n  ]\n\n'}
                {'  '}<span className="text-blue-400">cgpa</span>{' = '}
                <span className="text-yellow-400">8.82</span>{'\n'}
                {'  '}<span className="text-blue-400">github</span>{' = '}
                <span className="text-green-400">"@Razeena10"</span>{'\n\n'}
                {'  '}<span className="text-purple-400">def</span>{' '}
                <span className="text-cyan-400">build</span>
                <span className="text-white">(self, idea):</span>{'\n'}
                {'    '}<span className="text-purple-400">return</span>{' '}
                <span className="text-green-400">"Intelligent System ✨"</span>
              </pre>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
