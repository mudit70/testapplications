export function Plugins() {
  return (
    <div>
      <button onClick={() => fetch("/api/status")}>Status</button>
      <button onClick={() => fetch("/api/plugins/run", { method: "POST" })}>Run plugin</button>
    </div>
  );
}
