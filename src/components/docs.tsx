import { type SerializedPageTree, useFumadocsLoader } from 'fumadocs-core/source/client';
import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import {
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/notebook/page';
import { Provider, type ProviderProps } from '@/components/provider';
import { docsOptions } from '@/lib/layout.shared';

export interface DocsProps extends ProviderProps {
  tree: SerializedPageTree;
  title: string;
  description?: string;
  toc: TOCItemType[];
  markdownUrl?: string;
  githubUrl?: string;
}

export function Docs({ tree, title, description, toc, markdownUrl, githubUrl, children, ...props }: DocsProps) {
  const data = useFumadocsLoader({ tree });

  return (
    <Provider {...props}>
      <DocsLayout
        {...docsOptions()}
        tree={data.tree}
        sidebar={{ defaultOpenLevel: 1, collapsible: true }}
      >
        <DocsPage
          toc={toc}
          breadcrumb={{ includeRoot: true, includePage: true }}
          tableOfContent={{ style: 'clerk' }}
          tableOfContentPopover={{ style: 'clerk' }}
          footer={{ enabled: true }}
        >
          <DocsTitle>{title}</DocsTitle>
          <DocsDescription>{description}</DocsDescription>
          {(markdownUrl || githubUrl) && (
            <div className="flex flex-row items-center gap-2 border-b -mt-4 pb-6">
              {markdownUrl && <MarkdownCopyButton markdownUrl={markdownUrl} />}
              <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
            </div>
          )}
          {children}
        </DocsPage>
      </DocsLayout>
    </Provider>
  );
}
