# Technical Design Document: Obsidian-to-Astro Publishing System

## 1. Project Structure

We will adhere to the following directory structure:

```
project-root/
├── content/                # The Obsidian Vault
│   ├── posts/              # Markdown content files
│   └── assets/             # Images and media
├── src/
│   ├── components/         # Astro components (Header, Footer, etc.)
│   ├── layouts/            # Layouts (BaseLayout, BlogPostLayout)
│   ├── pages/              # Astro pages (index.astro, [slug].astro)
│   └── content/            # Astro Content Collections config (config.ts)
├── public/                 # Static assets
├── astro.config.mjs        # Astro configuration
├── tailwind.config.mjs     # Tailwind CSS configuration
├── package.json            # Dependencies
└── netlify.toml            # Netlify deployment config
```

## 2. Tech Stack

- **Framework**: Astro 4.0+
- **Styling**: Tailwind CSS
- **Markdown Processing**:
    - `remark-wiki-link`: For handling `[[wikilinks]]`.
    - `remark-gfm`: For GitHub Flavored Markdown.
    - Custom Remark/Rehype plugins for Callouts and Image embeds if necessary.
- **Deployment**: Netlify

## 3. Detailed Implementation Steps

### 3.1 Initialization
- Initialize Astro project using `npm create astro@latest`.
- Install Tailwind CSS integration: `npx astro add tailwind`.

### 3.2 Content Configuration
- Define an Astro Content Collection for `posts`.
- Configure `astro.config.mjs` to load content from the `content/` directory (outside `src/` requires specific configuration or symlinking/copying, but Astro v3/v4 supports custom content paths or we can keep `content` at root and reference it).
    - *Note*: Astro Content Collections typically live in `src/content`. To support an external "Vault" folder structure (like `content/` at root), we might need to configure the `content` directory location or use the `src/content` folder as the Vault root. For simplicity and standard Astro patterns, we will try to align with Astro's expectation or use configuration to point to the root `content` folder if possible, otherwise we will treat `src/content` as the vault location.
    - *Refined Approach*: We will use `src/content` as the primary location for the Obsidian Vault content to play nicely with Astro Content Collections. We can alias this in documentation.

### 3.3 Markdown Processing
- **Wikilinks**: Install `remark-wiki-link`.
    - Configure it to map page names to slugs.
    - Example: `[[My Page]]` -> `/posts/my-page`.
- **Images**: Obsidian uses `![[image.png]]`.
    - We need a plugin to transform this to standard Markdown image syntax `![image.png](./assets/image.png)` or handle it via `remark-wiki-link` if it supports image syntax.
- **Callouts**:
    - Obsidian uses `> [!INFO]`.
    - Use `remark-directive` and `rehype-plugin` to transform these into styled HTML `div`s.

### 3.4 Pages and Layouts
- **Layouts**:
    - `BaseLayout.astro`: Common `<html>`, `<head>`, `<body>`.
    - `PostLayout.astro`: Specific layout for blog posts.
- **Pages**:
    - `index.astro`: List of all posts.
    - `posts/[...slug].astro`: Dynamic route for individual posts.

### 3.5 Deployment
- Create `netlify.toml` with build settings.

## 4. Component Design

### 4.1 UI Components
- `Header`: Navigation.
- `Footer`: Copyright and links.
- `PostCard`: Preview of a post in the listing.
- `Callout`: Component to render callouts (if doing component-based rendering) or CSS classes for HTML output.

## 5. Risk Assessment & Mitigation
- **Wikilink Resolution**: Ensuring links resolve correctly when filenames have spaces or special characters.
    - *Mitigation*: Use a consistent slugification strategy matching Obsidian's internal logic or standard URL friendly slugs.
- **Image Paths**: Obsidian often stores images in a flat `attachments` folder or alongside notes.
    - *Mitigation*: We will assume a specific folder structure (e.g., `assets/`) or configure the build to look in the correct places.
