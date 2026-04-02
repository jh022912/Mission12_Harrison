// App.tsx — The root of the application.
//
// Key design decisions:
//   1. CartProvider wraps everything so any page can read/write the cart via useCart().
//   2. BrowserRouter + Routes handles SPA navigation (no real page reloads).
//   3. Book list state (pageNum, pageSize, sortOrder, selectedCategories) lives HERE,
//      above the Router, so it survives navigating to /cart and back. This is "lifting
//      state up" — when the user clicks "Continue Shopping", they return to the exact
//      same page and filters they were on because the state never unmounted.

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import BooksPage from './pages/BooksPage';
import CartPage from './pages/CartPage';
import AdminBooksPage from './pages/AdminBooksPage';

function App() {
  // Book list state lives here (above the Router) so it persists across navigation.
  const [pageNum, setPageNum] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [sortOrder, setSortOrder] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <BooksPage
                pageNum={pageNum}
                setPageNum={setPageNum}
                pageSize={pageSize}
                setPageSize={setPageSize}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
              />
            }
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/adminbooks" element={<AdminBooksPage />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
