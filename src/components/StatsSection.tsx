import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Users2, ShieldCheck, Eye, Terminal, Cpu, Network } from 'lucide-react';
import { VisitorStats } from '../types';

interface StatsSectionProps {
  theme: 'dark' | 'light';
}

export default function StatsSection({ theme }: StatsSectionProps) {
  const [stats, setStats] = useState<VisitorStats>({
    localCount: 1,
    simulatedTotal: 48920,
    simulatedActiveNow: 12,
    lastVisit: 'NEW_TERMINAL',
    systemNfo: {
      os: 'Parsing...',
      browser: 'Parsing...',
      nodeId: 'NODE-00000',
    },
  });

  useEffect(() => {
    // Determine OS and Browser
    const userAgent = window.navigator.userAgent;
    let os = 'Unknown OS';
    if (userAgent.indexOf('Win') !== -1) os = 'Windows Desktop';
    else if (userAgent.indexOf('Mac') !== -1) os = 'macOS';
    else if (userAgent.indexOf('Linux') !== -1) os = 'Linux OS';
    else if (userAgent.indexOf('Android') !== -1) os = 'Android Mobile';
    else if (userAgent.indexOf('like Mac') !== -1) os = 'iOS Device';

    let browser = 'Web Browser';
    if (userAgent.indexOf('Chrome') !== -1) browser = 'Chrome';
    else if (userAgent.indexOf('Firefox') !== -1) browser = 'Firefox';
    else if (userAgent.indexOf('Safari') !== -1) browser = 'Safari';
    else if (userAgent.indexOf('Edge') !== -1) browser = 'Edge';

    // Local visitor sequence counting
    const storedCount = localStorage.getItem('hub_visitor_count');
    let currentLocalCount = 1;
    if (storedCount) {
      currentLocalCount = parseInt(storedCount, 10) + 1;
    }
    localStorage.setItem('hub_visitor_count', currentLocalCount.toString());

    // Simulated total aggregate visits
    const startNum = 54224;
    const additionalNum = currentLocalCount * 7 + Math.floor(Math.random() * 4);
    const simulatedTotal = startNum + additionalNum;

    // Simulated online hacker nodes (changing every few seconds)
    const activeNodes = Math.floor(Math.random() * 15) + 8; // 8 - 22

    // Get formatted last visit timestamp
    const now = new Date();
    const formattedLast = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

    // Create unique Node identification signature
    const randId = Math.floor(10000 + Math.random() * 90000);
    const nodeId = `NODE-RX${randId}`;

    setStats({
      localCount: currentLocalCount,
      simulatedTotal,
      simulatedActiveNow: activeNodes,
      lastVisit: formattedLast,
      systemNfo: {
        os,
        browser,
        nodeId,
      },
    });

    // Dynamic ticking simulation of active online hacker terminals
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        simulatedActiveNow: Math.max(4, prev.simulatedActiveNow + (Math.random() > 0.5 ? 1 : -1)),
        simulatedTotal: prev.simulatedTotal + (Math.random() > 0.8 ? 1 : 0),
      }));
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="my-12" id="stats-section">
      {/* Title */}
      <h3 className="text-xs font-mono uppercase tracking-widest text-[#10b981] mb-6 flex items-center gap-2">
        <Terminal className="w-4 h-4" />
        SYSTEM::NETWORK_DIAGNOSTICS
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Local Session Counter */}
        <div className="rounded-xl p-5 border border-neutral-800/80 glass-container shadow-md flex items-center gap-4 hover:border-[#10b981]/40 transition-colors">
          <div className="w-12 h-12 rounded-lg bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Eye className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-emerald-400">{stats.localCount}</div>
            <div className="text-xs font-mono text-neutral-400">YOUR SESSIONS</div>
          </div>
        </div>

        {/* Card 2: Simulated Community Hub Connections */}
        <div className="rounded-xl p-5 border border-neutral-800/80 glass-container shadow-md flex items-center gap-4 hover:border-cyan-500/40 transition-colors">
          <div className="w-12 h-12 rounded-lg bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Users2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyan-400">
              {stats.simulatedTotal.toLocaleString()}
            </div>
            <div className="text-xs font-mono text-neutral-400">TOTAL GLOBAL VISITS</div>
          </div>
        </div>

        {/* Card 3: Connected Nodes */}
        <div className="rounded-xl p-5 border border-neutral-800/80 glass-container shadow-md flex items-center gap-4 hover:border-rose-500/40 transition-colors">
          <div className="w-12 h-12 rounded-lg bg-rose-950/40 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <Network className="w-6 h-6 text-rose-400" />
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-rose-400 flex items-center gap-1.5">
              {stats.simulatedActiveNow}
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
            </div>
            <div className="text-xs font-mono text-neutral-400">ACTIVE CLIENT NODES</div>
          </div>
        </div>
      </div>

      {/* Dynamic Terminal telemetry stream log */}
      <div className="mt-6 rounded-xl border border-neutral-800/90 bg-neutral-950/90 p-4 font-mono text-[11px] leading-relaxed text-zinc-400/95 shadow-lg relative overflow-hidden">
        {/* Glow indicator */}
        <div className="absolute top-0 left-0 w-1.5 h-full bg-[#10b981]" />

        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-neutral-900 pb-2.5 mb-2.5 text-[10px] uppercase text-zinc-500">
          <span className="flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5" />
            Active Node Telemetry
          </span>
          <span>Status: Secure Node Synced</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
          <div>
            <span className="text-[#10b981]">➜ LOCAL_CLIENT_ID:</span> {stats.systemNfo.nodeId}
          </div>
          <div>
            <span className="text-cyan-400">➜ BROWSER_CORE:</span> {stats.systemNfo.browser}
          </div>
          <div>
            <span className="text-purple-400">➜ CLIENT_OS:</span> {stats.systemNfo.os}
          </div>
          <div>
            <span className="text-rose-400">➜ NODE_SYNC_TIME:</span> {stats.lastVisit} UTC
          </div>
        </div>
      </div>
    </div>
  );
}
