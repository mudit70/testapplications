import type { GetServerSidePropsContext, GetServerSidePropsResult } from "next";

import { pageProps } from "./pageProps";

export async function getServerSideProps(
  context: GetServerSidePropsContext,
): Promise<GetServerSidePropsResult<Record<string, unknown>>> {
  const pages = context.params?.pages;
  if (!Array.isArray(pages) || pages.length === 0) {
    return { notFound: true };
  }
  const result = await pageProps(pages[0]);
  return {
    props: {
      appUrl: "/routing",
      ...result.props,
    },
  };
}
