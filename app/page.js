'use client';

import { useEffect, useRef, useState } from 'react';

export default function MonkeyVideo() {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let frame = 0;

    // Animation variables
    let monkeyX = 100;
    let monkeyY = 300;
    let monkeyDirection = 1;
    let armAngle = 0;
    let jumping = false;
    let jumpOffset = 0;
    let bananaRotation = 0;

    const drawSky = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 600);
      gradient.addColorStop(0, '#87CEEB');
      gradient.addColorStop(1, '#E0F6FF');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 800, 600);
    };

    const drawSun = () => {
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.arc(700, 100, 50, 0, Math.PI * 2);
      ctx.fill();

      // Sun rays
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        ctx.beginPath();
        ctx.moveTo(700 + Math.cos(angle) * 60, 100 + Math.sin(angle) * 60);
        ctx.lineTo(700 + Math.cos(angle) * 80, 100 + Math.sin(angle) * 80);
        ctx.stroke();
      }
    };

    const drawGround = () => {
      ctx.fillStyle = '#8B7355';
      ctx.fillRect(0, 400, 800, 200);

      ctx.fillStyle = '#90EE90';
      ctx.fillRect(0, 400, 800, 30);

      // Grass blades
      ctx.strokeStyle = '#228B22';
      ctx.lineWidth = 2;
      for (let i = 0; i < 800; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 430);
        ctx.lineTo(i + 5, 415);
        ctx.stroke();
      }
    };

    const drawBananaTree = (x, y) => {
      // Trunk
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(x - 20, y, 40, 150);

      // Leaves
      ctx.fillStyle = '#228B22';
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6;
        const leafX = x + Math.cos(angle) * 80;
        const leafY = y + Math.sin(angle) * 60;

        ctx.beginPath();
        ctx.ellipse(leafX, leafY, 60, 30, angle, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bananas
      ctx.fillStyle = '#FFD700';
      for (let i = 0; i < 5; i++) {
        const bananaBunchX = x - 30 + i * 12;
        const bananaBunchY = y + 40;

        ctx.save();
        ctx.translate(bananaBunchX, bananaBunchY);
        ctx.rotate(bananaRotation + i * 0.1);

        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI);
        ctx.arc(0, 15, 8, Math.PI, 0);
        ctx.fill();

        ctx.strokeStyle = '#FFB700';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 15);
        ctx.stroke();

        ctx.restore();
      }
    };

    const drawMonkey = (x, y, offset) => {
      const actualY = y + offset;

      // Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.beginPath();
      ctx.ellipse(x, 400, 40, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tail
      ctx.strokeStyle = '#8B4513';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(x - 30, actualY);
      ctx.quadraticCurveTo(x - 60, actualY - 40, x - 50, actualY - 80);
      ctx.stroke();

      // Legs
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(x - 20, actualY + 40, 15, 40);
      ctx.fillRect(x + 5, actualY + 40, 15, 40);

      // Feet
      ctx.fillStyle = '#654321';
      ctx.beginPath();
      ctx.ellipse(x - 12, actualY + 80, 15, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + 12, actualY + 80, 15, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = '#8B4513';
      ctx.beginPath();
      ctx.ellipse(x, actualY, 40, 50, 0, 0, Math.PI * 2);
      ctx.fill();

      // Belly
      ctx.fillStyle = '#D2691E';
      ctx.beginPath();
      ctx.ellipse(x, actualY + 10, 25, 35, 0, 0, Math.PI * 2);
      ctx.fill();

      // Arms
      ctx.save();
      ctx.translate(x - 35, actualY);
      ctx.rotate(armAngle);
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(-10, -5, 40, 12);
      ctx.beginPath();
      ctx.arc(30, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(x + 35, actualY);
      ctx.rotate(-armAngle);
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(-30, -5, 40, 12);
      ctx.beginPath();
      ctx.arc(-30, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Head
      ctx.fillStyle = '#8B4513';
      ctx.beginPath();
      ctx.arc(x, actualY - 40, 35, 0, Math.PI * 2);
      ctx.fill();

      // Face
      ctx.fillStyle = '#D2691E';
      ctx.beginPath();
      ctx.ellipse(x, actualY - 35, 25, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.fillStyle = '#8B4513';
      ctx.beginPath();
      ctx.arc(x - 30, actualY - 45, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 30, actualY - 45, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#D2691E';
      ctx.beginPath();
      ctx.arc(x - 30, actualY - 45, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 30, actualY - 45, 8, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x - 12, actualY - 40, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 12, actualY - 40, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(x - 12, actualY - 40, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 12, actualY - 40, 4, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.fillStyle = '#654321';
      ctx.beginPath();
      ctx.arc(x, actualY - 30, 4, 0, Math.PI * 2);
      ctx.fill();

      // Mouth
      ctx.strokeStyle = '#654321';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, actualY - 28, 10, 0.2, Math.PI - 0.2);
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, 800, 600);

      drawSky();
      drawSun();
      drawGround();

      // Draw banana trees
      drawBananaTree(200, 250);
      drawBananaTree(400, 230);
      drawBananaTree(600, 240);

      // Animate monkey movement
      monkeyX += monkeyDirection * 2;
      if (monkeyX > 700 || monkeyX < 100) {
        monkeyDirection *= -1;
      }

      // Arm swing
      armAngle = Math.sin(frame * 0.1) * 0.3;

      // Jumping
      if (frame % 120 === 0) {
        jumping = true;
      }

      if (jumping) {
        jumpOffset = Math.sin((frame % 30) * 0.2) * -50;
        if (frame % 30 === 29) {
          jumping = false;
          jumpOffset = 0;
        }
      }

      // Banana rotation
      bananaRotation += 0.02;

      drawMonkey(monkeyX, monkeyY, jumpOffset);

      frame++;

      if (isPlaying) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f0f0f0',
      padding: '20px'
    }}>
      <h1 style={{ color: '#333', marginBottom: '20px' }}>
        🐵 Chú Khỉ Trong Vườn Chuối 🍌
      </h1>

      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        style={{
          border: '4px solid #333',
          borderRadius: '10px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          backgroundColor: '#fff'
        }}
      />

      <div style={{ marginTop: '20px' }}>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            padding: '12px 24px',
            fontSize: '18px',
            backgroundColor: isPlaying ? '#ff4444' : '#44ff44',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
          }}
        >
          {isPlaying ? '⏸️ Tạm dừng' : '▶️ Phát'}
        </button>
      </div>

      <p style={{
        marginTop: '20px',
        color: '#666',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        Xem chú khỉ vui vẻ chơi đùa trong vườn chuối!
        Chú khỉ sẽ đi bộ, nhảy và vẫy tay trong khu vườn đầy chuối chín.
      </p>
    </div>
  );
}
