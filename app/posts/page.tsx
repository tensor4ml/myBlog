import { getAllPostsMeta, getAllTags } from "@/lib/posts";
import { Header } from "@/components/header";
import { PostSearch } from "@/components/post-search";

export const metadata = {
  title: "All Posts | Minimal Blog",
  description: "Browse all blog posts about web development, TypeScript, React, and more.",
};

export default function PostsPage() {
  const posts = getAllPostsMeta();
  const tags = getAllTags();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-3">All Posts</h1>
          <p className="text-muted-foreground">
            {posts.length} article{posts.length !== 1 ? "s" : ""} about web
            development, TypeScript, and more.
          </p>
        </header>

        <PostSearch posts={posts} tags={tags} />
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <p className="text-sm text-muted-foreground text-center">
            Built with Next.js and MDX
          </p>
        </div>
      </footer>
    </div>
  );
}
