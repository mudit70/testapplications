export function Status() {
  return <button onClick={() => fetch("/api/status")}>Status</button>;
}
