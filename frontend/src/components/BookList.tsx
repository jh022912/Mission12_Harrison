// BookList.tsx — A "presentational" component. It receives all data and callbacks
// as props from App.tsx and renders the UI. It does NOT store any state of its own —
// it just displays what it's given and calls the right function when the user interacts.
//
// This pattern (keeping state in the parent, display logic in the child) is called
// "prop drilling" and makes components easier to understand and reuse.

import type { Book } from '../types';

// BookListProps defines every prop this component accepts.
// TypeScript enforces that the parent (App.tsx) passes exactly these props
// with the correct types — it will show a compile error if anything is missing or wrong.
type BookListProps = {
  books: Book[];                          // The current page of books to display in the table
  currentPage: number;                    // Which page is currently active (for highlighting)
  totalPages: number;                     // Total number of pages (controls how many buttons appear)
  pageSize: number;                       // Current results-per-page value (controls the dropdown)
  sortOrder: string;                      // Current sort state (controls the sort button label)
  onPageChange: (page: number) => void;   // Callback: called with the new page number when clicked
  onPageSizeChange: (size: number) => void; // Callback: called with the new size when dropdown changes
  onSortToggle: () => void;               // Callback: called when the sort button is clicked
};

// Destructure all props directly in the function signature for clean, readable code.
function BookList({
  books,
  currentPage,
  totalPages,
  pageSize,
  sortOrder,
  onPageChange,
  onPageSizeChange,
  onSortToggle,
}: BookListProps) {

  // Derive a human-readable label for the sort button based on the current sortOrder value.
  // This is a ternary chain — it reads like "if sortOrder is title_asc, show A→Z;
  // else if it's title_desc, show Z→A; otherwise show the default label."
  const sortLabel =
    sortOrder === 'title_asc'
      ? 'Title (A → Z)'
      : sortOrder === 'title_desc'
      ? 'Title (Z → A)'
      : 'Sort by Title';

  return (
    <div>
      {/* Controls bar: sort button on the left, results-per-page dropdown on the right.
          Bootstrap's d-flex and justify-content-between space them to opposite ends. */}
      <div className="d-flex justify-content-between align-items-center mb-3">

        {/* Sort button — clicking it calls onSortToggle in App.tsx which cycles the sort state */}
        <button className="btn btn-outline-primary" onClick={onSortToggle}>
          {sortLabel}
        </button>

        {/* Results per page selector — the <label> and <select> are linked by the "htmlFor"/"id" pair */}
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="pageSize">Results per page:</label>
          <select
            id="pageSize"
            className="form-select form-select-sm w-auto"
            value={pageSize}  // "Controlled" input — React controls what's displayed
            // When the user picks a new option, convert the string value to a number
            // and pass it up to App.tsx via the onPageSizeChange callback.
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={16}>16 (all)</option>
          </select>
        </div>
      </div>

      {/* Books table styled with Bootstrap classes:
          table-striped = alternating row shading for readability
          table-bordered = borders between cells
          table-dark on thead = dark header row */}
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>ISBN</th>
            <th>Classification</th>
            <th>Category</th>
            <th>Pages</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {/* .map() loops over the books array and returns one <tr> element for each book.
              The "key" prop is required by React — it uses it internally to efficiently
              update only the rows that changed instead of re-rendering the whole table. */}
          {books.map((book) => (
            <tr key={book.bookID}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publisher}</td>
              <td>{book.isbn}</td>
              <td>{book.classification}</td>
              <td>{book.category}</td>
              <td>{book.pageCount}</td>
              {/* .toFixed(2) formats the price to always show 2 decimal places (e.g. $9.99) */}
              <td>${book.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination — Bootstrap's "pagination" class styles the <ul> as a row of page buttons.
          justify-content-center centers the buttons horizontally. */}
      <nav>
        <ul className="pagination justify-content-center">

          {/* Previous button — the "disabled" class grays it out and blocks clicks on page 1 */}
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1} // Also disable at the HTML level for accessibility
            >
              Previous
            </button>
          </li>

          {/* Generate one numbered button for each page.
              Array.from({ length: totalPages }, (_, i) => i + 1) creates [1, 2, 3, ...totalPages].
              The "active" Bootstrap class highlights the button for the current page. */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <li
              key={page}
              className={`page-item ${page === currentPage ? 'active' : ''}`}
            >
              <button className="page-link" onClick={() => onPageChange(page)}>
                {page}
              </button>
            </li>
          ))}

          {/* Next button — disabled when we're already on the last page */}
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>

      {/* Simple summary text below the pagination buttons */}
      <p className="text-center text-muted">
        Page {currentPage} of {totalPages}
      </p>
    </div>
  );
}

export default BookList;
