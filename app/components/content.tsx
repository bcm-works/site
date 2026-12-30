/** @jsx jsx */
/** @jsxFrag Fragment */
import { jsx, Fragment } from "@lumeland/ssx/jsx-runtime";
import { format } from "date-fns";
import type { PostData, SitePageData as SitePageDataBase } from "#app/types.ts";

export function PostList({ data }: { data: Lume.Data & SitePageDataBase }) {
  const page = data as Lume.Data & { search: { pages: (...args: string[]) => unknown[] }; SITE_BUILD_ID?: string };
  const posts = page.search.pages("type=post", "date=desc") as PostData[];

  return (
    <ul className="posts-list">
      {posts
        .filter((post) => post.url !== "/posts/")
        .map((post) => (
          <PostItem key={post.url} post={post} />
        ))}
    </ul>
  );
}

export function PostItem({ post, includeSummary = false }: { post: PostData; includeSummary?: boolean; key?: string }) {
  // Strip out HTML and Markdown Link formatting
  const content = (post.content ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .trim();

  // Limit the length of the content to 140 characters
  const summary = content.length > 140 ? `${content.slice(0, 137)}...` : content;

  return (
    <li className="post-item">
      <a className="post-item-link" href={post.url}>
        <span className="post-item-title">
          <span className="post-item-icon icon fa-fw fa-solid fa-newspaper" aria-hidden="true"></span>
          {post.title}
        </span>
        {includeSummary && summary && <span className="post-item-summary">{summary}</span>}
      </a>
      <div className="post-details">
        <PostInfo date={post.date} words={post.readingInfo?.words ?? 0} />
      </div>
    </li>
  );
}

export function PostInfo({ date, words }: { date: Date; words: number }) {
  return (
    <ul className="post-info print-gray">
      <li className="post-date">
        <span className="icon fa-fw fa-solid fa-calendar-days"></span>
        <span className="value">{format(date, "d LLL yyyy")}</span>
      </li>
      <li className="post-words">
        <span className="icon fa-fw fa-solid fa-file-lines"></span>
        <span className="value">{words} words</span>
      </li>
    </ul>
  );
}

export function PostHeading({ title }: { title: string }) {
  return <h2>{title}</h2>;
}

export function PostTags({ tags }: { tags: string[] }) {
  return (
    <ul className="tag-list print-hidden">
      {tags
        .filter((tag) => tag !== "Post")
        .sort()
        .map((tag) => (
          <li key={tag}>
            <TagLink tag={tag} />
          </li>
        ))}
    </ul>
  );
}

export function TagLink({ tag }: { tag: string }) {
  return (
    <a href={`/tags/${tag}/`} title={`View posts tagged with ${tag}`} className="link-tag">
      <span className="icon fa-fw fa-solid fa-tag" aria-hidden="true"></span>
      {tag}
    </a>
  );
}
