"use client";

import { useRouter } from "next/navigation";

export function FormActions({ appUrl, formId }: { appUrl: string; formId: string }) {
  const router = useRouter();
  const remove = async () => {
    await fetch(`/api/forms/${formId}`, { method: "DELETE" });
    router.push(`${appUrl}/forms`);
  };
  return (
    <button type="button" onClick={remove}>
      Delete form
    </button>
  );
}
