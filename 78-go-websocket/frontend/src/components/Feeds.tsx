import React from 'react';

export default function Feeds() {
  const relay = async () => {
    await fetch('/api/relay', { method: 'POST' });
  };
  const mirror = async () => {
    await fetch('/api/mirror', { method: 'POST' });
  };

  return (
    <div>
      <button onClick={relay}>Relay</button>
      <button onClick={mirror}>Mirror</button>
    </div>
  );
}
