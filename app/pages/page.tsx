/** @jsx jsx */
/** @jsxFrag Fragment */
import { jsx, Fragment } from "@lumeland/ssx/jsx-runtime";
import { PageFrame } from "#app/components/layout.tsx";

export default function Home(data: Lume.Data) {
  const page = data as Lume.Data & { content: string };

  return (
    <PageFrame data={page}>
      <div
        className="page-content"
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </PageFrame>
  );
}
