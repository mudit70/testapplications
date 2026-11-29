import { useState } from 'react';

export function Documents({ tenant }: { tenant: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [keys, setKeys] = useState<string[]>([]);

  async function upload() {
    if (!file) return;
    await fetch(`/api/documents/${encodeURIComponent(file.name)}`, { method: 'POST', body: file });
  }

  async function refresh() {
    const res = await fetch('/api/documents');
    setKeys((await res.json()).keys);
  }

  async function download(key: string) {
    const res = await fetch(`/api/documents/${key}/link`);
    window.open((await res.json()).url);
  }

  async function remove(key: string) {
    await fetch(`/api/documents/${key}`, { method: 'DELETE' });
  }

  async function exportAll() {
    await fetch(`/api/tenants/${tenant}/export`, { method: 'POST' });
  }

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      <button onClick={upload}>Upload</button>
      <button onClick={refresh}>Refresh</button>
      <button onClick={exportAll}>Export</button>
      <ul>
        {keys.map((k) => (
          <li key={k}>
            <button onClick={() => download(k)}>Download</button>
            <button onClick={() => remove(k)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
