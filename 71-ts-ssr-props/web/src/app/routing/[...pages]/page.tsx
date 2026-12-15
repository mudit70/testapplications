import { withAppDirSsr } from "@/app/WithAppDirSsr";
import { getServerSideProps } from "@/lib/getServerSideProps";

import { routingComponents } from "./components";

const getData = withAppDirSsr(getServerSideProps);

type Params = { pages: string[] };

export default async function RoutingPage({ params }: { params: Promise<Params> }) {
  const { pages } = await params;
  const props = await getData({ params: { pages } } as never);
  const Component = await routingComponents[pages[0] as keyof typeof routingComponents]();
  return <Component {...(props as any)} />;
}
