import {
  DocsPageLayout,
  gettingStartedSections,
  EXAMPLE_DOCS_LAST_UPDATED,
} from '@/components/common/docs';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Documentation',
  description: 'Getting started guide and documentation',
};

export default function DocsPage() {
  return (
    <DocsPageLayout
      title="Getting Started"
      lastUpdated={EXAMPLE_DOCS_LAST_UPDATED}
      sections={gettingStartedSections}
      description="Complete guide to help you get started with the project. Follow the steps below to set up your development environment."
      backHref="/"
      backText="Back to Home"
      footer={
        <div className="bg-muted/30 rounded-2xl p-8 text-center">
          <p className="text-muted-foreground mb-4 text-sm">Have questions or need help?</p>
          <div className="flex justify-center gap-4">
            <Link href="/docs/api">
              <Button variant="outline" className="h-9 text-xs">
                API Reference
              </Button>
            </Link>
            <Link href="https://github.com" target="_blank">
              <Button variant="outline" className="h-9 text-xs">
                GitHub
              </Button>
            </Link>
          </div>
        </div>
      }
    />
  );
}
