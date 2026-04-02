// BooksPage.tsx — The main "books" screen of the app.
//
// This page is responsible for:
//   1. Fetching books from the API (with pagination, sorting, and category filtering)
//   2. Laying out the page using Bootstrap Grid (col-md-3 sidebar / col-md-9 main content)
//   3. Rendering CartSummary, CategoryFilter, and BookList as child components
//
// All book-list state (pageNum, pageSize, etc.) is PASSED IN as props from App.tsx.
// This is intentional — keeping state in App.tsx (above the Router) means it survives
// when the user navigates to /cart and back. "Continue Shopping" returns them to exactly
// the same page and filters they had before.

import { useEffect, useState } from 'react';
import type { Book, BooksResponse } from '../types/Book';
import BookList from '../components/BookList';
import CategoryFilter from '../components/CategoryFilter';
import CartSummary from '../components/CartSummary';

// All props are the book-list state values and their setters, passed down from App.tsx.
type BooksPageProps = {
  pageNum: number;
  setPageNum: (n: number) => void;
  pageSize: number;
  setPageSize: (n: number) => void;
  sortOrder: string;
  setSortOrder: (s: string) => void;
  selectedCategories: string[];
  setSelectedCategories: (cats: string[]) => void;
};

function BooksPage({
  pageNum,
  setPageNum,
  pageSize,
  setPageSize,
  sortOrder,
  setSortOrder,
  selectedCategories,
  setSelectedCategories,
}: BooksPageProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);

  // Fetch books whenever page, size, sort, or category filter changes.
  // The dependency array ensures this re-runs automatically on any change.
  useEffect(() => {
    // Build category query params using .map() and .join() — the same pattern from the videos.
    // encodeURIComponent() makes category names with spaces URL-safe.
    const categoryParams = selectedCategories
      .map((c) => `category=${encodeURIComponent(c)}`)
      .join('&');

    const url = `https://mission13bookbackend-hxgvbqh6egd8eyhg.westus2-01.azurewebsites.net/api/Books?pageNum=${pageNum}&pageSize=${pageSize}&sortBy=${sortOrder}${
      selectedCategories.length ? `&${categoryParams}` : ''
    }`;

    const fetchBooks = async () => {
      try {
        const response = await fetch(url);
        const data: BooksResponse = await response.json();
        setBooks(data.books);
        setTotalCount(data.totalCount);
      } catch (error) {
        console.error('Error fetching books:', error);
      }
    };

    fetchBooks();
  }, [pageNum, pageSize, sortOrder, selectedCategories]);

  const totalPages = Math.ceil(totalCount / pageSize);

  function handleSortToggle() {
    setSortOrder(
      sortOrder === '' ? 'title_asc' : sortOrder === 'title_asc' ? 'title_desc' : ''
    );
    setPageNum(1);
  }

  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
    setPageNum(1);
  }

  function handleCategoryChange(cats: string[]) {
    setSelectedCategories(cats);
    setPageNum(1); // Reset to page 1 whenever the filter changes
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-3">Online Bookstore</h1>

      {/* Cart summary bar at the top of the page */}
      <CartSummary />

      {/* Bootstrap Grid: 3-column sidebar (CategoryFilter) + 9-column main (BookList).
          The "md" breakpoint means this two-column layout kicks in at medium screens and above.
          On smaller screens, the columns stack vertically automatically. */}
      <div className="row mt-3">
        <div className="col-md-3">
          <CategoryFilter
            selectedCategories={selectedCategories}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        <div className="col-md-9">
          <BookList
            books={books}
            currentPage={pageNum}
            totalPages={totalPages}
            pageSize={pageSize}
            sortOrder={sortOrder}
            onPageChange={setPageNum}
            onPageSizeChange={handlePageSizeChange}
            onSortToggle={handleSortToggle}
          />
        </div>
      </div>
    </div>
  );
}

export default BooksPage;
