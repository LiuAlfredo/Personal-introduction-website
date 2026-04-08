'use client';

import { BentoCard } from '../BentoCard';

export function WipSection() {
  const techStack = [
    'LLM Agents',
    'Voice STT/TTS',
    'SIP/Twilio API',
    'AI Cron-Heartbeat',
    'WeChat Automation',
    'Payment/Escrow Integration',
  ];

  return (
    <BentoCard className="relative overflow-hidden flex flex-col gap-6">
        {/* 绿色的呼吸灯挂件 */}
        <div className="absolute top-6 right-6 flex items-center gap-3 bg-white/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/60 z-10">
          <span className="text-[10px] font-extrabold tracking-widest text-slate-500">STATUS: BUILDING</span>
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
          </div>
        </div>

        {/* 头部信息 */}
        <div className="pt-2">
          <h3 className="text-2xl font-bold text-slate-800 tracking-tight pr-36">
            🤖 WIP : <br className="sm:hidden" />
            <span className="text-slate-500 text-xl font-semibold sm:ml-2 block sm:inline mt-1 sm:mt-0"> AI独居老人守护系统</span>
          </h3>
          <p className="text-slate-600 mt-4 text-sm leading-relaxed max-w-2xl">
            正在研发一套基于 AI Agent 的独居老人主动式关怀系统。它通过常驻 AI 微信对话连接老人，集成三级防失联监控与应急 120 呼叫系统，重塑科技养老的安全边界。
          </p>
        </div>

        {/* 技术栈标签 */}
        <div className="flex flex-wrap gap-2">
          {techStack.map((tag) => (
            <span
              key={tag}
              className="bg-slate-100/80 backdrop-blur-sm text-slate-600 text-[11px] font-bold px-3 py-1.5 rounded-lg border border-slate-200/60 shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 当前攻坚点 */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 border border-white/60 shadow-sm flex-1 mt-2">
          <h4 className="text-xs font-extrabold text-slate-400 mb-5 tracking-widest uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Current Focus 攻坚点
          </h4>
          <ul className="space-y-5">
            <li className="flex gap-4 items-start group">
              <span className="text-xl leading-none mt-0.5 group-hover:scale-110 transition-transform">🧠</span>
              <div>
                <span className="font-bold text-slate-800 text-sm">Agent 调度集群</span>
                <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                  构建 AI Agent 集群，为每位用户生成具备长时记忆（Context）的个性化数字护工。
                </p>
              </div>
            </li>
            <li className="flex gap-4 items-start group">
              <span className="text-xl leading-none mt-0.5 group-hover:scale-110 transition-transform">🚨</span>
              <div>
                <span className="font-bold text-slate-800 text-sm">生命安全防线</span>
                <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                  研发三级防失联心跳机制，对接语音网关 API 实现异常情况自动拨打 120 调度中心，并建立与医疗接线员的动态多轮语音交互。
                </p>
              </div>
            </li>
            <li className="flex gap-4 items-start group">
              <span className="text-xl leading-none mt-0.5 group-hover:scale-110 transition-transform">🔐</span>
              <div>
                <span className="font-bold text-slate-800 text-sm">安全托管模式</span>
                <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                  设计“服务工单 + 双重生物识别”的代付安全沙箱，确保 AI 辅助生活服务（外卖/打车）的合规与资金安全。
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* 进度与预计上线 */ }
        <div className="mt-2 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Development Progress</span>
              <span className="text-2xl font-black text-slate-800">40%</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Estimated Launch</span>
              <span className="text-sm font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md border border-slate-200">2027.01.01</span>
            </div>
          </div>
          <div className="h-6 w-full bg-slate-200/50 rounded-full overflow-hidden p-0.5 border border-slate-200/30 relative">
            <div
              className="h-full rounded-full shadow-[0_0_12px_rgba(59,130,246,0.3)] transition-all duration-1000 ease-out relative overflow-hidden"
              style={{ width: '40%' }}
            >
              {/* 背景水波（波浪较低，反向移动） */}
              <div 
                className="absolute inset-0 animate-water-flow-reverse pointer-events-none" 
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 24' preserveAspectRatio='none'%3E%3Cpath d='M0 6 Q25 12 50 6 T100 6 L100 24 L0 24 Z' fill='%2360a5fa' opacity='0.6'/%3E%3C/svg%3E")`,
                  backgroundSize: '100px 100%',
                }}
              ></div>
              {/* 前景主水波（波浪较高，正向移动） */}
              <div 
                className="absolute inset-0 animate-water-flow pointer-events-none" 
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 24' preserveAspectRatio='none'%3E%3Cpath d='M0 6 Q25 0 50 6 T100 6 L100 24 L0 24 Z' fill='%233b82f6' opacity='0.9'/%3E%3C/svg%3E")`,
                  backgroundSize: '100px 100%',
                }}
              ></div>

              {/* 水面上的一些高光点缀 */}
              <div className="absolute top-0 w-full h-1 bg-gradient-to-b from-white/30 to-transparent"></div>
            </div>
          </div>
        </div>
      </BentoCard>
  );
}
