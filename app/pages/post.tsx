/** @jsx jsx */
/** @jsxFrag Fragment */
import { jsx, Fragment } from "@lumeland/ssx/jsx-runtime";
import { PageFrame } from "#app/components/layout.tsx";
import type { PostData } from "#app/types.ts";
import { PostHeading, PostInfo, PostTags } from "#app/components/content.tsx";

export default function Post(data: Lume.Data) {
  const page = data as Lume.Data & PostData;
  const children = (data as Lume.Data & { children?: unknown }).children;
  const content =
    typeof children === "object" && children !== null && "__html" in children
      ? String((children as { __html?: unknown }).__html ?? "")
      : String(children ?? "");

  return (
    <PageFrame
      data={page}
      content={[
        <PostHeading title={page.title} />,
        <PostInfo date={page.date} words={page.readingInfo?.words ?? 0} />,
        <PostTags tags={page.tags ?? []} />,
        <div className="post-content" dangerouslySetInnerHTML={{ __html: content }} />,
      ]}
    />
  );
}
