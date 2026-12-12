'use client';

import React from 'react';
import { motion } from 'motion/react';

export function DomainIllustration({
  type,
  accent,
}: {
  type: 'product' | 'ai' | 'security' | 'automation' | 'simulation';
  accent: string;
}) {
  return (
    <div className="flex h-28 w-full items-center justify-center rounded-2xl border border-[#e5ddd0] bg-[#faf7f2] p-3">
      <svg viewBox="0 0 220 80" className="h-full w-full" aria-hidden="true">
        {type === 'product' && (
          <>
            <rect x="20" y="10" width="180" height="60" rx="8" fill="#fff" stroke="#d8cfc0" />
            <rect x="28" y="18" width="44" height="8" rx="4" fill={accent} opacity="0.85" />
            <rect x="28" y="34" width="100" height="26" rx="4" fill="#f1ece3" />
            <motion.rect
              x="136"
              y="34"
              width="54"
              height="26"
              rx="4"
              fill={accent}
              opacity="0.2"
              animate={{ opacity: [0.18, 0.45, 0.18] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </>
        )}
        {type === 'ai' && (
          <>
            <circle cx="45" cy="40" r="14" fill="#fff" stroke={accent} strokeWidth="2" />
            <circle cx="110" cy="22" r="12" fill="#fff" stroke={accent} strokeWidth="2" />
            <circle cx="110" cy="58" r="12" fill="#fff" stroke={accent} strokeWidth="2" />
            <circle cx="175" cy="40" r="14" fill={accent} opacity="0.18" stroke={accent} strokeWidth="2" />
            <line x1="59" y1="35" x2="98" y2="24" stroke="#cfc4b2" strokeWidth="1.8" />
            <line x1="59" y1="45" x2="98" y2="56" stroke="#cfc4b2" strokeWidth="1.8" />
            <line x1="122" y1="24" x2="161" y2="36" stroke="#cfc4b2" strokeWidth="1.8" />
            <line x1="122" y1="56" x2="161" y2="44" stroke="#cfc4b2" strokeWidth="1.8" />
          </>
        )}
        {type === 'security' && (
          <>
            <path
              d="M110 10 L146 22 V44 C146 58 130 68 110 74 C90 68 74 58 74 44 V22 Z"
              fill="#fff"
              stroke={accent}
              strokeWidth="2.2"
            />
            <motion.circle
              cx="110"
              cy="42"
              r="12"
              fill="none"
              stroke={accent}
              strokeWidth="2"
              strokeDasharray="4 4"
              animate={{ rotate: 360 }}
              style={{ originX: '110px', originY: '42px' }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            <circle cx="110" cy="42" r="4" fill={accent} />
          </>
        )}
        {type === 'automation' && (
          <>
            {[28, 82, 136].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="24" width="38" height="32" rx="6" fill="#fff" stroke={accent} strokeWidth="1.8" />
                <motion.circle
                  cx={x + 19}
                  cy="40"
                  r="5"
                  fill={accent}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2.2, delay: idx * 0.4, repeat: Infinity }}
                />
              </g>
            ))}
            <line x1="66" y1="40" x2="82" y2="40" stroke={accent} strokeWidth="2" />
            <line x1="120" y1="40" x2="136" y2="40" stroke={accent} strokeWidth="2" />
          </>
        )}
        {type === 'simulation' && (
          <>
            <ellipse cx="110" cy="42" rx="68" ry="22" fill="none" stroke="#d8cfc0" strokeWidth="1.5" />
            <motion.ellipse
              cx="110"
              cy="42"
              rx="42"
              ry="14"
              fill="none"
              stroke={accent}
              strokeWidth="2"
              animate={{ scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />
            <circle cx="110" cy="42" r="7" fill={accent} />
          </>
        )}
      </svg>
    </div>
  );
}
