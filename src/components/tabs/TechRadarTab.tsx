import { MonitorSmartphone, Server, Cpu, CloudLightning } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

export default function TechRadarTab() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item: any = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.2 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10 w-full max-w-5xl mx-auto"
    >
      
      {/* Card 1: Frontend & Mobile */}
      <motion.div variants={item} className="bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-6 md:p-8 hover:bg-white/60 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-blue-100/80 text-blue-600 rounded-xl shadow-sm">
            <MonitorSmartphone className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">Frontend & Mobile</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-sky-100/60 text-sky-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">React Next.js</span>
          <span className="px-4 py-2 bg-cyan-100/60 text-cyan-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">Tailwind CSS</span>
          <span className="px-4 py-2 bg-indigo-100/60 text-indigo-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">SwiftUI (iOS)</span>
          <span className="px-4 py-2 bg-emerald-100/60 text-emerald-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">Kotlin (Android)</span>
          <span className="px-4 py-2 bg-green-100/60 text-green-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">PySide (Desktop)</span>
        </div>
      </motion.div>

      {/* Card 2: Backend & Arch */}
      <motion.div variants={item} className="bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-6 md:p-8 hover:bg-white/60 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-orange-100/80 text-orange-600 rounded-xl shadow-sm">
            <Server className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">Backend & Arch</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-yellow-100/60 text-yellow-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">Python Core</span>
          <span className="px-4 py-2 bg-amber-100/60 text-amber-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">Java / Spring Boot</span>
          <span className="px-4 py-2 bg-red-100/60 text-red-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">RESTful API Design</span>
          <span className="px-4 py-2 bg-rose-100/60 text-rose-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">PostgreSQL</span>
          <span className="px-4 py-2 bg-fuchsia-100/60 text-fuchsia-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">Redis Cache</span>
        </div>
      </motion.div>

      {/* Card 3: Hardware & Embedded (Geek highlight) */}
      <motion.div variants={item} className="relative overflow-hidden bg-gradient-to-br from-indigo-50/80 via-white/40 to-purple-50/80 backdrop-blur-xl border border-white/80 shadow-sm rounded-3xl p-6 md:p-8 hover:shadow-md transition-all duration-300 group">
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-400/20 transition-all duration-700"></div>
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="p-2.5 bg-indigo-100/90 text-indigo-700 rounded-xl shadow-[0_0_15px_rgba(79,70,229,0.3)]">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">Hardware & Bare-Metal</h3>
        </div>
        <div className="flex flex-wrap gap-3 relative z-10">
          <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full font-bold text-sm shadow-sm border border-indigo-200 transition-transform hover:scale-105 hover:shadow-md hover:bg-indigo-200 cursor-default">Bluetooth LE / GATT</span>
          <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-bold text-sm shadow-sm border border-purple-200 transition-transform hover:scale-105 hover:shadow-md hover:bg-purple-200 cursor-default">nRF / Nordic Chips</span>
          <span className="px-4 py-2 bg-violet-100 text-violet-800 rounded-full font-bold text-sm shadow-sm border border-violet-200 transition-transform hover:scale-105 hover:shadow-md hover:bg-violet-200 cursor-default">J-Link Debugger</span>
          <span className="px-4 py-2 bg-slate-800 text-slate-100 rounded-full font-bold text-sm shadow-md border border-slate-700 transition-transform hover:scale-105 hover:shadow-lg hover:bg-slate-900 cursor-default">ROM / RAM Mem Hacks</span>
        </div>
      </motion.div>

      {/* Card 4: AI & Cloud */}
      <motion.div variants={item} className="bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-6 md:p-8 hover:bg-white/60 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-emerald-100/80 text-emerald-600 rounded-xl shadow-sm">
            <CloudLightning className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">AI & Cloud Comms</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-teal-100/60 text-teal-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">LLM Agents (LangChain)</span>
          <span className="px-4 py-2 bg-emerald-100/60 text-emerald-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">STT/TTS Stream Arch</span>
          <span className="px-4 py-2 bg-green-100/60 text-green-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">SIP / Twilio Comms</span>
          <span className="px-4 py-2 bg-lime-100/60 text-lime-800 rounded-full font-bold text-sm shadow-sm border border-white transition-transform hover:scale-105 hover:shadow-md cursor-default">Cron / Background Jobs</span>
        </div>
      </motion.div>

    </motion.div>
  );
}
