// Book.ts — TypeScript type that mirrors the JSON shape our ASP.NET Core API returns.
// .NET serializes PascalCase property names to camelCase (e.g. BookID → bookID),
// so we use camelCase here to match exactly.
export type Book = {
  bookID: number;
  title: string | null;
  author: string | null;
  publisher: string | null;
  isbn: string | null;
  classification: string | null;
  category: string | null;
  pageCount: number;
  price: number;
};

// BooksResponse wraps the paginated API response — we need both the books for
// the current page AND the total count to calculate how many page buttons to show.
export type BooksResponse = {
  books: Book[];
  totalCount: number;
};
