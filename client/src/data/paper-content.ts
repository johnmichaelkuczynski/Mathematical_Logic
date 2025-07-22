export { allBooks } from "@shared/all-books";
// Export first book as paperContent for backwards compatibility
import { allBooks } from "@shared/all-books";
export const paperContent = allBooks[0];
