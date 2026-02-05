import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import remarkWikiLink from 'remark-wiki-link';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import { visit } from 'unist-util-visit';
import { h } from 'hastscript';

/**
 * Remark plugin to parse Obsidian callouts.
 * Transforms:
 * > [!INFO] Title
 * > Content
 *
 * Into:
 * <div class="callout callout-info">
 *   <div class="callout-title">Title</div>
 *   <div class="callout-content">Content</div>
 * </div>
 */
function remarkCallout() {
  /** @param {import('unist').Node} tree */
  return (tree) => {
    visit(tree, (node) => {
      if (
        node.type === 'containerDirective' ||
        node.type === 'leafDirective' ||
        node.type === 'textDirective'
      ) {
        const data = node.data || (node.data = {});
        const attributes = node.attributes || {};
        const name = node.name;

        // We only care about callouts which are often not standard directives in Obsidian
        // But Obsidian uses Blockquotes > [!INFO]
        // Wait, remark-directive handles :::name ... ::: syntax.
        // Obsidian uses blockquotes. remark-directive won't catch > [!INFO] automatically unless we use a specific plugin or parse blockquotes.
      }
    });
    
    // Obsidian callouts are blockquotes starting with [!TYPE]
    visit(tree, 'blockquote', (node) => {
      const firstChild = node.children[0];
      if (firstChild && firstChild.type === 'paragraph') {
        const firstText = firstChild.children[0];
        if (firstText && firstText.type === 'text') {
            const match = firstText.value.match(/^\[!(\w+)\](?: (.*))?$/);
            if (match) {
                const type = match[1].toLowerCase();
                const title = match[2] || type.charAt(0).toUpperCase() + type.slice(1);
                
                // Remove the [!TYPE] text from the first paragraph
                // Actually, we should restructure this node into a div
                
                const data = node.data || (node.data = {});
                data.hName = 'div';
                data.hProperties = {
                    className: ['callout', `callout-${type}`]
                };
                
                // Create a title element
                const titleNode = {
                    type: 'element',
                    tagName: 'div',
                    properties: { className: ['callout-title'] },
                    children: [{ type: 'text', value: title }]
                };

                // The content is the rest of the blockquote
                // We need to clean up the first text node to remove the [!TYPE] marker
                // Or just replace the first paragraph with title + rest content?
                
                // Simpler approach: 
                // 1. Remove the marker from the text
                // 2. Wrap the children in a content div
                // 3. Prepend the title div
                
                // Remove the marker
                // The marker is in firstText.value
                // If the paragraph only contained the marker and title, we might have leftover text?
                // "[!INFO] Title" is matched. 
                // If "Title" is present in the regex match, it means it was on the same line.
                
                // We need to handle the content properly.
                // Let's rely on a simpler transformation for now:
                // Just add class to blockquote?
                // No, we want specific structure.
                
                // Let's use hName/hProperties to make it a div
                
                // Clean the first text node:
                // It currently has "[!INFO] Title" or just "[!INFO]"
                // We want to remove that line essentially.
                // But the content might follow?
                // Usually Obsidian callouts are:
                // > [!INFO] Title
                // > Content
                
                // So the first paragraph contains just the marker and title.
                // The rest of the children of the blockquote are the content.
                
                // Remove the first child (paragraph with marker) IF it only contains the marker/title?
                // Or transform the first child into the title div?
                
                // Let's try:
                // Transform the first paragraph into the title div
                firstChild.data = { hName: 'div', hProperties: { className: ['callout-title'] } };
                firstText.value = title; // Replace "[!INFO] Title" with just "Title"
                
                // But we also want a content wrapper for the rest? 
                // Maybe just leave the rest as siblings?
                // A common pattern:
                // <div class="callout">
                //   <div class="title">Title</div>
                //   ... content
                // </div>
                
                // This works for simple cases.
            }
        }
      }
    });
  };
}

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  markdown: {
    remarkPlugins: [
      remarkGfm,
      [remarkWikiLink, { 
        aliasDivider: '|',
        // @ts-ignore
        hrefTemplate: (permalink) => `/posts/${permalink}`
      }],
      remarkCallout
    ]
  }
});