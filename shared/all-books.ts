// Import all separate book files
import { bookContent as content1, type BookContent, type BookSection } from './book-content';
import { bookContent as content2 } from './book-content-2';
import { bookContent as content3 } from './book-content-3';
import { bookContent as content4 } from './book-content-4';

// All books array for dynamic loading based on tab selection
export const allBooks: BookContent[] = [content1, content2, content3, content4];



// Function to get full document content as a string
export function getFullDocumentContent(bookIndex: number = 0): string {
  const book = allBooks[bookIndex];
  return book.sections.map((section: BookSection) => 
    `${section.title}\n\n${section.content}`
  ).join('\n\n\n');
}