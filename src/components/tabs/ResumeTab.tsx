import { Download, Mail, Globe, Phone, Briefcase, Code, User, Zap } from 'lucide-react';

export default function ResumeTab() {
  return (
    <div className="w-full pb-10">
      
      {/* 现代极简大外壳: 模拟优质质感的 A4 纸 */}
      <div className="bg-white rounded-2xl shadow-sm max-w-4xl mx-auto p-8 md:p-12 text-slate-800 relative border border-slate-200/60">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-slate-100 pb-8 mb-8 gap-6 md:gap-0">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">LIU ZHENG</h1>
            <h2 className="text-xl font-bold tracking-widest text-slate-500 uppercase">Senior Full Stack & Embedded Engineer</h2>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-3 text-sm font-medium text-slate-600">
            {/* 核心功能: 本地 PDF 一键下载按钮 */}
            <a 
              href="/LiuZheng_Resume.pdf" 
              download="LiuZheng_Resume.pdf" 
              className="bg-gradient-to-r from-slate-800 to-slate-700 text-white px-6 py-2.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 font-bold mb-2"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
            
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-400" /> <span>your.email@example.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-400" /> <span>+86 123 4567 8900</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" /> <span>github.com/your-profile</span>
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <section className="mb-10">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
            <User className="w-5 h-5 text-slate-700" />
            <h3 className="text-lg font-black text-slate-700 uppercase tracking-widest">Summary</h3>
          </div>
          <p className="text-slate-600 leading-relaxed text-justify text-[15px]">
            Passionate transboundary engineer bridging cloud architecture, mobile development, and bare-metal embedded systems. Proven track record in designing scalable LLM Agents architectures, executing full-stack IoT systems for factory automation, and performing delicate ROM/RAM memory optimization via J-Link on nRF chips. A problem-solver dedicated to translating cutting-edge tech onto palpable physical products.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="mb-10">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
            <Briefcase className="w-5 h-5 text-slate-700" />
            <h3 className="text-lg font-black text-slate-700 uppercase tracking-widest">Experience</h3>
          </div>
          
          <div className="space-y-8 pl-1 md:pl-2">
            {/* Job 1 */}
            <div>
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-1">
                <h4 className="text-lg font-bold text-slate-900">OpenClaw AI 适老化系统</h4>
                <span className="text-sm font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded-md">2023 - Present</span>
              </div>
              <div className="text-md font-semibold text-emerald-600 mb-3 uppercase tracking-wider text-sm">AI Systems Architect</div>
              <ul className="list-disc list-outside ml-4 text-slate-600 leading-relaxed space-y-1.5 marker:text-emerald-300 text-[15px]">
                <li>Architected a robust Elder-Care AI system bridging software and physical domains using <strong>LLM Agent</strong> for real-time scenario analysis.</li>
                <li>Integrated <strong>SIP 通讯</strong> and Twilio API architecture to automatically schedule and place low-latency protective voice calls upon incident detection.</li>
                <li>Designed high-concurrency event-driven dispatch services using <strong>Cron 调度</strong> to handle multi-modal sensory inputs from smart homes.</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div>
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-1">
                <h4 className="text-lg font-bold text-slate-900">本田儿童电动自行车</h4>
                <span className="text-sm font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded-md">2021 - 2023</span>
              </div>
              <div className="text-md font-semibold text-blue-600 mb-3 uppercase tracking-wider text-sm">Full Stack & Low-Level Engineer</div>
              <ul className="list-disc list-outside ml-4 text-slate-600 leading-relaxed space-y-1.5 marker:text-blue-300 text-[15px]">
                <li>Led cross-platform implementation of Honda smart mobility tracking interface natively via <strong>SwiftUI App</strong> and Kotlin Android architectures.</li>
                <li>Engineered direct memory patching solutions using J-Link SWD protocols to securely perform <strong>nRF芯片 ROM/RAM 读写</strong> for motor torque optimizations.</li>
                <li>Developed internal proprietary calibration tools to assist hardware QA engineers in tuning throttle feedback loops and GATT profiles.</li>
              </ul>
            </div>

            {/* Job 3 */}
            <div>
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-1">
                <h4 className="text-lg font-bold text-slate-900">全自动蓝牙检查系统</h4>
                <span className="text-sm font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded-md">2019 - 2021</span>
              </div>
              <div className="text-md font-semibold text-indigo-600 mb-3 uppercase tracking-wider text-sm">Full Stack Developer</div>
              <ul className="list-disc list-outside ml-4 text-slate-600 leading-relaxed space-y-1.5 marker:text-indigo-300 text-[15px]">
                <li>Built factory-grade Bluetooth terminal testing stations utilizing <strong>Python</strong> data structures and <strong>PySide</strong> UX UI frameworks.</li>
                <li>Deployed robust backend infrastructure to ensure real-time QA data synchronization through deep <strong>数据库通讯 (Database Comms)</strong> linking with PostgreSQL engines.</li>
                <li>Decreased hardware factory checkout latency by 40% natively on Windows production floor PCs using optimized multi-threading tests.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section>
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-4">
            <Code className="w-5 h-5 text-slate-700" />
            <h3 className="text-lg font-black text-slate-700 uppercase tracking-widest">Skills</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-7 gap-x-8 text-slate-700 leading-relaxed pl-1 md:pl-2 pt-2">
            <div>
              <span className="font-bold text-slate-800 block mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" /> Programming Languages
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-md text-sm font-semibold border border-amber-100/50 shadow-sm">Python</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm font-semibold border border-blue-100/50 shadow-sm">Java / Kotlin</span>
                <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-md text-sm font-semibold border border-sky-100/50 shadow-sm">TypeScript</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-md text-sm font-semibold border border-rose-100/50 shadow-sm">Swift</span>
              </div>
            </div>
            
            <div>
              <span className="font-bold text-slate-800 block mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-500" /> Frameworks & Tools
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-md text-sm font-semibold border border-indigo-100/50 shadow-sm">React / Next.js</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-md text-sm font-semibold border border-purple-100/50 shadow-sm">SwiftUI</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-md text-sm font-semibold border border-teal-100/50 shadow-sm">PySide</span>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-md text-sm font-semibold border border-emerald-100/50 shadow-sm">Spring Boot</span>
              </div>
            </div>

            <div>
              <span className="font-bold text-slate-800 block mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-slate-500" /> Hardware & Embedded
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-md text-sm font-semibold border border-slate-200/60 shadow-sm">nRF52 Cortex-M</span>
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-md text-sm font-semibold border border-slate-200/60 shadow-sm">ROM / RAM Patching</span>
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-md text-sm font-semibold border border-slate-200/60 shadow-sm">J-Link Debugger</span>
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-md text-sm font-semibold border border-slate-200/60 shadow-sm">BLE / GATT</span>
              </div>
            </div>

            <div>
              <span className="font-bold text-slate-800 block mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-500" /> AI & Telephony
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-md text-sm font-semibold border border-cyan-100/50 shadow-sm">LLM Agents</span>
                <span className="px-3 py-1 bg-fuchsia-50 text-fuchsia-700 rounded-md text-sm font-semibold border border-fuchsia-100/50 shadow-sm">SIP Comms</span>
                <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-md text-sm font-semibold border border-orange-100/50 shadow-sm">Twilio Webhooks</span>
              </div>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
}
