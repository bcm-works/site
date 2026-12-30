/** @jsx jsx */
/** @jsxFrag Fragment */
import { jsx, Fragment, renderComponent } from "@lumeland/ssx/jsx-runtime";
import { PageFrame } from "#app/components/layout.tsx";
import type { PostData } from "#app/types.ts";
import { PostItem } from "#app/components/content.tsx";

export default async function Tag(data: Lume.Data) {
  const page = data as Lume.Data & { search: { pages: (...args: string[]) => unknown[] } };
  const tag = page.url.replace("/tags/", "").replaceAll("/", "");
  const posts = page.search.pages(`tags*=${tag} type=post`, "date=desc") as PostData[];
  const items = await Promise.all(
    posts.filter((post) => post.url !== "/posts/").map((post) => renderComponent(PostItem({ post }))),
  );
  const content = `<ul class="posts-list">${items.join("")}</ul>`;

  return <PageFrame data={page} content={{ __html: content }} />;
}
