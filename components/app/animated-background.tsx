'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  opacity: number;
  color: string;
}

const COLORS = [
  'rgba(255, 160, 100, 0.8)',
  'rgba(255, 140, 80, 0.7)',
  'rgba(200, 120, 70, 0.6)',
  'rgba(255, 180, 120, 0.9)',
  'rgba(180, 100, 60, 0.7)',
  'rgba(50, 50, 50, 0.8)',
];

export const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    const initParticles = () => {
      const particles: Particle[] = [];
      const numParticles = 150;

      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * 400 - 200,
          y: Math.random() * 400 - 200,
          z: Math.random() * 400 - 200,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          vz: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.3,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }

      particlesRef.current = particles;
    };

    initParticles();

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'rgba(220, 210, 200, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw 3D cube wireframe
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;

      const cubeSize = 300;
      const rotationSpeed = Date.now() * 0.0001;

      const drawCube = (size: number, rotation: number) => {
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);

        // Define cube vertices
        const vertices = [
          [-size, -size, -size],
          [size, -size, -size],
          [size, size, -size],
          [-size, size, -size],
          [-size, -size, size],
          [size, -size, size],
          [size, size, size],
          [-size, size, size],
        ];

        // Project 3D to 2D with rotation
        const projected = vertices.map(([x, y, z]) => {
          // Rotate around Y axis
          const rotX = x * cos - z * sin;
          const rotZ = x * sin + z * cos;
          // Rotate around X axis
          const rotY = y * Math.cos(rotation * 0.7) - rotZ * Math.sin(rotation * 0.7);
          const finalZ = y * Math.sin(rotation * 0.7) + rotZ * Math.cos(rotation * 0.7);

          const scale = 200 / (200 + finalZ);
          return {
            x: centerX + rotX * scale,
            y: centerY + rotY * scale,
          };
        });

        // Draw cube edges
        const edges = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 0],
          [4, 5],
          [5, 6],
          [6, 7],
          [7, 4],
          [0, 4],
          [1, 5],
          [2, 6],
          [3, 7],
        ];

        ctx.beginPath();
        edges.forEach(([start, end]) => {
          ctx.moveTo(projected[start].x, projected[start].y);
          ctx.lineTo(projected[end].x, projected[end].y);
        });
        ctx.stroke();
      };

      drawCube(cubeSize, rotationSpeed);

      // Update and draw particles
      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;

        // Bounce off boundaries
        if (Math.abs(particle.x) > 200) particle.vx *= -1;
        if (Math.abs(particle.y) > 200) particle.vy *= -1;
        if (Math.abs(particle.z) > 200) particle.vz *= -1;

        // Project 3D to 2D
        const scale = 200 / (200 + particle.z);
        const x2d = centerX + particle.x * scale;
        const y2d = centerY + particle.y * scale;
        const size2d = Math.max(0.1, particle.size * scale);

        // Draw particle only if valid
        if (size2d > 0 && isFinite(x2d) && isFinite(y2d)) {
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = particle.opacity * scale;
          ctx.beginPath();
          ctx.arc(x2d, y2d, size2d, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#dcd2c8]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 blur-[4px]"
        style={{ mixBlendMode: 'normal' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#dcd2c8]/30" />
    </div>
  );
};
