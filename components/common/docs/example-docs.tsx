/**
 * Example documentation content.
 * This file demonstrates how to create documentation sections
 * using the DocsSection type and DocsPageLayout component.
 *
 * Usage:
 * 1. Import DocsSection type and create your sections array
 * 2. Use DocsPageLayout component with your sections
 * 3. Each section can contain JSX content with nested children
 */

import type { DocsSection } from './types';
import { CodeBlock } from '@/components/ui/code-block';
import {
  DocsTable,
  DocsTableHeader,
  DocsTableBody,
  DocsTableHead,
  DocsTableRow,
  DocsTableCell,
} from '@/components/ui/docs-table';

export const EXAMPLE_DOCS_LAST_UPDATED = '2024-12-29';

/**
 * Example: Getting Started documentation sections
 */
export const gettingStartedSections: DocsSection[] = [
  {
    value: 'introduction',
    title: '1. Introduction',
    content: (
      <div className="space-y-4 text-sm leading-relaxed">
        <div className="bg-muted/50 border-border/50 mb-6 rounded-lg border px-3 py-2">
          <p className="text-muted-foreground m-0">
            Welcome to the documentation. This guide will help you get started.
          </p>
        </div>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Quick Setup:</strong> Get running in minutes
          </li>
          <li>
            <strong>Configuration:</strong> Customize to your needs
          </li>
          <li>
            <strong>Best Practices:</strong> Follow recommended patterns
          </li>
        </ul>
      </div>
    ),
  },
  {
    value: 'installation',
    title: '2. Installation',
    content: (
      <div className="space-y-4 text-sm leading-relaxed">
        <h3
          id="2-1-prerequisites"
          className="text-foreground mt-6 mb-3 text-base font-semibold md:mt-8 md:mb-4 md:text-lg"
        >
          2.1 Prerequisites
        </h3>
        <ul className="list-disc space-y-2 pl-4 md:pl-5">
          <li>Node.js 18.17 or later</li>
          <li>pnpm 9.x (recommended)</li>
        </ul>

        <h3
          id="2-2-setup"
          className="text-foreground mt-6 mb-3 text-base font-semibold md:mt-8 md:mb-4 md:text-lg"
        >
          2.2 Setup
        </h3>
        <p className="text-muted-foreground mb-2">Clone and install dependencies:</p>
        <CodeBlock
          code={`git clone https://github.com/your-org/your-project.git
cd your-project
pnpm install`}
          language="bash"
        />

        <h3
          id="2-3-environment"
          className="text-foreground mt-6 mb-3 text-base font-semibold md:mt-8 md:mb-4 md:text-lg"
        >
          2.3 Environment Variables
        </h3>
        <p className="text-muted-foreground mb-2">Copy the example environment file:</p>
        <CodeBlock code={`cp .env.example .env.local`} language="bash" />

        <DocsTable>
          <DocsTableHeader>
            <DocsTableRow>
              <DocsTableHead>Variable</DocsTableHead>
              <DocsTableHead>Required</DocsTableHead>
              <DocsTableHead>Description</DocsTableHead>
            </DocsTableRow>
          </DocsTableHeader>
          <DocsTableBody>
            <DocsTableRow>
              <DocsTableCell className="font-mono text-xs">NEXT_PUBLIC_API_URL</DocsTableCell>
              <DocsTableCell>Yes</DocsTableCell>
              <DocsTableCell>Backend API base URL</DocsTableCell>
            </DocsTableRow>
            <DocsTableRow>
              <DocsTableCell className="font-mono text-xs">AUTH_MODE</DocsTableCell>
              <DocsTableCell>No</DocsTableCell>
              <DocsTableCell>Authentication mode (cookie-session | access-token)</DocsTableCell>
            </DocsTableRow>
          </DocsTableBody>
        </DocsTable>
      </div>
    ),
    children: [
      { value: '2-1-prerequisites', title: '2.1 Prerequisites' },
      { value: '2-2-setup', title: '2.2 Setup' },
      { value: '2-3-environment', title: '2.3 Environment Variables' },
    ],
  },
  {
    value: 'usage',
    title: '3. Basic Usage',
    content: (
      <div className="space-y-4 text-sm leading-relaxed">
        <p>Start the development server:</p>
        <CodeBlock code={`pnpm dev`} language="bash" />
        <p className="text-muted-foreground">
          Open{' '}
          <a href="http://localhost:3000" className="text-primary hover:underline">
            http://localhost:3000
          </a>{' '}
          in your browser.
        </p>

        <div className="mt-4 rounded-lg border border-yellow-500/20 bg-yellow-500/10 px-3 py-2 text-yellow-600 dark:text-yellow-400">
          <p className="m-0 text-sm">
            <strong>Note:</strong> Make sure your environment variables are configured before
            starting.
          </p>
        </div>
      </div>
    ),
  },
];

/**
 * Example: API Reference documentation sections
 */
export const apiReferenceSections: DocsSection[] = [
  {
    value: 'overview',
    title: '1. Overview',
    content: (
      <div className="space-y-4 text-sm leading-relaxed">
        <div className="bg-muted/50 border-border/50 rounded-lg border px-3 py-2">
          <p className="text-muted-foreground m-0">
            API reference documentation for the service layer.
          </p>
        </div>
        <ul className="list-disc space-y-2 pl-4 md:pl-5">
          <li>
            <strong>Base URL:</strong>{' '}
            <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">/api/v1</code>
          </li>
          <li>
            <strong>Authentication:</strong> Bearer token or session cookie
          </li>
          <li>
            <strong>Content-Type:</strong>{' '}
            <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
              application/json
            </code>
          </li>
        </ul>
      </div>
    ),
  },
  {
    value: 'authentication',
    title: '2. Authentication',
    content: (
      <div className="space-y-4 text-sm leading-relaxed">
        <h3
          id="2-1-login"
          className="text-foreground mt-6 mb-3 text-base font-semibold md:mt-8 md:mb-4 md:text-lg"
        >
          2.1 Login
        </h3>
        <p className="text-muted-foreground mb-2">
          <strong>POST</strong>{' '}
          <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
            /api/v1/auth/login
          </code>
        </p>
        <CodeBlock
          code={`{
  "email": "user@example.com",
  "password": "your-password"
}`}
          language="json"
        />

        <h3
          id="2-2-logout"
          className="text-foreground mt-6 mb-3 text-base font-semibold md:mt-8 md:mb-4 md:text-lg"
        >
          2.2 Logout
        </h3>
        <p className="text-muted-foreground mb-2">
          <strong>POST</strong>{' '}
          <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
            /api/v1/auth/logout
          </code>
        </p>
        <p className="text-muted-foreground text-xs">
          No request body required. Clears session/token.
        </p>
      </div>
    ),
    children: [
      { value: '2-1-login', title: '2.1 Login' },
      { value: '2-2-logout', title: '2.2 Logout' },
    ],
  },
];
