/** @jsx jsx */
/** @jsxFrag Fragment */
import { jsx, Fragment } from "@lumeland/ssx/jsx-runtime";
import { PageFrame } from "#app/components/layout.tsx";
import type { PostData } from "#app/types.ts";

export default function Tags(data: Lume.Data) {
  const page = data as Lume.Data & { search: { pages: (...args: string[]) => unknown[] } };
  const posts = page.search.pages("type=post") as PostData[];
  const tags = [...new Set(posts.flatMap((post) => post.tags ?? []))].filter((tag) => tag !== "Post").sort();

  return (
    <PageFrame
      data={page}
      content={
        <ul
          className="tag-list"
          dangerouslySetInnerHTML={{
            __html: tags
              .map(
                (tag) =>
                  `<li><a href="/tags/${tag}/" title="View posts tagged with ${tag}" class="link-tag">` +
                  `<span class="icon fa-fw fa-solid fa-tag" aria-hidden="true"></span>${tag}</a></li>`,
              )
              .join(""),
          }}
        />
      }
    />
  );
}
