import { Briefcase, Command, Cpu } from 'lucide-react';

export default function ExperienceTab() {
  const experiences = [
    {
      id: 1,
      year: '2023 - Present',
      title: 'AI与适老系统架构师',
      company: 'OpenClaw',
      icon: <Command className="w-5 h-5 text-emerald-500" />,
      color: 'bg-emerald-500',
      description: '主导底层软硬件融合方案，结合 LLM Agent 实现智能化场景分析，并深度集成 Twilio / SIP 生态实现跨维度的自动物理通讯调度。',
    },
    {
      id: 2,
      year: '2021 - 2023',
      title: '全栈与底层调校工程师',
      company: '本田儿童电动自行车辆组',
      icon: <Cpu className="w-5 h-5 text-blue-500" />,
      color: 'bg-blue-500',
      description: '负责智能通信单元全栈链路搭建，通过 J-Link 协议直接对 nRF 芯片 ROM/RAM 进行状态读写，并带领跨端团队完成配套的 SwiftUI 与 Android 应用交互架构整合。',
    },
    {
      id: 3,
      year: '2019 - 2021',
      title: '全栈开发工程师',
      company: '工业物联网',
      icon: <Briefcase className="w-5 h-5 text-indigo-500" />,
      color: 'bg-indigo-500',
      description: '构建工厂核心自动化质检链路。独立开发基于 Python / PySide 的工业级蓝牙终端自动化检查机，配合基于 Java 体系的高可用云端业务中心，达成产品溯源闭环。',
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto pb-10">
      
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Timeline & Experience</h2>
        <p className="text-slate-500 mt-2 text-sm font-medium uppercase tracking-widest">A journey from high-level cloud to bare-metal ROMs</p>
      </div>

      <div className="relative">
        {/* 中心发光渐变垂直线 */}
        <div className="absolute left-[15px] md:left-1/3 top-2 bottom-0 w-[2px] bg-gradient-to-b from-emerald-400 via-blue-400 to-indigo-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.3)] opacity-70 rounded-full"></div>

        <div className="space-y-12 relative">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative flex flex-col md:flex-row group items-start">
              
              {/* 左侧：时间与Title (桌面端) */}
              <div className="md:w-1/3 flex flex-col md:pr-14 md:text-right mb-4 md:mb-0 relative py-2 pl-12 md:pl-0">
                <span className="text-lg font-black text-slate-800">{exp.year}</span>
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">{exp.title}</span>
              </div>

              {/* 时间轴发光节点 */}
              <div className="absolute left-[8px] md:left-[calc(33.333333%-7px)] top-3 md:top-4 flex items-center justify-center">
                <span className={`absolute inline-flex h-8 w-8 rounded-full opacity-30 group-hover:animate-ping ${exp.color}`}></span>
                <span className={`relative inline-flex h-[16px] w-[16px] rounded-full border-4 border-white shadow-md ${exp.color} transition-transform duration-300 group-hover:scale-125`}></span>
              </div>

              {/* 右侧：毛玻璃 Bento 卡片 */}
              <div className="md:w-2/3 md:pl-10 pl-12 w-full">
                <div className="bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-6 md:p-8 hover:bg-white/70 transition-all duration-300 group-hover:-translate-y-1">
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 border border-white/80 bg-white/50 rounded-xl shadow-sm flex-shrink-0">
                      {exp.icon}
                    </div>
                    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-slate-500">
                      @ {exp.company}
                    </h3>
                  </div>
                  
                  <p className="text-slate-600 leading-relaxed text-[15px]">
                    {exp.description}
                  </p>
                  
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
