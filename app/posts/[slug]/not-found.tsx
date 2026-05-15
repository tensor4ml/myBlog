import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { EmptyState } from "@/components/empty-state";

export default function PostNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-12">
        <EmptyState
          title="Post not found"
          description="The post you're looking for doesn't exist or has been removed."
        />
        <div className="flex justify-center mt-6">
          <Link
            href="/posts"
            className="inline-flex items-center text-sm text-accent hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all posts
          </Link>
        </div>
      </main>
    </div>
  );
}
