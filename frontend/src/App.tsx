// App.tsx — The root component of our React app.
// This component is responsible for:
//   1. Storing all the state (current page, page size, sort order, fetched books)
//   2. Fetching data from the API whenever the state changes
//   3. Passing data and callbacks down to child components via props ("prop drilling")
//
// We keep all state here so that one central place controls the data flow.
// Child components (like BookList) are kept "dumb" — they just display what they're given.

// useEffect: runs side effects (like fetching data) after React renders the component.
// useState: stores values that the component needs to remember between renders.
//           When a state value changes, React re-renders the component automatically.
import { useEffect, useState } from 'react';

// Import our TypeScript types so the compiler can validate our data shapes.
import type { Book, BooksResponse } from './types';

// Import the BookList component that will render the table and pagination controls.
import BookList from './components/BookList';

function App() {
  // books: the array of Book objects returned for the current page.
  // Starts as an empty array — gets filled in once the first fetch completes.
  const [books, setBooks] = useState<Book[]>([]);

  // totalCount: the total number of books in the entire database.
  // We need this to calculate how many page buttons to show.
  // e.g. 16 books / 5 per page = 4 pages total.
  const [totalCount, setTotalCount] = useState<number>(0);

  // pageNum: which page the user is currently viewing (starts at page 1).
  // When the user clicks a page button, we update this and a new fetch fires automatically.
  const [pageNum, setPageNum] = useState<number>(1);

  // pageSize: how many books to show per page (default is 5 per the assignment).
  // The user can change this with the dropdown selector.
  const [pageSize, setPageSize] = useState<number>(5);

  // sortOrder: controls how the books are sorted on the backend.
  //   ""           = no sort (natural database order)
  //   "title_asc"  = alphabetical A → Z
  //   "title_desc" = reverse alphabetical Z → A
  const [sortOrder, setSortOrder] = useState<string>('');

  // useEffect runs the fetch any time pageNum, pageSize, or sortOrder changes.
  // The array at the end — [pageNum, pageSize, sortOrder] — is the "dependency array".
  // React watches those values and re-runs this effect whenever any of them change.
  // It also runs once on the very first render (the initial page load).
  useEffect(() => {
    // Build the URL with query parameters so the backend knows which page,
    // how many results, and what sort order we want.
    fetch(
      `http://localhost:5158/api/Books?pageNum=${pageNum}&pageSize=${pageSize}&sortBy=${sortOrder}`
    )
      // .then() chains are Promise callbacks — they run when the async operation finishes.
      // First: convert the raw HTTP response into a JavaScript object using JSON parsing.
      .then((response) => response.json())
      // Second: store the parsed data in state so React re-renders with the new books.
      .then((data: BooksResponse) => {
        setBooks(data.books);           // Update the books shown in the table
        setTotalCount(data.totalCount); // Update the total so page count can be recalculated
      });
  }, [pageNum, pageSize, sortOrder]); // Re-run whenever any of these values change

  // Calculate how many page buttons to show.
  // Math.ceil rounds up so a partial last page still gets its own button.
  // e.g. 16 books / 5 per page = 3.2 → Math.ceil(3.2) = 4 pages
  const totalPages = Math.ceil(totalCount / pageSize);

  // handleSortToggle cycles through the three sort states each time it's called:
  //   "" → "title_asc" → "title_desc" → "" → ...
  // We also reset to page 1 so the user always sees the beginning of the sorted list.
  function handleSortToggle() {
    setSortOrder((prev) => {
      if (prev === '') return 'title_asc';
      if (prev === 'title_asc') return 'title_desc';
      return ''; // "title_desc" → back to unsorted
    });
    setPageNum(1); // Always go back to page 1 after changing sort order
  }

  // handlePageSizeChange is called when the user picks a new value from the dropdown.
  // We reset to page 1 so we don't accidentally show an empty page
  // (e.g. if you're on page 4 of 5-per-page and switch to 10-per-page, page 4 doesn't exist).
  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
    setPageNum(1);
  }

  // Render the page — a Bootstrap container with a heading and the BookList component.
  // All state values and handler functions are passed to BookList as "props" so
  // BookList can display the right data and wire up the right callbacks to user actions.
  return (
    <div className="container mt-4">
      <h1 className="mb-4">Online Bookstore</h1>
      <BookList
        books={books}                         // The current page's books to display
        currentPage={pageNum}                 // Needed to highlight the active page button
        totalPages={totalPages}               // Needed to know how many page buttons to render
        pageSize={pageSize}                   // Needed to set the dropdown to the right value
        sortOrder={sortOrder}                 // Needed to show the right label on the sort button
        onPageChange={setPageNum}             // Called when user clicks a page button
        onPageSizeChange={handlePageSizeChange} // Called when user changes the dropdown
        onSortToggle={handleSortToggle}       // Called when user clicks the sort button
      />
    </div>
  );
}

export default App;
