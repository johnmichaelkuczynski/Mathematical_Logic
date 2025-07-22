import { allBooks } from "@shared/all-books";

export interface DocumentSection {
  id: string;
  title: string;
  content: string;
  level: number;
}

export function extractDocumentSections(bookIndex: number = 0): DocumentSection[] {
  return allBooks[bookIndex].sections.map((section: any) => ({
    ...section,
    level: 1
  }));
}

export function getFullDocumentContent(bookIndex: number = 0): string {
  const sections = extractDocumentSections(bookIndex);
  return sections.map(section => `${section.title}\n\n${section.content}`).join('\n\n');
}
