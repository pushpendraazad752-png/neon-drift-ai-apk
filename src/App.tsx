import React, { useState } from 'react';

export default function App() {
  const [score, setScore] = useState(0);
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#050814', color: '#e2e8f0' }}>
      <div style={{ textAlign: 'center', padding: 24 }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>Neon Drift AI</h1>
        <p style={{ opacity: 0.75, marginBottom: 20 }}>Score: {score}</p>
        <button
          onClick={() => setScore((s) => s + 10)}
          style={{ padding: '12px 24px', borderRadius: 12, border: 'none', background: '#06b6d4', color: '#050814', fontWeight: 700, cursor: 'pointer' }}
        >
          Boost +10
        </button>
      </div>
    </main>
  );
}
