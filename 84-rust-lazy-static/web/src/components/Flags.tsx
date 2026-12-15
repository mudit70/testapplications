export function Flags() {
  return (
    <div>
      <button onClick={() => fetch("/api/flags")}>Flags</button>
      <button onClick={() => fetch("/api/region")}>Region</button>
      <button onClick={() => fetch("/api/health")}>Health</button>
    </div>
  );
}
