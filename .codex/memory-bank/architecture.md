# Project Architecture

## Overview

This project is a Markdown-powered blog built with Next.js App Router, TypeScript, React 19, and Tailwind CSS. Blog posts live as local Markdown files under `content/posts`, and the application renders a home page, a searchable post listing page, and individual post detail pages with related-post links.

## Runtime And Tooling

- Framework: Next.js 16 App Router
- Language: TypeScript
- UI: React 19 with Tailwind CSS
- Markdown metadata: `gray-matter`
- Markdown rendering: `next-mdx-remote/rsc`
- Icons: `lucide-react`
- Theme support: `next-themes`
- Package manager currently used locally: npm
- Deployment: GitHub Actions builds a static export from the `deploy` branch and publishes the `out/` artifact to GitHub Pages.

## Directory Structure

```text
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── posts/
│       ├── page.tsx
│       └── [slug]/
│           ├── not-found.tsx
│           └── page.tsx
├── components/
│   ├── empty-state.tsx
│   ├── header.tsx
│   ├── mdx-content.tsx
│   ├── post-card.tsx
│   ├── post-search.tsx
│   ├── related-posts.tsx
│   ├── theme-provider.tsx
│   ├── theme-toggle.tsx
│   └── ui/
├── content/
│   └── posts/
├── hooks/
├── lib/
│   ├── format.ts
│   ├── posts.ts
│   └── utils.ts
├── public/
├── styles/
├── components.json
├── .github/
│   └── workflows/
│       └── deploy.yml
├── next.config.mjs
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
├── postcss.config.mjs
└── tsconfig.json
```

Generated directories such as `.next/` and `node_modules/` are local build/dependency output and are not part of the source architecture.

## Routing

- `app/page.tsx` is the home page. It loads all post metadata, shows the newest post as the featured post, then shows recent posts and a link to the full archive.
- `app/posts/page.tsx` is the all-posts page. It loads post metadata and tags, then delegates search and tag filtering to `components/post-search.tsx`.
- `app/posts/[slug]/page.tsx` is the post detail route. It statically generates slugs from local Markdown files, renders the selected post, and displays related posts at the bottom.
- `app/posts/[slug]/not-found.tsx` handles missing post slugs.

## Blog Content Model

Markdown files are stored in `content/posts`. A post file can use frontmatter fields such as:

```yaml
---
title: "Post title"
description: "Short post summary"
date: "2026-04-28"
tags: ["nextjs", "react"]
coverImage: "/optional-image.jpg"
relatedPosts: ["another-post-slug"]
---
```

The filename provides the slug. For example, `content/posts/react-server-components.md` becomes `/posts/react-server-components`.

## Data Flow

`lib/posts.ts` is the source-of-truth module for reading blog content.

- `getAllPosts()` reads Markdown/MDX files from `content/posts`, parses frontmatter, builds excerpts, and sorts by newest date first.
- `getAllPostsMeta()` strips full Markdown content and returns lightweight post metadata.
- `getPostBySlug(slug)` returns a single full post.
- `getRelatedPosts(post)` uses explicit `relatedPosts` frontmatter first. If none exists, it falls back to shared tags, then recent posts.
- `getAllTags()` returns the unique tag list used by the posts page filters.
- `getPostsByTag(tag)` returns posts containing a specific tag.

## Components

- `components/header.tsx` provides site navigation and theme controls.
- `components/post-card.tsx` renders post previews for the home page and post list.
- `components/post-search.tsx` is a client component that filters posts by search text and selected tag.
- `components/mdx-content.tsx` maps Markdown/MDX elements to styled React components.
- `components/related-posts.tsx` renders links to related posts on detail pages.
- `components/empty-state.tsx` provides reusable empty-state UI.
- `components/ui/` contains generated reusable UI primitives.

## Styling

Global styles and theme tokens live in `app/globals.css`. Layouts are intentionally narrow and article-focused, with dark mode support routed through the theme provider. The app uses system fonts through CSS rather than `next/font/google`, keeping static builds independent from Google Fonts network fetches.

## Local Development

Install dependencies with:

```bash
npm install
```

Run the development server with:

```bash
npm run dev
```

The current dev server is expected to serve:

- Home: `http://localhost:3000`
- Post list: `http://localhost:3000/posts`

## Deployment

The app is configured for static export in `next.config.mjs` with `output: "export"`, unoptimized images, and trailing slashes. `app/layout.tsx` also prefixes metadata icon URLs with `NEXT_PUBLIC_BASE_PATH` because Next metadata icon URLs are emitted separately from normal route links.

GitHub Pages deployment runs from `.github/workflows/deploy.yml` when the `deploy` branch is pushed, or when the workflow is manually dispatched. The workflow installs dependencies with `npm ci`, runs `npm run build`, uploads the generated `out/` directory, and deploys it with GitHub Pages Actions.

For repository Pages, the workflow sets `NEXT_PUBLIC_BASE_PATH` to `/<repository-name>` by default so app routes and static assets resolve under the repository path. If deploying to a custom domain or user/organization Pages root, set the repository Actions variable `NEXT_PUBLIC_BASE_PATH` to `/` to disable a subpath base path.
