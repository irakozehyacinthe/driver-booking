import { useEffect, useRef } from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface MockMapProps {
  pickup?: string;
  destination?: string;
  showDriver?: boolean;
  className?: string;
  animated?: boolean;
}

export function MockMap({ pickup, destination, showDriver = false, className = '', animated = false }: MockMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width = canvas.offsetWidth;
    const H = canvas.height = canvas.offsetHeight;

    // Road grid data
    const roads = [
      { x1: 0, y1: H * 0.3, x2: W, y2: H * 0.3 },
      { x1: 0, y1: H * 0.55, x2: W, y2: H * 0.55 },
      { x1: 0, y1: H * 0.75, x2: W, y2: H * 0.75 },
      { x1: W * 0.2, y1: 0, x2: W * 0.2, y2: H },
      { x1: W * 0.45, y1: 0, x2: W * 0.45, y2: H },
      { x1: W * 0.7, y1: 0, x2: W * 0.7, y2: H },
      { x1: W * 0.85, y1: 0, x2: W * 0.85, y2: H },
    ];

    const draw = (progress: number) => {
      // Background
      ctx.fillStyle = '#0F1020';
      ctx.fillRect(0, 0, W, H);

      // Grid lines (city blocks)
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Building blocks
      const blocks = [
        { x: 30, y: 40, w: 70, h: 80, alpha: 0.25 },
        { x: 110, y: 55, w: 50, h: 60, alpha: 0.2 },
        { x: 220, y: 30, w: 80, h: 90, alpha: 0.22 },
        { x: 320, y: 55, w: 60, h: 65, alpha: 0.18 },
        { x: W * 0.5 + 20, y: 40, w: 70, h: 75, alpha: 0.22 },
        { x: W * 0.7 + 20, y: 50, w: 90, h: 70, alpha: 0.2 },
        { x: 30, y: H * 0.4, w: 60, h: 80, alpha: 0.2 },
        { x: 110, y: H * 0.35, w: 80, h: 95, alpha: 0.25 },
        { x: 220, y: H * 0.38, w: 55, h: 85, alpha: 0.18 },
        { x: W * 0.5 + 10, y: H * 0.4, w: 75, h: 88, alpha: 0.22 },
        { x: W * 0.72, y: H * 0.35, w: 60, h: 92, alpha: 0.2 },
        { x: 40, y: H * 0.62, w: 65, h: 85, alpha: 0.22 },
        { x: 130, y: H * 0.65, w: 80, h: 70, alpha: 0.18 },
        { x: W * 0.5 + 20, y: H * 0.62, w: 70, h: 78, alpha: 0.2 },
        { x: W * 0.72, y: H * 0.6, w: 90, h: 82, alpha: 0.25 },
      ];

      blocks.forEach(b => {
        ctx.fillStyle = `rgba(67, 97, 238, ${b.alpha})`;
        ctx.fillRect(b.x, b.y, b.w, b.h);
      });

      // Roads
      roads.forEach(r => {
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(r.x1, r.y1);
        ctx.lineTo(r.x2, r.y2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = 1;
        ctx.setLineDash([10, 10]);
        ctx.beginPath();
        ctx.moveTo(r.x1, r.y1);
        ctx.lineTo(r.x2, r.y2);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Route path
      if (pickup || destination) {
        const startX = W * 0.15;
        const startY = H * 0.75;
        const endX = W * 0.82;
        const endY = H * 0.3;
        const midX = W * 0.45;
        const midY = H * 0.55;

        // Glow
        ctx.shadowColor = '#FFB800';
        ctx.shadowBlur = 8;
        ctx.strokeStyle = 'rgba(255, 184, 0, 0.3)';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(midX, midY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.shadowBlur = 4;
        ctx.strokeStyle = '#FFB800';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(midX, midY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Pickup marker
        ctx.fillStyle = '#4361EE';
        ctx.shadowColor = '#4361EE';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(startX, startY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(startX, startY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Destination marker
        ctx.fillStyle = '#E63946';
        ctx.shadowColor = '#E63946';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(endX, endY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(endX, endY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Driver car (animated)
        if (showDriver) {
          const t = progress;
          let cx, cy;
          if (t < 0.5) {
            cx = startX + (midX - startX) * (t * 2);
            cy = startY + (midY - startY) * (t * 2);
          } else {
            cx = midX + (endX - midX) * ((t - 0.5) * 2);
            cy = midY + (endY - midY) * ((t - 0.5) * 2);
          }

          ctx.fillStyle = '#FFB800';
          ctx.shadowColor = '#FFB800';
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.arc(cx, cy, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#000';
          ctx.beginPath();
          ctx.arc(cx, cy, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Nearby driver dots (when no active route)
      if (!pickup && !destination) {
        const driverDots = [
          { x: W * 0.3, y: H * 0.4 },
          { x: W * 0.6, y: H * 0.6 },
          { x: W * 0.75, y: H * 0.35 },
          { x: W * 0.15, y: H * 0.65 },
        ];
        driverDots.forEach(d => {
          ctx.fillStyle = '#FFB800';
          ctx.shadowColor = '#FFB800';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#000';
          ctx.beginPath();
          ctx.arc(d.x, d.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    };

    if (animated && showDriver) {
      const animate = () => {
        progressRef.current = (progressRef.current + 0.003) % 1;
        draw(progressRef.current);
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animate();
      return () => cancelAnimationFrame(animFrameRef.current);
    } else {
      draw(0.3);
    }
  }, [pickup, destination, showDriver, animated]);

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`} style={{ background: '#0F1020' }}>
      <canvas ref={canvasRef} className="w-full h-full" />
      {pickup && (
        <div className="absolute bottom-3 left-3 flex flex-col gap-1">
          <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5">
            <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
            <span className="text-xs text-foreground truncate max-w-[160px]">{pickup}</span>
          </div>
          {destination && (
            <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5">
              <div className="w-2 h-2 rounded-full bg-destructive flex-shrink-0" />
              <span className="text-xs text-foreground truncate max-w-[160px]">{destination}</span>
            </div>
          )}
        </div>
      )}
      {!pickup && !destination && (
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs text-muted-foreground">4 drivers nearby</span>
        </div>
      )}
    </div>
  );
}
