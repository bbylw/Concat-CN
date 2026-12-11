import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Concat 中文文档';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

// GitHub info for the upstream project (Concat)
export const gitConfig = {
  user: 'jub0t',
  repo: 'Concat',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
