'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { DocsSection } from './types';

interface DocsPageLayoutProps {
  /** Page title */
  title: string;
  /** Last updated date string */
  lastUpdated: string;
  /** Array of documentation sections */
  sections: DocsSection[];
  /** Optional description shown below title */
  description?: React.ReactNode;
  /** Back link URL (default: "/") */
  backHref?: string;
  /** Back link text (default: "Back") */
  backText?: string;
  /** Footer content (optional) */
  footer?: React.ReactNode;
}

export function DocsPageLayout({
  title,
  lastUpdated,
  sections,
  description,
  backHref = '/',
  backText = 'Back',
  footer,
}: DocsPageLayoutProps) {
  const [activeSection, setActiveSection] = React.useState<string>(sections[0]?.value || '');

  const allSectionIds = React.useMemo(() => {
    return sections.flatMap((section) => [
      section.value,
      ...(section.children?.map((child) => child.value) || []),
    ]);
  }, [sections]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -35% 0px' }
    );

    allSectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [allSectionIds]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-background selection:bg-primary/20 relative min-h-screen">
      {/* Background decorations */}
      <div className="pointer-events-none fixed inset-0">
        <div className="bg-primary/5 absolute top-0 left-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-[500px] w-[500px] translate-y-1/2 rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl px-4 py-8 md:px-6 lg:py-16">
        {/* Header */}
        <header className="mb-8 md:mb-12">
          <Link href={backHref} className="mb-8 inline-block">
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground -ml-2 gap-2 pl-0 hover:bg-transparent"
            >
              <ArrowLeft className="h-4 w-4" />
              {backText}
            </Button>
          </Link>

          <div>
            <h1 className="text-foreground mb-6 text-2xl font-bold tracking-tight md:text-3xl lg:text-5xl">
              {title}
            </h1>
            <div className="text-muted-foreground mb-8 flex flex-wrap items-center gap-4 text-xs">
              <span className="bg-muted/50 border-border/50 flex items-center gap-1.5 rounded-full border px-3 py-1">
                <FileText className="h-3.5 w-3.5" />
                {sections.length} sections
              </span>
              <span className="bg-muted/50 border-border/50 flex items-center gap-1.5 rounded-full border px-3 py-1">
                <Calendar className="h-3.5 w-3.5" />
                Last updated: {lastUpdated}
              </span>
            </div>
            {description && (
              <div className="bg-muted/30 border-border/50 w-full overflow-hidden rounded-2xl border p-4 backdrop-blur-sm md:p-6">
                <div className="text-muted-foreground m-0 text-sm leading-relaxed break-all md:text-base">
                  {description}
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Sidebar navigation */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <div className="scrollbar-thin max-h-[calc(100vh-8rem)] space-y-2 overflow-y-auto pr-4">
                <div className="text-foreground mb-4 pl-3 text-sm font-semibold">Contents</div>
                <nav className="space-y-1">
                  {sections.map((section) => (
                    <div key={section.value} className="space-y-1">
                      <a
                        href={`#${section.value}`}
                        onClick={(e) => scrollToSection(e, section.value)}
                        className={cn(
                          'group flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-all duration-200',
                          activeSection === section.value
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                        )}
                      >
                        <span className="truncate">{section.title}</span>
                        {activeSection === section.value && (
                          <div className="bg-primary h-1.5 w-1.5 rounded-full" />
                        )}
                      </a>
                      {section.children && (
                        <div className="space-y-1 pl-4">
                          {section.children.map((child) => (
                            <a
                              key={child.value}
                              href={`#${child.value}`}
                              onClick={(e) => scrollToSection(e, child.value)}
                              className={cn(
                                'block truncate rounded-lg px-3 py-1.5 text-xs transition-all duration-200',
                                activeSection === child.value
                                  ? 'text-primary bg-primary/5 font-medium'
                                  : 'text-muted-foreground/80 hover:text-foreground hover:bg-muted/30'
                              )}
                            >
                              {child.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="space-y-8 pb-20 md:space-y-16 lg:col-span-9 lg:col-start-4">
            {sections.map((section, index) => (
              <section key={section.value} id={section.value} className="group scroll-mt-24">
                <div className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-20 -mx-4 mb-2 flex items-center gap-4 px-4 py-6 backdrop-blur md:-mx-0 md:px-0">
                  <span className="bg-primary/10 text-primary flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-sm font-bold opacity-50 transition-opacity group-hover:opacity-100">
                    {index + 1}
                  </span>
                  <h2 className="text-foreground group-hover:text-primary text-xl font-semibold tracking-tight transition-colors duration-300 md:text-2xl">
                    {section.title.replace(/^\d+\.\s*/, '')}
                  </h2>
                </div>

                <div
                  className={cn(
                    'prose prose-sm md:prose-base prose-neutral dark:prose-invert max-w-none',
                    'prose-p:text-muted-foreground prose-p:leading-7',
                    'prose-li:text-muted-foreground',
                    'prose-strong:text-foreground',
                    'border-border/30 group-hover:border-primary/20 border-l pl-4 transition-colors duration-500 md:pl-12'
                  )}
                >
                  {section.content}
                </div>
              </section>
            ))}

            {/* Footer */}
            {footer && <div className="border-border mt-20 border-t pt-16">{footer}</div>}
          </main>
        </div>
      </div>
    </div>
  );
}
