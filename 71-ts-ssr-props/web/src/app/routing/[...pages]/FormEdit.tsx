"use client";

import { useRouter } from "next/navigation";

export default function FormEdit({ appUrl, formName }: { appUrl: string; formName: string }) {
  const router = useRouter();
  return (
    <div>
      <h1>{formName}</h1>
      <button type="button" onClick={() => router.push(`${appUrl}/forms`)}>
        All forms
      </button>
    </div>
  );
}
