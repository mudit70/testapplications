export function Files({ file }: { file: File }) {
  return (
    <div>
      <button onClick={() => fetch("/api/files", { method: "POST", body: file })}>Upload</button>
      <button onClick={() => fetch(`/api/files/${file.name}`)}>Download</button>
    </div>
  );
}
