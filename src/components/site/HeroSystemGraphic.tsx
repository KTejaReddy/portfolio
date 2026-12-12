'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';

const NODES = [
  { id: 'ai', label: 'AI & RAG', x: 75, y: 70, color: '#7c3aed' },
  { id: 'sec', label: 'Security & Privacy', x: 295, y: 65, color: '#e11d48' },
  { id: 'core', label: 'Systems Core', x: 185, y: 160, color: '#0284c7' },
  { id: 'auto', label: 'Data & Automation', x: 75, y: 250, color: '#059669' },
  { id: 'sim', label: '3D & Simulation', x: 295, y: 255, color: '#d97706' },
];

const EDGES = [
  ['ai', 'core'],
  ['sec', 'core'],
  ['auto', 'core'],
  ['sim', 'core'],
  ['ai', 'sec'],
  ['auto', 'sim'],
];

export function HeroSystemGraphic() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setOffset({ x: nx * 12, y: ny * 12 });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050507] p-5"
    >
      <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-zinc-400">
        <span className="font-mono">architecture.map</span>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-200">
          5 Domains · 18 Systems
        </span>
      </div>

      <motion.svg
        viewBox="0 0 370 320"
        className="w-full h-auto"
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        role="img"
        aria-label="Interconnected engineering domains architecture diagram"
      >
        {/* Subtle architectural grid */}
        <defs>
          <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="370" height="320" rx="16" fill="#09090d" />
        <rect width="370" height="320" rx="16" fill="url(#hero-grid)" />

        {/* Animated Connection Paths */}
        {EDGES.map(([aId, bId], idx) => {
          const a = nodeMap[aId];
          const b = nodeMap[bId];
          return (
            <g key={`${aId}-${bId}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.6"
              />
              <motion.circle
                r="3.2"
                fill={a.color}
                initial={{ cx: a.x, cy: a.y, opacity: 0.85 }}
                animate={{
                  cx: [a.x, b.x, a.x],
                  cy: [a.y, b.y, a.y],
                }}
                transition={{
                  duration: 4.5 + idx * 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </g>
          );
        })}

        {/* System Nodes */}
        {NODES.map((node, i) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={node.id === 'core' ? 26 : 20}
              fill="#121218"
              stroke={node.color}
              strokeWidth="2.2"
            />
            <circle cx={node.x} cy={node.y} r="6" fill={node.color} />
            <rect
              x={node.x - 54}
              y={node.y + (node.id === 'core' ? 32 : 26)}
              width="108"
              height="22"
              rx="11"
              fill="#121218"
              stroke="rgba(255,255,255,0.16)"
            />
            <text
              x={node.x}
              y={node.y + (node.id === 'core' ? 46 : 40)}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#f4f4f5"
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </motion.svg>
    </div>
  );
}
