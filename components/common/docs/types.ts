import type { ReactNode } from 'react';

/**
 * Represents a section in documentation pages.
 * Used for building structured documentation with navigation.
 */
export type DocsSection = {
  /** Unique identifier for the section (used for anchor links) */
  value: string;
  /** Display title for the section */
  title: string;
  /** JSX content for the section */
  content: ReactNode;
  /** Optional child sections for nested navigation */
  children?: {
    value: string;
    title: string;
  }[];
};
