import {
  DocsPageLayout,
  apiReferenceSections,
  EXAMPLE_DOCS_LAST_UPDATED,
} from '@/components/common/docs';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'API Reference',
  description: 'API documentation and reference',
};

export default function ApiDocsPage() {
  return (
    <DocsPageLayout
      title="API Reference"
      lastUpdated={EXAMPLE_DOCS_LAST_UPDATED}
      sections={apiReferenceSections}
      description="Complete API reference documentation for the service layer."
      backHref="/docs"
      backText="Back to Docs"
      footer={
        <div className="bg-muted/30 rounded-2xl p-8 text-center">
          <p className="text-muted-foreground mb-4 text-sm">Need more help with the API?</p>
          <div className="flex justify-center gap-4">
            <Link href="/docs">
              <Button variant="outline" className="h-9 text-xs">
                Getting Started
              </Button>
            </Link>
          </div>
        </div>
      }
    />
  );
}
