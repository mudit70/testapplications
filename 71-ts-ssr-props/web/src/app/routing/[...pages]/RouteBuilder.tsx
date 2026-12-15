"use client";

import { FormActions } from "@/components/FormActions";

export default function RouteBuilder(props: { appUrl: string; formId: string }) {
  return (
    <section>
      <h1>Routes</h1>
      <FormActions {...props} />
    </section>
  );
}
