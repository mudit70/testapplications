import type { GetServerSideProps } from "next";
import { useRouter } from "next/router";

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: { home: "/routing" } };
};

export default function Legacy({ home }: { home: string }) {
  const router = useRouter();
  return (
    <button type="button" onClick={() => router.push(`${home}/forms`)}>
      Open forms
    </button>
  );
}
