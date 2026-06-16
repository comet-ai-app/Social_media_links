export interface Channel {
  id: string;
  name: string;
  description: string;
  platform: 'WhatsApp Community' | 'WhatsApp Channel' | 'Telegram Channel';
  joinUrl: string;
  logo: string;
  accentColor: 'green' | 'cyan' | 'red' | 'purple' | 'blue';
  stats: string;
  tags: string[];
}

export interface VisitorStats {
  localCount: number;
  simulatedTotal: number;
  simulatedActiveNow: number;
  lastVisit: string;
  systemNfo: {
    os: string;
    browser: string;
    nodeId: string;
  };
}
