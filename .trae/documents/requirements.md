# Product Requirements Document: Obsidian-to-Astro Publishing System

## 1. Product Overview

### 1.1 Purpose
A streamlined content publishing system that enables writing in Obsidian with automatic deployment to a static website built with Astro.

### 1.2 Target Users
- Writers, bloggers, and content creators who prefer Markdown
- Technical writers and documentation authors
- Anyone seeking a local-first writing workflow with version control

### 1.3 Value Proposition
Combine the best-in-class writing experience of Obsidian with the performance and flexibility of Astro static sites, all backed by Git version control and automated deployment.

## 2. System Architecture

### 2.1 Core Components
1. **Content Layer**: Obsidian vault (local Markdown files)
2. **Version Control**: GitHub repository
3. **Build System**: Astro static site generator
4. **Deployment**: Netlify hosting
5. **Development Tools**: Local dev server with permalink preview

### 2.2 Data Flow
```
Writer → Obsidian → Git commit (via plugin) → GitHub →
Netlify webhook → Astro build → Static HTML → Live site
```

## 3. Functional Requirements

### 3.1 Content Management
- **FR-1.1**: Support standard Markdown syntax in Obsidian
- **FR-1.2**: Preserve frontmatter metadata (title, date, tags, etc.)
- **FR-1.3**: Handle Obsidian-specific features (wikilinks, embeds, callouts)
- **FR-1.4**: Support image and media file references
- **FR-1.5**: Maintain content organization (folders/collections)

### 3.2 Version Control Integration
- **FR-2.1**: Obsidian Git plugin configured for auto-commit or manual commit
- **FR-2.2**: Standard Git workflow (commit, push, pull)
- **FR-2.3**: Support for branch-based workflows (optional)
- **FR-2.4**: Conflict resolution handling

### 3.3 Build & Generation
- **FR-3.1**: Astro project configured to read from content directory
- **FR-3.2**: Transform Markdown to HTML pages
- **FR-3.3**: Generate static assets (CSS, JS, images)
- **FR-3.4**: Create RSS/sitemap (optional)
- **FR-3.5**: Apply templates and layouts consistently

### 3.4 Deployment
- **FR-4.1**: Automatic builds triggered by GitHub commits
- **FR-4.2**: Build status notifications
- **FR-4.3**: Deploy previews for branches (optional)
- **FR-4.4**: Rollback capability
- **FR-4.5**: Custom domain support

### 3.5 Local Development
- **FR-5.1**: Run Astro dev server locally
- **FR-5.2**: Hot reload on content changes
- **FR-5.3**: Permalink generation and preview
- **FR-5.4**: Local permalink opener tool/script

## 4. Technical Requirements

### 4.1 Repository Structure
```
project-root/
├── content/          # Obsidian vault (or symlink)
│   ├── posts/
│   └── assets/
├── src/
│   ├── layouts/
│   ├── components/
│   └── pages/
├── public/
├── astro.config.mjs
├── package.json
└── netlify.toml
```

### 4.2 Dependencies
- Node.js (v18+)
- Astro (v4+)
- Obsidian with Git plugin
- GitHub account
- Netlify account

### 4.3 Content Processing
- **TR-1**: Convert Obsidian wikilinks `[[page]]` to proper links
- **TR-2**: Process image embeds `![[image.png]]`
- **TR-3**: Transform callouts to HTML equivalents
- **TR-4**: Parse frontmatter for metadata
- **TR-5**: Handle relative paths correctly

### 4.4 Build Configuration
- **TR-6**: Astro content collections for type-safe content
- **TR-7**: Markdown plugins (remark/rehype) for processing
- **TR-8**: Image optimization
- **TR-9**: Build output optimization (minification, bundling)

## 5. User Workflows

### 5.1 Writing & Publishing Flow
1. Open Obsidian vault
2. Create or edit Markdown file
3. Add frontmatter metadata
4. Save file
5. Commit via Obsidian Git (manual or auto)
6. Push to GitHub
7. Netlify automatically builds and deploys
8. Content goes live

### 5.2 Preview Flow
1. Make local content changes
2. Run local Astro dev server
3. View changes at localhost
4. Use permalink opener to jump to specific pages
5. Iterate until satisfied
6. Commit and push when ready

### 5.3 Maintenance Flow
1. Update Astro dependencies
2. Modify templates/components
3. Test locally
4. Deploy via Git commit

## 6. Non-Functional Requirements

### 6.1 Performance
- Build time: < 2 minutes for typical blog (100 posts)
- Page load time: < 2 seconds
- Lighthouse score: 90+ across all metrics

### 6.2 Reliability
- 99.9% uptime (via Netlify SLA)
- Automated backups via Git history
- No data loss on failed deployments

### 6.3 Usability
- Zero build commands needed after initial setup
- Clear error messages for build failures
- Intuitive local preview system

### 6.4 Maintainability
- Well-documented configuration
- Clear separation of content and code
- Standard tooling (no custom build scripts)

## 7. Configuration Specifications

### 7.1 Obsidian Git Plugin Settings
```yaml
Auto-commit interval: 10 minutes (configurable)
Auto-pull interval: 10 minutes (configurable)
Commit message: "vault backup: {{date}}"
```

### 7.2 Astro Configuration
```javascript
// Content collections enabled
// Markdown processing with remark-obsidian
// Output: static
// Base URL: custom domain or netlify.app
```

### 7.3 Netlify Configuration
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"
```

## 8. Success Metrics
- **Time to publish**: < 5 minutes from save to live
- **Build success rate**: > 95%
- **User errors**: < 1 per 10 publishes
- **Content portability**: 100% (plain Markdown)
