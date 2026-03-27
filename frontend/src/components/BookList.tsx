// BookList.tsx — Presentational component that renders the books table, controls, and pagination.
// It receives all data and callbacks as props and calls the right function when the user interacts.
// It does NOT store state of its own — it just displays what it's given.

import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Book } from '../types/Book';

type BookListProps = {
  books: Book[];
  currentPage: number;
  totalPages: number;
  pageSize: number;
  sortOrder: string;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSortToggle: () => void;
};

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
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const sortLabel =
    sortOrder === 'title_asc'
      ? 'Title (A → Z)'
      : sortOrder === 'title_desc'
      ? 'Title (Z → A)'
      : 'Sort by Title';

  // Named function (rather than inline onClick) because the button needs to do two things:
  // add to cart AND navigate to the cart page. Extracting it keeps the JSX readable.
  const handleAddToCart = (book: Book) => {
    addToCart({
      bookId: book.bookID,
      title: book.title ?? 'Unknown Title',
      price: book.price,
      quantity: 1,
    });
    navigate('/cart');
  };

  return (
    <div>
      {/* Controls bar */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-outline-primary" onClick={onSortToggle}>
          {sortLabel}
        </button>

        <div className="d-flex align-items-center gap-2">
          <label htmlFor="pageSize">Results per page:</label>
          <select
            id="pageSize"
            className="form-select form-select-sm w-auto"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={16}>16 (all)</option>
          </select>
        </div>
      </div>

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
            <th>Cart</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.bookID}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publisher}</td>
              <td>{book.isbn}</td>
              <td>{book.classification}</td>
              <td>{book.category}</td>
              <td>{book.pageCount}</td>
              <td>${book.price.toFixed(2)}</td>
              <td>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleAddToCart(book)}
                >
                  Add to Cart
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <nav>
        <ul className="pagination justify-content-center">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
          </li>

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

      <p className="text-center text-muted">
        Page {currentPage} of {totalPages}
      </p>
    </div>
  );
}

export default BookList;
