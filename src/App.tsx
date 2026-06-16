import { useState, useEffect } from 'react';
import { Channel } from './types';

// Custom components
import CyberParticles from './components/CyberParticles';
import ChannelCard from './components/ChannelCard';

// Path references to generated image assets 
const cyberKittyLogo = '/src/assets/images/cyber_kitty_hub_1781604804856.jpg';
const cyberScamLogo = '/src/assets/images/cyber_scam_alerts_1781604824005.jpg';
const termuxLogo = '/src/assets/images/termux_elite_tools_1781604844959.jpg';

export default function App() {
  const [theme] = useState<'dark' | 'light'>('dark');

  // Static channel list matching the three official communities
  const channels: Channel[] = [
    {
      id: 'cyber-kitty-hub',
      name: 'Cyber Kitty Hub',
      platform: 'WhatsApp Community',
      logo: cyberKittyLogo,
      stats: 'WhatsApp Community',
      accentColor: 'purple',
      tags: ['Cybersecurity', 'Guides', 'Support', 'Discussion'],
      description: 'Cybersecurity discussions, resources, tools, learning guides, and community support.',
      joinUrl: 'https://chat.whatsapp.com/J1WzQ8YGSs9Fistkd0lw26'
    },
    {
      id: 'cyber-scam-alerts',
      name: 'CYBER SCAM ALERTS',
      platform: 'WhatsApp Channel',
      logo: cyberScamLogo,
      stats: 'WhatsApp Channel',
      accentColor: 'red',
      tags: ['Anti-Fraud', 'Warnings', 'Alerts', 'ScamAware'],
      description: 'Latest scam alerts, cybersecurity warnings, fraud awareness, and online safety updates.',
      joinUrl: 'https://whatsapp.com/channel/0029VbD1gDAFsn0YtGEqRR3a'
    },
    {
      id: 'termux-elite-tools',
      name: 'Termux Elite Tools',
      platform: 'Telegram Channel',
      logo: termuxLogo,
      stats: 'Telegram Channel',
      accentColor: 'green',
      tags: ['Termux', 'Linux', 'Automation', 'Tutorials'],
      description: 'Termux commands, Linux tools, automation scripts, Python resources, and advanced Android hacking tutorials.',
      joinUrl: 'https://t.me/Termux_Elite_Tools'
    }
  ];

  // Apply dark mode theme
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    root.style.backgroundColor = '#030303';
  }, []);

  return (
    <div className="min-h-screen text-base select-none transition-colors duration-500 overflow-x-hidden scanlines bg-[#030303] text-white flex flex-col justify-center items-center py-10 px-4 md:px-0">
      
      {/* Cyber ambient Matrix drop rain background effect */}
      <CyberParticles theme={theme} />

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25 cyber-grid" />

      {/* Main card list container exactly matching the uploaded visual layout */}
      <main className="w-full max-w-lg mx-auto relative z-10 flex flex-col gap-6">
        {channels.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
      </main>
    </div>
  );
}

