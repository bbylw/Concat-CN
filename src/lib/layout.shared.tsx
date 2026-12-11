import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { DocsLayoutProps } from 'fumadocs-ui/layouts/notebook';

function brandTitle() {
  return (
    <span className="inline-flex items-center gap-2">
      <img src="/images/mark-dark.png" alt="" width={28} height={28} className="size-7 rounded-lg ring-1 ring-white/10" />
      <span className="font-semibold tracking-tight">Concat</span>
      <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[11px] font-medium text-fd-muted-foreground">文档</span>
    </span>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: brandTitle(),
      url: '/',
    },
    links: [
      { text: '首页', url: '/', active: 'none' },
      { text: '功能', url: '/#features' },
      { text: '下载', url: '/#download' },
      { text: '文档', url: '/docs', active: 'url' },
    ],
    themeSwitch: { enabled: false },
    githubUrl: 'https://github.com/jub0t/Concat',
  };
}

export function docsOptions(): Omit<DocsLayoutProps, 'tree' | 'children'> {
  return {
    nav: {
      title: brandTitle(),
      url: '/',
      mode: 'top',
    },
    links: [
      { text: '首页', url: '/', active: 'none' },
      { text: '下载', url: '/docs/guide/download', active: 'url' },
      { text: 'MCP 接入', url: '/docs/transports/mcp', active: 'url' },
    ],
    themeSwitch: { enabled: false },
    githubUrl: 'https://github.com/jub0t/Concat',
  };
}
