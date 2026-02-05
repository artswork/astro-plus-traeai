# Page Design Document: Obsidian-to-Astro Publishing System

## 1. Design Philosophy
- **Minimalist**: Focus on content readability.
- **Responsive**: Mobile-first design using Tailwind CSS.
- **Accessible**: High contrast, semantic HTML, ARIA labels.

## 2. Color Palette
- **Background**: White (`bg-white`) / Dark Mode (`bg-zinc-900`)
- **Text**: Zinc 900 (`text-zinc-900`) / Zinc 100 (`text-zinc-100`)
- **Accent**: Indigo 600 (`text-indigo-600`) for links and active states.
- **Borders**: Zinc 200 (`border-zinc-200`) / Zinc 800 (`border-zinc-800`)

## 3. Typography
- **Headings**: Sans-serif (Inter or system fonts) - Bold, tight tracking.
- **Body**: Serif (Merriweather or system serif) for long-form reading comfort.
- **Code**: Monospace (Fira Code or system mono).

## 4. Page Layouts

### 4.1 Home Page (`/`)
- **Header**:
    - Logo/Site Title (Left)
    - Navigation Links: Home, Tags, About (Right)
- **Hero Section**:
    - Title: "Digital Garden"
    - Subtitle: "Notes, thoughts, and explorations."
- **Recent Posts List**:
    - Grid layout (1 col mobile, 2 col tablet, 3 col desktop).
    - **Post Card**:
        - Title
        - Date
        - Excerpt (truncated)
        - Tags (pills)
- **Footer**:
    - Copyright
    - Social Links (GitHub, Twitter)

### 4.2 Blog Post Page (`/posts/[slug]`)
- **Header**: Same as Home.
- **Article Container**:
    - Max-width: `prose` (65ch) for optimal reading line length.
    - Centered.
- **Article Header**:
    - Title (H1)
    - Meta: Date, Author, Reading Time.
    - Tags.
- **Content**:
    - Rendered Markdown.
    - Styled blockquotes (Callouts).
    - Optimized images with captions.
- **Article Footer**:
    - "Back to Home" link.
    - Related posts (optional).

## 5. Components

### 5.1 Callouts (Obsidian Compatibility)
- **Info**: Blue border/bg.
- **Warning**: Yellow border/bg.
- **Error**: Red border/bg.
- **Success**: Green border/bg.

### 5.2 Wikilinks
- Styled as standard links but potentially with a distinct underline style to indicate internal linking.
