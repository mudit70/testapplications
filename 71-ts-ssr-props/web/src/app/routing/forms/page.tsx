type Form = { id: string; name: string };

// The forms list, fetched on the server from the app's own route handler.
export default async function FormsPage() {
  const res = await fetch("http://localhost:3000/api/forms", { cache: "no-store" });
  const forms: Form[] = await res.json();
  return (
    <ul>
      {forms.map((f) => (
        <li key={f.id}>{f.name}</li>
      ))}
    </ul>
  );
}
