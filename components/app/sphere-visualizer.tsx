'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  theta: number;
  phi: number;
  targetTheta: number;
  targetPhi: number;
  radius: number;
  size: number;
  opacity: number;
  pulsePhase: number;
}

interface SphereVisualizerProps {
  isActive: boolean;
  audioLevel?: number;
}

export const SphereVisualizer = ({ isActive, audioLevel = 0 }: SphereVisualizerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 500; // Increased canvas size for better quality
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const baseRadius = 120;

    // Initialize particles in a sphere formation
    const initParticles = () => {
      const particles: Particle[] = [];
      const numParticles = 800; // More particles for denser sphere

      for (let i = 0; i < numParticles; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        particles.push({
          theta,
          phi,
          targetTheta: theta,
          targetPhi: phi,
          radius: baseRadius + (Math.random() - 0.5) * 20,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.6 + 0.4,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      particlesRef.current = particles;
    };

    initParticles();

    // Animation loop
    const animate = () => {
      // Clear with dark background
      ctx.fillStyle = 'rgba(45, 40, 35, 1)';
      ctx.fillRect(0, 0, size, size);

      const time = Date.now() * 0.001;
      const activity = isActive ? 1 + audioLevel * 0.5 : 0.3;

      particlesRef.current.forEach((particle, index) => {
        // Gentle rotation
        particle.theta += 0.002;
        particle.phi += Math.sin(time + particle.pulsePhase) * 0.001;

        // Pulse effect based on activity
        const pulse = Math.sin(time * 2 + particle.pulsePhase) * 0.1 * activity;
        const currentRadius = particle.radius * (1 + pulse);

        // Convert spherical to Cartesian coordinates
        const x = currentRadius * Math.sin(particle.phi) * Math.cos(particle.theta);
        const y = currentRadius * Math.sin(particle.phi) * Math.sin(particle.theta);
        const z = currentRadius * Math.cos(particle.phi);

        // Simple perspective projection
        const scale = 300 / (300 + z);
        const projX = centerX + x * scale;
        const projY = centerY + y * scale;

        // Size and opacity based on depth (z-axis)
        const depthOpacity = (z + currentRadius) / (currentRadius * 2);
        const finalOpacity = particle.opacity * depthOpacity * activity;
        const finalSize = particle.size * scale * (1 + activity * 0.3);

        // Draw particle with glow
        if (finalOpacity > 0 && finalSize > 0) {
          // Outer glow
          const gradient = ctx.createRadialGradient(projX, projY, 0, projX, projY, finalSize * 2);
          gradient.addColorStop(0, `rgba(255, 255, 255, ${finalOpacity * 0.8})`);
          gradient.addColorStop(0.5, `rgba(220, 200, 180, ${finalOpacity * 0.4})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(projX, projY, finalSize * 2, 0, Math.PI * 2);
          ctx.fill();

          // Core particle
          ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity})`;
          ctx.beginPath();
          ctx.arc(projX, projY, finalSize, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Add connecting lines for some particles (neural network effect)
      if (isActive) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * activity})`;
        ctx.lineWidth = 0.5;

        for (let i = 0; i < particlesRef.current.length; i += 20) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[(i + 1) % particlesRef.current.length];

          const x1 = p1.radius * Math.sin(p1.phi) * Math.cos(p1.theta);
          const y1 = p1.radius * Math.sin(p1.phi) * Math.sin(p1.theta);
          const z1 = p1.radius * Math.cos(p1.phi);

          const x2 = p2.radius * Math.sin(p2.phi) * Math.cos(p2.theta);
          const y2 = p2.radius * Math.sin(p2.phi) * Math.sin(p2.theta);
          const z2 = p2.radius * Math.cos(p2.phi);

          const scale1 = 300 / (300 + z1);
          const scale2 = 300 / (300 + z2);

          const projX1 = centerX + x1 * scale1;
          const projY1 = centerY + y1 * scale1;
          const projX2 = centerX + x2 * scale2;
          const projY2 = centerY + y2 * scale2;

          const distance = Math.sqrt(
            Math.pow(projX2 - projX1, 2) + Math.pow(projY2 - projY1, 2)
          );

          if (distance < 50) {
            ctx.beginPath();
            ctx.moveTo(projX1, projY1);
            ctx.lineTo(projX2, projY2);
            ctx.stroke();
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, audioLevel]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-contain"
      style={{ imageRendering: 'auto' }}
    />
  );
};
