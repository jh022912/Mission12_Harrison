// types.ts — This file defines TypeScript types for the bookstore app.
// TypeScript types act as a "contract" — they tell the compiler what shape our data
// should have, so it can catch mistakes (like typos in property names) at compile time
// instead of at runtime in the browser.

// The Book type mirrors the shape of the JSON that our ASP.NET Core API sends back.
// .NET serializes property names to camelCase by default (e.g. BookID → bookID),
// so we use camelCase here to match the JSON keys exactly.
export type Book = {
  bookID: number;           // Unique identifier for each book (primary key in the DB)
  title: string | null;     // "string | null" means the value can be a string OR null
  author: string | null;
  publisher: string | null;
  isbn: string | null;      // International Standard Book Number
  classification: string | null;
  category: string | null;
  pageCount: number;        // Non-nullable — a book always has a page count
  price: number;            // Non-nullable — stored as a decimal number
};

// BooksResponse is the shape of the full API response from GET /api/Books.
// The API returns a wrapper object (not just a plain array) because we need
// both the current page of books AND the total count to calculate pagination.
export type BooksResponse = {
  books: Book[];       // Array of Book objects for the current page only
  totalCount: number;  // Total number of books in the entire database (used to calculate total pages)
};
