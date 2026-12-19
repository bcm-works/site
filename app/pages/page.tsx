/** @jsx jsx */
/** @jsxFrag Fragment */
import { jsx, Fragment } from "@lumeland/ssx/jsx-runtime";
import { PageFrame } from "#app/components/layout.tsx";

export default function Home(data: Lume.Data) {
  const page = data as Lume.Data;
  const children = (data as Lume.Data & { children?: unknown }).children;
  const content = typeof children === "object" && children !== null && "__html" in children
    ? String((children as { __html?: unknown }).__html ?? "")
    : String(children ?? "");

  return (
    <PageFrame data={page} content={<div className="page-content" dangerouslySetInnerHTML={{ __html: content }} />} />
  );
}
