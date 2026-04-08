import { ArrowRight } from 'lucide-react';

export default function HomeTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
      
      {/* 1. 关于我 Bento Box - 从之前 AboutSection 提取的高亮内容 */}
      <div className="col-span-1 md:col-span-2 bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-8 hover:bg-white/60 transition-all duration-300">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-6 drop-shadow-sm">Hello, I&apos;m Liu Zheng! 👋</h2>
        
        <div className="space-y-5 text-slate-700 leading-relaxed text-lg">
          <p>
            我的技术旅程始于对系统架构的探索。早期深耕于{' '}
            <span className="bg-amber-100/60 text-amber-800 px-2 py-0.5 rounded-md font-semibold">Java 全栈开发</span>{' '}
            与{' '}
            <span className="bg-emerald-100/60 text-emerald-800 px-2 py-0.5 rounded-md font-semibold">Python 自动化测试</span>，这为我打下了坚实的工程化底盘。
          </p>
          
          <p>
            很快，我的热情延伸到了软硬件交互的领域。我独立主导开发了一套{' '}
            <span className="bg-indigo-100/60 text-indigo-800 px-2 py-0.5 rounded-md font-semibold">全自动蓝牙检查系统</span>，使用{' '}
            <span className="bg-blue-100/60 text-blue-800 px-2 py-0.5 rounded-md font-semibold">Python & PySide</span>{' '}
            构建了直观的 UI 界面，打通了从硬件通讯到底层数据库的完整数据链路。
          </p>

          <p>
            近年来，我深度参与了{' '}
            <span className="bg-red-100/60 text-red-800 px-2 py-0.5 rounded-md font-semibold">本田 (Honda) 儿童电动自行车</span>{' '}
            的研发闭环。在移动端，我使用{' '}
            <span className="bg-cyan-100/60 text-cyan-800 px-2 py-0.5 rounded-md font-semibold">SwiftUI</span>{' '}
            打造了流线型的{' '}
            <span className="bg-indigo-100/60 text-indigo-800 px-2 py-0.5 rounded-md font-semibold">iOS App</span>
            ，并基于 Kotlin 开发了 Android 版本。
          </p>

          <p>
            而在更硬核的底层，我为基于{' '}
            <span className="bg-teal-100/60 text-teal-800 px-2 py-0.5 rounded-md font-semibold">nRF 芯片</span>{' '}
            的嵌入式设备开发了专属的调优软件。工程师可以通过 J-Link 调试器直连设备，安全、直观地进行{' '}
            <span className="bg-purple-100/60 text-purple-800 px-2 py-0.5 rounded-md font-semibold">ROM/RAM 读写</span>，从而精准打磨车辆的动力反馈。
          </p>
        </div>
      </div>

      {/* 2. WIP 抢眼的正在研发卡片: OpenClaw AI */}
      <div className="col-span-1 md:col-span-2 relative group overflow-hidden bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl p-8">
        {/* 动态背景修饰 */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Currently Building (WIP)</span>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">OpenClaw AI 适老化守护系统</h3>
            <p className="text-slate-600 mb-4 max-w-xl text-sm leading-relaxed">
              基于 LLM Agent 架构搭建的智能守护网。集成实时场景感知与 Twilio/SIP 物理通讯调度，致力于打破老年人数字鸿沟。
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100 shadow-sm">LLM Agent</span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100 shadow-sm">SIP 语音调度</span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100 shadow-sm">硬件联动</span>
            </div>
          </div>
          
          <button className="hidden md:flex items-center justify-center p-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl transition-colors shadow-lg group-hover:shadow-xl group-hover:-translate-y-1 duration-300">
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
      
    </div>
  );
}
