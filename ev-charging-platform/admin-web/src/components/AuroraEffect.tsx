import React, { useEffect, useRef } from 'react';

const AuroraEffect: React.FC<{ height?: string }> = ({ height = '200px' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let t = 0;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      if (!ctx || !canvas) return;
      
      // Use a darker background that matches the theme
      const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGradient.addColorStop(0, '#0a0a0a');
      bgGradient.addColorStop(1, '#141414');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw "Current Flow" lines with more organic movement
      const lineCount = 8;
      
      for (let i = 0; i < lineCount; i++) {
        ctx.beginPath();
        // Use the new theme color #05f2c7
        const alpha = 0.15 + Math.sin(t * 0.02 + i) * 0.1;
        ctx.strokeStyle = `rgba(5, 242, 199, ${alpha})`;
        ctx.lineWidth = 2 + Math.sin(t * 0.05 + i) * 1;
        
        for (let x = 0; x < canvas.width; x += 5) {
          // Complex wave function for more natural look
          const y = canvas.height / 2 + 
                    Math.sin(x * 0.005 + t * 0.02 + i * 0.5) * 40 + 
                    Math.sin(x * 0.01 - t * 0.03 + i) * 20 +
                    Math.cos(x * 0.02 + t * 0.05) * 10;
          
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Add some glowing particles
      for (let i = 0; i < 20; i++) {
         const x = (t * 2 + i * 100) % canvas.width;
         const y = canvas.height / 2 + Math.sin(x * 0.005 + t * 0.02) * 40;
         
         ctx.beginPath();
         ctx.fillStyle = `rgba(5, 242, 199, ${0.3 + Math.random() * 0.2})`;
         ctx.arc(x, y, Math.random() * 2, 0, Math.PI * 2);
         ctx.fill();
      }

      t += 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{ width: '100%', height, position: 'relative', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
      <div style={{ 
        position: 'absolute', 
        top: '50%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)', 
        color: '#05f2c7', 
        textShadow: '0 0 20px rgba(5, 242, 199, 0.5)',
        fontSize: '1.8rem',
        fontWeight: 800,
        letterSpacing: '4px',
        pointerEvents: 'none',
        textAlign: 'center'
      }}>
        ENERGY FLOW
        <div style={{ fontSize: '0.8rem', fontWeight: 400, color: 'rgba(255,255,255,0.6)', marginTop: 8, letterSpacing: '2px' }}>
          REAL-TIME MONITORING
        </div>
      </div>
    </div>
  );
};

export default AuroraEffect;
