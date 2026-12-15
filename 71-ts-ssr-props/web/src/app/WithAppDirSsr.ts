import type { GetServerSideProps, GetServerSidePropsContext } from "next";
import { notFound, redirect } from "next/navigation";

// Runs a Pages Router getServerSideProps for an App Router page: its props, flattened.
export const withAppDirSsr =
  <T extends Record<string, unknown>>(getServerSideProps: GetServerSideProps<T>) =>
  async (context: GetServerSidePropsContext) => {
    const ssrResponse = await getServerSideProps(context);
    if ("redirect" in ssrResponse) redirect(ssrResponse.redirect.destination);
    if ("notFound" in ssrResponse) notFound();
    const props = await Promise.resolve(ssrResponse.props);
    return { ...props };
  };
