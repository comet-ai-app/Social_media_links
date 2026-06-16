import { useEffect, useRef } from 'react';

interface CyberParticlesProps {
  theme: 'dark' | 'light';
}

export default function CyberParticles({ theme }: CyberParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Matrix characters (Binary, Hex, Hack commands)
    const charList = "01011001011001101_ROOT_ACCESS_SYS_INIT_TERMUX_CYBER_KITTY_ALERT_SECURITY_BYPASS_PORT_3000_TRUE_";
    const chars = charList.split("");
    const fontSize = 14;
    const columns = Math.floor(width / fontSize) + 1;
    const drops: number[] = Array(columns).fill(1);

    // Particle nodes for floating cyber network
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }
    const nodes: Node[] = Array.from({ length: 40 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      // Semi-transparent background to create trailing effect
      if (theme === 'dark') {
        ctx.fillStyle = 'rgba(3, 3, 3, 0.08)';
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      }
      ctx.fillRect(0, 0, width, height);

      // Draw Matrix Rain (Only in dark mode or soft in light mode)
      ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        const isSpecialWord = text === '_' || text === 'R' || text === 'A' || text === 'T';
        
        if (theme === 'dark') {
          if (isSpecialWord) {
            ctx.fillStyle = 'rgba(6, 182, 212, 0.8)'; // Cyan highlight
          } else {
            // Randomly green or cyan
            ctx.fillStyle = i % 5 === 0 
              ? 'rgba(6, 182, 212, 0.35)' // Neon Cyan
              : 'rgba(16, 185, 129, 0.25)'; // Neon Green
          }
        } else {
          ctx.fillStyle = i % 5 === 0
            ? 'rgba(6, 182, 212, 0.15)'
            : 'rgba(16, 185, 129, 0.1)';
        }

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.98) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      // Draw floating nodes & connections
      nodes.forEach((node, idx) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bound check
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        if (theme === 'dark') {
          ctx.fillStyle = idx % 2 === 0 ? `rgba(16, 185, 129, ${node.alpha})` : `rgba(6, 182, 212, ${node.alpha})`;
        } else {
          ctx.fillStyle = idx % 2 === 0 ? `rgba(16, 185, 129, ${node.alpha * 0.5})` : `rgba(6, 182, 212, ${node.alpha * 0.5})`;
        }
        ctx.fill();

        // Draw links to close nodes
        for (let j = idx + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist < 100) {
            const opacity = (1 - dist / 100) * 0.15;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            if (theme === 'dark') {
              ctx.strokeStyle = idx % 3 === 0 
                ? `rgba(16, 185, 129, ${opacity})` 
                : idx % 3 === 1 
                  ? `rgba(6, 182, 212, ${opacity})`
                  : `rgba(239, 68, 68, ${opacity * 0.7})`; // red warning bridges
            } else {
              ctx.strokeStyle = `rgba(16, 185, 129, ${opacity * 0.5})`;
            }
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-45 block"
      id="cyber-matrix-canvas"
    />
  );
}
