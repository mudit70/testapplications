import React from 'react';

export default function Drafts() {
  const save = async () => {
    await fetch('/api/drafts/welcome', { method: 'PUT', body: 'Hello' });
  };
  const load = async () => {
    await fetch('/api/drafts/welcome');
  };
  const discard = async () => {
    await fetch('/api/drafts/welcome', { method: 'DELETE' });
  };
  const stats = async () => {
    await fetch('/api/stats');
  };

  return (
    <div>
      <button onClick={save}>Save</button>
      <button onClick={load}>Load</button>
      <button onClick={discard}>Discard</button>
      <button onClick={stats}>Stats</button>
    </div>
  );
}
