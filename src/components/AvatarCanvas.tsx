import { useEffect, useRef, useState } from 'react';
import { Download, User } from 'lucide-react';
import { AvatarMascot } from '../data/mascots';

export type AvatarShape = 'circle' | 'rounded';

interface AvatarCanvasProps {
  mascot: AvatarMascot;
  shape: AvatarShape;
}

const RENDER_SIZE = 320;

export function AvatarCanvas({ mascot, shape }: AvatarCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = RENDER_SIZE;
      canvas.height = RENDER_SIZE;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, RENDER_SIZE, RENDER_SIZE);

      const sw = mascot.sizeFracH * img.naturalHeight;
      const sh = sw;
      const sx = mascot.cx * img.naturalWidth - sw / 2;
      const sy = mascot.topY * img.naturalHeight;

      ctx.drawImage(
        img,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        RENDER_SIZE,
        RENDER_SIZE
      );

      setHasError(false);
      setIsReady(true);
    };

    img.onerror = () => {
      if (!cancelled) {
        setHasError(true);
      }
    };

    img.src = mascot.imageSrc;

    return () => {
      cancelled = true;
    };
  }, [mascot]);

  const handleDownload = () => {
    const srcCanvas = canvasRef.current;
    if (!srcCanvas || !isReady) return;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = RENDER_SIZE;
    exportCanvas.height = RENDER_SIZE;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(
        RENDER_SIZE / 2,
        RENDER_SIZE / 2,
        RENDER_SIZE / 2,
        0,
        Math.PI * 2
      );
      ctx.closePath();
      ctx.clip();
    } else {
      ctx.beginPath();
      ctx.roundRect(0, 0, RENDER_SIZE, RENDER_SIZE, 40);
      ctx.closePath();
      ctx.clip();
    }

    ctx.drawImage(srcCanvas, 0, 0);

    const link = document.createElement('a');
    link.download = `${mascot.id}-avatar.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };

  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

  if (hasError) {
    return (
      <div
        className={`w-36 h-36 sm:w-40 sm:h-40 flex flex-col items-center justify-center bg-neutral-50 border border-neutral-200 text-neutral-400 ${shapeClass}`}
      >
        <User className="w-8 h-8 mb-1" strokeWidth={1.5} />
        <span className="text-[11px]">{mascot.industry}</span>
      </div>
    );
  }

  return (
    <div className="relative group">
      <canvas
        ref={canvasRef}
        aria-label={`${mascot.industry} ${mascot.gender} avatar`}
        className={`w-36 h-36 sm:w-40 sm:h-40 block bg-white border border-neutral-200/90 transition-transform duration-200 group-hover:scale-[1.02] ${shapeClass}`}
      />
      <button
        type="button"
        onClick={handleDownload}
        disabled={!isReady}
        title={`Download ${mascot.industry} ${mascot.gender} PNG`}
        aria-label={`Download ${mascot.industry} ${mascot.gender} avatar PNG`}
        className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-white/95 border border-neutral-200 text-neutral-700 hover:text-neutral-950 hover:border-neutral-400 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <Download className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
