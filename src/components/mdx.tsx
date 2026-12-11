import type { ComponentProps } from 'react';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { DocsBody } from 'fumadocs-ui/layouts/notebook/page';
import { RootProvider } from 'fumadocs-ui/provider/astro';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { MDXComponents } from 'mdx/types';
import { zhTranslations } from '@/lib/i18n';

function LocalizedDocsBody(props: ComponentProps<typeof DocsBody>) {
  return (
    <RootProvider
      pathname=""
      search={{ enabled: false }}
      theme={{ enabled: false }}
      i18n={i18nProvider(zhTranslations)}
    >
      <DocsBody {...props} />
    </RootProvider>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...components,
  } satisfies MDXComponents;
}

export default getMDXComponents({ wrapper: LocalizedDocsBody });
