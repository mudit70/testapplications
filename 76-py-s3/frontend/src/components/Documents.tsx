import React from 'react';

export default function Documents() {
  const upload = async () => {
    await fetch('/api/documents/report.pdf', { method: 'PUT', body: 'pdf' });
  };
  const download = async () => {
    await fetch('/api/documents/report.pdf');
  };

  return (
    <div>
      <button onClick={upload}>Upload</button>
      <button onClick={download}>Download</button>
    </div>
  );
}
