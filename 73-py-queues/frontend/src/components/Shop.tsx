import React from 'react';

export default function Shop() {
  const order = async () => {
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1 }),
    });
  };
  const audit = async () => {
    await fetch('/api/audit', { method: 'POST', body: 'looked' });
  };
  const report = async () => {
    await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ month: '2026-11' }),
    });
  };

  return (
    <div>
      <button onClick={order}>Order</button>
      <button onClick={audit}>Audit</button>
      <button onClick={report}>Report</button>
    </div>
  );
}
