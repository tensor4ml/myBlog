import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  coverImage?: string;
  relatedPosts?: string[];
  content: string;
  excerpt: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  coverImage?: string;
  relatedPosts?: string[];
  excerpt: string;
}

function getExcerpt(content: string, maxLength: number = 160): string {
  // Remove markdown formatting
  const plainText = content
    .replace(/#{1,6}\s/g, "") // Remove headers
    .replace(/\*\*|__/g, "") // Remove bold
    .replace(/\*|_/g, "") // Remove italic
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Remove links
    .replace(/`{1,3}[^`]+`{1,3}/g, "") // Remove code
    .replace(/\n/g, " ") // Replace newlines with spaces
    .trim();

  if (plainText.length <= maxLength) return plainText;
  return plainText.slice(0, maxLength).trim() + "...";
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const posts = fileNames
    .filter((fileName) => /\.(md|mdx)$/.test(fileName))
    .map((fileName) => {
      const slug = fileName.replace(/\.(md|mdx)$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        description: data.description || "",
        date: data.date || new Date().toISOString(),
        tags: data.tags || [],
        coverImage: data.coverImage,
        relatedPosts: data.relatedPosts,
        content,
        excerpt: getExcerpt(content),
      } as Post;
    });

  // Sort posts by date (newest first)
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getAllPostsMeta(): PostMeta[] {
  return getAllPosts().map(({ content, ...meta }) => meta);
}

export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug) || null;
}

export function getRelatedPosts(post: Post, limit: number = 3): PostMeta[] {
  const allPosts = getAllPostsMeta();

  // If post has explicit related posts, use those
  if (post.relatedPosts && post.relatedPosts.length > 0) {
    const relatedSlugs = post.relatedPosts.slice(0, limit);
    return allPosts.filter((p) => relatedSlugs.includes(p.slug));
  }

  // Otherwise, find posts with matching tags
  const postTags = new Set(post.tags);
  const postsWithMatchingTags = allPosts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      matchCount: p.tags.filter((tag) => postTags.has(tag)).length,
    }))
    .filter((p) => p.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount)
    .slice(0, limit)
    .map((p) => p.post);

  // If no matching tags, return most recent posts
  if (postsWithMatchingTags.length === 0) {
    return allPosts.filter((p) => p.slug !== post.slug).slice(0, limit);
  }

  return postsWithMatchingTags;
}

export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagsSet = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });
  return Array.from(tagsSet).sort();
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPostsMeta().filter((post) => post.tags.includes(tag));
}
