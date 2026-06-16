import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ExternalLink, Calendar, Copy, Check, Users, ShieldAlert, Terminal, MessageCircle } from 'lucide-react';
import { Channel } from '../types';

interface ChannelCardProps {
  channel: Channel;
  key?: string;
}

export default function ChannelCard({ channel }: ChannelCardProps): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  // Styling based on platform color accents
  const getBadgeStyle = () => {
    switch (channel.platform) {
      case 'WhatsApp Community':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30';
      case 'WhatsApp Channel':
        return 'bg-green-950/80 text-green-400 border-green-500/30';
      case 'Telegram Channel':
        return 'bg-cyan-950/80 text-cyan-400 border-cyan-500/30';
      default:
        return 'bg-slate-950/80 text-slate-400 border-slate-500/30';
    }
  };

  const getPlatformIcon = () => {
    switch (channel.platform) {
      case 'WhatsApp Community':
        return <MessageCircle className="w-4 h-4 mr-1 text-emerald-400" />;
      case 'WhatsApp Channel':
        return <MessageSquare className="w-4 h-4 mr-1 text-green-400" />;
      case 'Telegram Channel':
        return <Terminal className="w-4 h-4 mr-1 text-cyan-400" />;
    }
  };

  const getBorderGlowClass = () => {
    switch (channel.accentColor) {
      case 'green': return 'glow-border-green';
      case 'cyan': return 'glow-border-cyan';
      case 'red': return 'glow-border-red';
      case 'purple': return 'glow-border-purple';
      default: return 'glow-border-cyan';
    }
  };

  const getAccentTextClass = () => {
    switch (channel.accentColor) {
      case 'green': return 'text-emerald-400 glow-text-green';
      case 'cyan': return 'text-cyan-400 glow-text-cyan';
      case 'red': return 'text-red-400 glow-text-red';
      case 'purple': return 'text-purple-400 glow-text-purple';
      default: return 'text-cyan-400';
    }
  };

  const getAccentBgClass = () => {
    switch (channel.accentColor) {
      case 'green': return 'bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/30';
      case 'cyan': return 'bg-cyan-500 hover:bg-cyan-400 shadow-cyan-500/30';
      case 'red': return 'bg-rose-500 hover:bg-rose-400 shadow-rose-500/30';
      case 'purple': return 'bg-purple-500 hover:bg-purple-400 shadow-purple-500/30';
      default: return 'bg-cyan-500';
    }
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(channel.joinUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl glass-container border overflow-hidden p-6 hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between ${getBorderGlowClass()}`}
      id={`channel-card-${channel.id}`}
    >
      {/* Decorative cyber hex pattern */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-radial from-transparent to-[#111] opacity-10 pointer-events-none group-hover:opacity-25 transition-opacity" />

      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border ${getBadgeStyle()}`}>
            {getPlatformIcon()}
            {channel.platform}
          </span>
          <span className="text-[10px] font-mono text-neutral-500 group-hover:text-neutral-400 transition-colors flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            NODE::ACTIVE
          </span>
        </div>

        {/* Logo and Header Block */}
        <div className="flex gap-4 items-center mb-5">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800/80 p-0.5 group-hover:scale-105 transition-transform duration-300 shadow-inner">
            <img
              src={channel.logo}
              alt={`${channel.name} logo`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-lg"
            />
            {/* Corner cyber brackets indicator */}
            <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-cyan-400" />
            <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-cyan-400" />
          </div>

          <div>
            <h3 className={`text-xl font-display font-bold tracking-tight leading-snug group-hover:translate-x-1 transition-all duration-300 ${getAccentTextClass()}`}>
              {channel.name}
            </h3>
            <span className="text-xs font-mono text-neutral-400/80 flex items-center mt-1">
              <Users className="w-3.5 h-3.5 mr-1 text-neutral-500" />
              {channel.stats}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-neutral-300 leading-relaxed font-sans mb-5 font-light" id={`desc-${channel.id}`}>
          {channel.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {channel.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-neutral-950 text-neutral-400 border border-neutral-800/60"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="flex gap-2.5 mt-auto">
        {/* Copy Link Button */}
        <button
          onClick={handleCopy}
          className="flex items-center justify-center p-3 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-all text-neutral-400 hover:text-white"
          title="Copy Link"
          id={`copy-${channel.id}`}
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>

        {/* Join Channel Button */}
        <a
          href={channel.joinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 flex items-center justify-center font-display font-bold text-sm tracking-wide gap-2 py-3 px-5 rounded-xl text-neutral-950 transition-all shadow-lg active:scale-95 hover:shadow-cyan-500/10 ${getAccentBgClass()}`}
          id={`join-${channel.id}`}
        >
          <span>SECURE JOIN</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}
