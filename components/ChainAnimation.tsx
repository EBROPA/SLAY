
import React, { useEffect, useRef } from 'react';

// --- TYPES ---
interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface LinkData {
  x: number;
  y: number;
  z: number; // Depth
  rotation: number; // Rotation around its own axis
  angleZ: number; // Angle of the chain path
  isVertical: boolean;
  id: number;
  chainIndex: number;
}

export const ChainAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let time = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);
    resize();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- CONFIG ---
    const CHAIN_COUNT = 3;
    const LINKS_PER_CHAIN = 45;
    const LINK_WIDTH = 50;
    const LINK_HEIGHT = 85;
    const LINK_THICKNESS = 14;
    const PERSPECTIVE = 800; // Camera distance
    const Z_DEPTH_RANGE = 600;

    // --- DRAWING HELPERS ---

    const drawThorn = (ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, scale: number, color: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, -10 * scale);
      ctx.lineTo(8 * scale, 0);
      ctx.lineTo(0, 30 * scale); // Sharp point
      ctx.lineTo(-8 * scale, 0);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      
      // Highlight on thorn
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 30 * scale);
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const drawLink = (ctx: CanvasRenderingContext2D, link: LinkData, scale: number, px: number, py: number) => {
      // Determine rotation relative to camera
      // We simplify: vertical links are 0 deg, horizontal are 90 deg.
      // Plus the chain's path rotation (angleZ).
      
      // We simulate 3D rotation by squashing the width
      const totalRotation = link.rotation + (link.isVertical ? 0 : Math.PI / 2);
      
      // Calculate visual dimensions based on rotation (Cos gives us the projected width)
      // If we rotate 90deg, width becomes thickness.
      const viewAngle = totalRotation % Math.PI;
      const openness = Math.abs(Math.cos(viewAngle)); // 1 = flat facing, 0 = side view
      
      const w = LINK_WIDTH * scale;
      const h = LINK_HEIGHT * scale;
      const t = LINK_THICKNESS * scale;

      // Current projected width
      const curW = (w * openness) + (t * (1 - openness));
      
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(link.angleZ); // Rotate to follow chain path

      // Shadow
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 20 * scale;
      ctx.shadowOffsetX = 10 * scale;
      ctx.shadowOffsetY = 10 * scale;

      // Chrome Gradient Construction
      const grad = ctx.createLinearGradient(-curW/2, -h/2, curW/2, h/2);
      // Dark Metallic Slay Style
      grad.addColorStop(0.0, '#000000');
      grad.addColorStop(0.2, '#1a1a1a');
      grad.addColorStop(0.4, '#444444');
      grad.addColorStop(0.5, '#ffffff'); // Sharp Specular
      grad.addColorStop(0.52, '#222222');
      grad.addColorStop(0.8, '#0a0a0a');
      grad.addColorStop(1.0, '#000000');

      ctx.fillStyle = grad;

      // Draw Shape
      // If openness is small, we look at the side -> Rounded Rect / Capsule
      // If openness is large, we look at front -> Hollow Rect
      
      ctx.beginPath();
      ctx.roundRect(-curW/2, -h/2, curW, h, curW/2); // Outer shape
      ctx.fill();

      // Inner Cutout (only if facing us enough)
      if (openness > 0.3) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        const innerW = curW - t * 2;
        const innerH = h - t * 2;
        if (innerW > 0) {
            ctx.roundRect(-innerW/2, -innerH/2, innerW, innerH, innerW/2);
            ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
        
        // Inner rim highlight
        ctx.strokeStyle = 'rgba(0,0,0,0.8)';
        ctx.lineWidth = 1 * scale;
        ctx.stroke();
      }

      // --- THORNS ---
      // Add thorns to "Vertical" links for that Slay aesthetic
      if (link.isVertical) {
        // Only draw if facing somewhat forward
        if (openness > 0.5) {
            // Top/Bottom spikes
            drawThorn(ctx, 0, -h/2 + 5*scale, Math.PI, scale, '#111');
            drawThorn(ctx, 0, h/2 - 5*scale, 0, scale, '#111');
        }
        // Side spikes
        drawThorn(ctx, -curW/2, 0, Math.PI/2, scale, '#111');
        drawThorn(ctx, curW/2, 0, -Math.PI/2, scale, '#111');
      }

      // Final Shine
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.beginPath();
      ctx.ellipse(0, -h/4, curW/3, h/6, 0, 0, Math.PI*2);
      ctx.fill();

      ctx.restore();
    };

    // --- ANIMATION LOOP ---
    const loop = () => {
      // Clear with slight trail? No, clear fully for crisp 3D
      ctx.clearRect(0, 0, width, height);

      time += 0.004;

      // Smooth mouse
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const allLinks: LinkData[] = [];

      // 1. GENERATE LINKS FOR ALL CHAINS
      for (let c = 0; c < CHAIN_COUNT; c++) {
        // Unique chain offsets
        const chainOffset = (c * Math.PI * 2) / CHAIN_COUNT;
        
        // Chain Path Parameters
        const scrollY = time * 150 + (c * 500); // Constant downward/diagonal movement
        
        for (let i = 0; i < LINKS_PER_CHAIN; i++) {
          // Calculate base position along a curve
          const t = i / LINKS_PER_CHAIN;
          
          // Lissajous knot / Wave pattern
          // We move the "window" of the function along with scrollY
          const pathT = (scrollY * 0.002) + (i * 0.15); 
          
          // X Position: Wide sine wave that pans
          let x = Math.sin(pathT + chainOffset) * (width * 0.4);
          
          // Y Position: Spread out vertically
          let y = (i * 60) - (height * 0.2) + Math.cos(pathT * 0.5) * 100;
          // Loop Y slightly to keep them on screen? 
          // Better: Let them float and reset? 
          // Let's attach them to a "snake" path that moves.
          
          // Refined Path Logic:
          // Center of screen is (0,0) for math
          
          // Z Depth: Sine wave in and out
          let z = Math.cos(pathT * 1.5 + chainOffset) * (Z_DEPTH_RANGE / 2);
          
          // --- MOUSE INTERACTION (3D Repulsion) ---
          // Project world x,y to screen x,y approximately to check distance
          // Screen Center = width/2, height/2
          const screenX = width/2 + x;
          const screenY = height/2 + y - 300; // Offset up a bit
          
          const dx = screenX - mx;
          const dy = screenY - my;
          const dist = Math.sqrt(dx*dx + dy*dy);
          const repulsionRadius = 350;

          if (dist < repulsionRadius) {
            const force = (repulsionRadius - dist) / repulsionRadius;
            // Push away
            x += dx * force * 0.5;
            y += dy * force * 0.5;
            // Also push in Z depth
            z -= force * 200; 
          }

          // Calculate "Tangent" angle (direction of chain)
          // Simple derivative approximation
          const nextX = Math.sin((pathT + 0.1) + chainOffset) * (width * 0.4);
          const nextY = ((i + 1) * 60) - (height * 0.2) + Math.cos((pathT+0.1) * 0.5) * 100;
          const angleZ = Math.atan2(nextX - x, nextY - y) * -1; // -1 to fix canvas rotation direction

          // Twist rotation
          const twist = pathT * 2; 

          allLinks.push({
            x,
            y,
            z,
            rotation: twist,
            angleZ, // Direction of chain on screen
            isVertical: i % 2 === 0,
            id: c * 1000 + i,
            chainIndex: c
          });
        }
      }

      // 2. SORT ALL LINKS BY Z-DEPTH
      // Painters algorithm: Draw furthest (lowest z) first.
      // In our coordinate system, assume Camera is at +Z_Large looking at 0.
      // So smaller Z is further away.
      allLinks.sort((a, b) => a.z - b.z);

      // 3. RENDER
      allLinks.forEach(link => {
        // Perspective Projection
        // fl = focal length
        // z = depth from center. Camera is at +PERSPECTIVE
        // dist = PERSPECTIVE - z.
        // scale = PERSPECTIVE / dist.
        
        // Adjust coordinate system:
        // Let's say Z=0 is screen plane. Z=-500 is far back. Z=+500 is close.
        // Camera is at Z = PERSPECTIVE (e.g., 800).
        // Distance to object = PERSPECTIVE - link.z
        
        let dist = PERSPECTIVE - link.z;
        if (dist < 10) dist = 10; // Avoid division by zero
        
        const scale = PERSPECTIVE / dist;
        
        // Project to Screen Coordinates
        // Center is (width/2, height/2)
        const screenX = width / 2 + link.x * scale;
        const screenY = height / 2 + link.y * scale; // Center Y

        // Fade out distant links
        const alpha = Math.min(1, Math.max(0.1, (link.z + Z_DEPTH_RANGE) / Z_DEPTH_RANGE));
        ctx.globalAlpha = alpha;

        drawLink(ctx, link, scale, screenX, screenY);
      });
      ctx.globalAlpha = 1;

      requestAnimationFrame(loop);
    };

    const frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Cinematic Vignette Overlay to blend chains */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black opacity-80"></div>
    </div>
  );
};
