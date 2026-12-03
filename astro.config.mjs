// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Bonmotic's public website (Dec 2026): the homepage and other marketing
// pages are plain Astro pages in src/pages; Help and Guides are Starlight
// pages written in Markdown in src/content/docs. The Builder app lives
// separately at app.bonmotic.com.
export default defineConfig({
  // The main address. Used for the sitemap, canonical links and link
  // previews. Pages are plain HTML, so search engines and AI tools can
  // read them without running any scripts.
  site: 'https://bonmotic.com',
  integrations: [
    starlight({
      title: 'Bonmotic',
      description: 'Help and guides for Bonmotic, the email builder that turns any email into an editable one.',
      logo: { src: './src/assets/logo.svg', alt: 'Bonmotic' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/starlight.css'],
      // Help says how to use Bonmotic; Guides answer questions people
      // search for, whether or not they use it.
      sidebar: [
        { label: 'Help', items: [{ autogenerate: { directory: 'help' } }] },
        // Guides: add this group back once the first guide is published
        // (an empty group shows as a bare heading).
        // { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
      ],
      social: [
        { icon: 'email', label: 'Email Bonmotic', href: 'mailto:hello@bonmotic.com' },
      ],
    }),
  ],
});
