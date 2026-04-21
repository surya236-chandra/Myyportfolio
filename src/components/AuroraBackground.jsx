import React from 'react';
import './AuroraBackground.css';

export default function AuroraBackground() {
  return (
    <div className="aurora-wrapper">
      <div className="aurora-pattern"></div>
      <div className="aurora-glow g1"></div>
      <div className="aurora-glow g2"></div>
      <div className="aurora-glow g3"></div>
      <div className="aurora-noise"></div>
    </div>
  );
}
