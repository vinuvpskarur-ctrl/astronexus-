import React, { useEffect, useRef, useState } from 'react';
import { Compass, Eye, Sparkles, Layers } from 'lucide-react';

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  label?: string;
  ra?: string;
  dec?: string;
  spectralType?: string;
  mag?: number;
}

export const HeroVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredStar, setHoveredStar] = useState<StarNode | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  const [showOrbits, setShowOrbits] = useState(true);
  const [telemetryMode, setTelemetryMode] = useState<'COORDINATES' | 'SPECTRAL' | 'TELEMETRY'>('COORDINATES');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Generate scientific star nodes and constellation clusters
    const nodes: StarNode[] = [];
    const starCount = Math.min(65, Math.floor((width * height) / 12000));

    const starNames = [
      { label: 'ANX-Alpha', ra: '12h 45m 18s', dec: '+14° 22\' 04"', spectralType: 'A0V', mag: 4.2 },
      { label: 'ANX-Beta', ra: '13h 11m 40s', dec: '+08° 15\' 32"', spectralType: 'G2V', mag: 5.1 },
      { label: 'ANX-Gamma', ra: '12h 28m 05s', dec: '+20° 44\' 11"', spectralType: 'B8III', mag: 3.8 },
      { label: 'ANX-Delta', ra: '13h 52m 22s', dec: '-02° 18\' 55"', spectralType: 'K1III', mag: 4.9 },
      { label: 'ANX-Epsilon', ra: '11h 59m 10s', dec: '+31° 02\' 48"', spectralType: 'F5V', mag: 5.7 },
      { label: 'ANX-Zeta', ra: '14h 08m 33s', dec: '+11° 50\' 19"', spectralType: 'M0III', mag: 6.2 },
      { label: 'ANX-Eta', ra: '12h 05m 50s', dec: '+05° 40\' 20"', spectralType: 'O9.5V', mag: 3.1 },
      { label: 'ANX-Theta', ra: '13h 36m 12s', dec: '+25° 19\' 01"', spectralType: 'F0IV', mag: 4.6 }
    ];

    const colors = ['#38bdf8', '#818cf8', '#67e8f9', '#e0e7ff', '#93c5fd', '#c084fc'];

    for (let i = 0; i < starCount; i++) {
      const namedInfo = i < starNames.length ? starNames[i] : undefined;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: namedInfo ? Math.random() * 2.2 + 2.5 : Math.random() * 1.5 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.5,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulsePhase: Math.random() * Math.PI * 2,
        label: namedInfo?.label,
        ra: namedInfo?.ra || `${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`,
        dec: namedInfo?.dec || `${Math.random() > 0.5 ? '+' : '-'}${Math.floor(Math.random() * 85)}° ${Math.floor(Math.random() * 60)}'`,
        spectralType: namedInfo?.spectralType || ['G2V', 'K0III', 'A5V', 'F8V', 'B9V'][Math.floor(Math.random() * 5)],
        mag: namedInfo?.mag || Number((Math.random() * 8 + 3).toFixed(1))
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // Find closest node to mouse
      let closest: StarNode | null = null;
      let minDistance = 35;
      for (const node of nodes) {
        const dist = Math.hypot(node.x - mouseX, node.y - mouseY);
        if (dist < minDistance) {
          closest = node;
          minDistance = dist;
        }
      }
      setHoveredStar(closest);
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      setHoveredStar(null);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw subtle astronomical coordinate grid
      if (showGrid) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);

        const gridSize = 70;
        for (let x = 0; x < width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // Draw orbital ellipses / celestial equator
      if (showOrbits) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(frame * 0.0006);

        // Ellipse 1
        ctx.strokeStyle = 'rgba(129, 140, 248, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, width * 0.38, height * 0.28, Math.PI / 6, 0, Math.PI * 2);
        ctx.stroke();

        // Ellipse 2 (perpendicular incline)
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
        ctx.beginPath();
        ctx.ellipse(0, 0, width * 0.46, height * 0.32, -Math.PI / 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }

      // Update and connect nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        node.pulsePhase += node.pulseSpeed;
        const pulse = Math.sin(node.pulsePhase) * 0.2 + 0.8;

        // Draw connections between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          const maxDist = 120;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.18;
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Mouse connection interactivity
        const mouseDist = Math.hypot(node.x - mouseX, node.y - mouseY);
        if (mouseDist < 140) {
          const mouseOpacity = (1 - mouseDist / 140) * 0.45;
          ctx.strokeStyle = `rgba(168, 85, 247, ${mouseOpacity})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }

        // Draw the star node
        ctx.fillStyle = node.color;
        ctx.globalAlpha = node.alpha * pulse;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        ctx.fill();

        // If it's a named node, draw subtle reticle ring
        if (node.label) {
          ctx.strokeStyle = node.color;
          ctx.globalAlpha = 0.35 * pulse;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 2.8, 0, Math.PI * 2);
          ctx.stroke();

          // Small technical label
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.globalAlpha = 0.65;
          ctx.fillText(node.label, node.x + 8, node.y - 6);
        }

        ctx.globalAlpha = 1.0;
      }

      // Draw active reticle around hovered star
      if (hoveredStar) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(hoveredStar.x, hoveredStar.y, hoveredStar.radius * 3.5, 0, Math.PI * 2);
        ctx.stroke();

        // Crosshairs
        const crossSize = 12;
        ctx.beginPath();
        ctx.moveTo(hoveredStar.x - crossSize, hoveredStar.y);
        ctx.lineTo(hoveredStar.x + crossSize, hoveredStar.y);
        ctx.moveTo(hoveredStar.x, hoveredStar.y - crossSize);
        ctx.lineTo(hoveredStar.x, hoveredStar.y + crossSize);
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [showGrid, showOrbits]);

  return (
    <div ref={containerRef} className="relative w-full h-[460px] md:h-[540px] rounded-2xl overflow-hidden border border-slate-800/80 bg-[#070b14]/90 shadow-2xl shadow-cyan-950/20">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(37,99,235,0.08)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />

      {/* Interactive Controls Overlay Top Bar */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2 bg-[#090e1a]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-xs font-mono text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-400">SKY TELEMETRY:</span>
          <span className="text-cyan-300 font-medium">LIVE OBS SIMULATOR</span>
        </div>

        <div className="flex items-center gap-1.5 bg-[#090e1a]/80 backdrop-blur-md p-1 rounded-lg border border-slate-800 text-xs font-mono">
          <button
            id="toggle-grid-btn"
            onClick={() => setShowGrid(!showGrid)}
            className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1.5 ${
              showGrid ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/50' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Celestial Coordinate Grid"
          >
            <Layers className="w-3 h-3" />
            <span className="hidden sm:inline">GRID</span>
          </button>
          <button
            id="toggle-orbits-btn"
            onClick={() => setShowOrbits(!showOrbits)}
            className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1.5 ${
              showOrbits ? 'bg-indigo-950 text-indigo-300 border border-indigo-800/50' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Orbital Trajectories"
          >
            <Compass className="w-3 h-3" />
            <span className="hidden sm:inline">ORBITS</span>
          </button>
        </div>
      </div>

      {/* Floating Star Telemetry HUD Box */}
      <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 pointer-events-auto">
        <div className="bg-[#090e1b]/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 shadow-xl text-xs">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-2">
            <div className="flex items-center gap-1.5 text-slate-300 font-mono font-medium">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{hoveredStar ? (hoveredStar.label || 'CATALOG NODE') : 'OBSERVATORY TARGET HUD'}</span>
            </div>
            <span className="text-[10px] font-mono text-cyan-400/80 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-900/50">
              {hoveredStar ? 'LOCKED' : 'HOVER NODE'}
            </span>
          </div>

          {hoveredStar ? (
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-slate-300">
              <div>
                <span className="text-slate-500 block text-[10px]">R.A. (J2000):</span>
                <span className="text-slate-200 font-semibold">{hoveredStar.ra}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">DEC (J2000):</span>
                <span className="text-slate-200 font-semibold">{hoveredStar.dec}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">SPECTRAL CLASS:</span>
                <span className="text-cyan-300">{hoveredStar.spectralType}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">APP. MAGNITUDE:</span>
                <span className="text-amber-300">{hoveredStar.mag} m_v</span>
              </div>
            </div>
          ) : (
            <div className="text-slate-400 font-mono text-[11px] leading-relaxed">
              Interactive sky coordinate matrix. Hover over star catalog nodes or move your cursor across the grid to reveal astronomical coordinates and data streams.
            </div>
          )}
        </div>
      </div>

      {/* Coordinate Stamp Lower Right */}
      <div className="hidden sm:block absolute bottom-4 right-4 bg-[#090e1a]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-400">
        EPOCH J2026.5 // FOV 12.4° // SURVEY SYNTH
      </div>
    </div>
  );
};
