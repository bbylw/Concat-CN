import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2">
          <img src="/images/mark-dark.png" alt="" className="size-7 rounded-md" />
          <span className="font-bold tracking-tight">Concat</span>
          <span className="text-sm text-fd-muted-foreground">中文文档</span>
        </span>
      ),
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
