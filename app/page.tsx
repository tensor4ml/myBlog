import Link from "next/link";
import { getAllPostsMeta } from "@/lib/posts";
import { Header } from "@/components/header";
import { PostCard } from "@/components/post-card";
import { EmptyState } from "@/components/empty-state";

export default function HomePage() {
  const posts = getAllPostsMeta();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Thoughts on code, design, and building things
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A personal blog about web development, TypeScript, React, and the
            ever-evolving world of frontend engineering.
          </p>
        </section>

        {/* Featured Post */}
        {featuredPost ? (
          <section className="mb-12">
            <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Latest Post
            </h2>
            <PostCard post={featuredPost} featured />
          </section>
        ) : null}

        {/* Recent Posts */}
        {recentPosts.length > 0 ? (
          <section>
            <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Recent Posts
            </h2>
            <div className="space-y-8">
              {recentPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            {posts.length > 4 && (
              <div className="mt-8 pt-8 border-t border-border">
                <Link
                  href="/posts"
                  className="inline-flex items-center text-accent font-medium hover:underline"
                >
                  View all posts
                  <svg
                    className="ml-1 h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            )}
          </section>
        ) : null}

        {/* Empty State */}
        {posts.length === 0 && (
          <EmptyState
            title="No posts yet"
            description="Check back soon for new content. Posts will appear here once published."
          />
        )}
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
