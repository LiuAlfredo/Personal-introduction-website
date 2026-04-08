'use client';

import { BentoCard } from '../BentoCard';

export function AboutSection() {
  return (
    <BentoCard id="about">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">关于我的旅程 (About Me)</h2>
      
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
          （已上线 TestFlight），并基于{' '}
          <span className="bg-orange-100/60 text-orange-800 px-2 py-0.5 rounded-md font-semibold">Kotlin</span>{' '}
          开发了{' '}
          <span className="bg-emerald-100/60 text-emerald-800 px-2 py-0.5 rounded-md font-semibold">Android</span>{' '}
          版本。
        </p>

        <p>
          而在更硬核的底层，我为基于{' '}
          <span className="bg-teal-100/60 text-teal-800 px-2 py-0.5 rounded-md font-semibold">nRF 芯片</span>{' '}
          的嵌入式设备开发了专属的{' '}
          <span className="bg-sky-100/60 text-sky-800 px-2 py-0.5 rounded-md font-semibold">标定与调优软件</span>。工程师可以通过 J-Link 调试器直连设备，安全、直观地进行{' '}
          <span className="bg-purple-100/60 text-purple-800 px-2 py-0.5 rounded-md font-semibold">ROM/RAM 读写</span>，从而精准打磨车辆的起步质感、行驶逻辑与动力反馈。
        </p>

        <p className="pt-2 font-medium text-slate-800">
          我始终享受的，是技术从纸面理论到落地成真的全过程，是用代码打通虚拟与现实的边界，把技术能力转化为可感知的{' '}
          <span className="bg-rose-100/60 text-rose-800 px-2 py-0.5 rounded-md font-semibold">产品质感</span>{' '}
          的那份纯粹的创造快乐。🪄
        </p>
      </div>
    </BentoCard>
  );
}
