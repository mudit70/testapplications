const forms = [{ id: "f1", name: "Intake" }];

export async function GET() {
  return Response.json(forms);
}
