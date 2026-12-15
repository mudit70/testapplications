const removed = new Set<string>();

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  removed.add(id);
  return new Response(null, { status: 204 });
}
