import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLinksValidator from 'starlight-links-validator';
import { sidebar } from './src/sidebar';

export default defineConfig({
  site: 'https://instructor-help.examind.io',
  trailingSlash: 'never',
  redirects: { '/': '/v1' },
  integrations: [
    starlight({
      title: 'EXAMIND Help Center',
      logo: {
        light: './src/assets/brand/logo-light.svg',
        dark: './src/assets/brand/logo-dark.svg',
        replacesTitle: true,
      },
      customCss: ['@fontsource-variable/roboto/wght.css', './src/styles/examind.css'],
      components: {
        Footer: './src/components/Footer.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      expressiveCode: { styleOverrides: { borderRadius: '0.5rem' } },
      routeMiddleware: './src/routeData.ts',
      sidebar,
      plugins: [starlightLinksValidator(), starlightImageZoom()],
    }),
  ],
});
