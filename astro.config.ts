import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';
import { sidebar } from './src/sidebar';

export default defineConfig({
  site: 'https://instructor-help.examind.io',
  trailingSlash: 'never',
  redirects: { '/': '/v1' },
  integrations: [
    starlight({
      title: 'EXAMIND Help Center',
      sidebar,
      plugins: [starlightLinksValidator()],
    }),
  ],
});
