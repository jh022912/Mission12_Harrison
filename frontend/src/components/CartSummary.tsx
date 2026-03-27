// CartSummary.tsx — A compact cart overview shown at the top of the BooksPage.
//
// NEW BOOTSTRAP FEATURE #2: Bootstrap Badge
// The cart button shows a "badge" — a small pill-shaped number — indicating how many
// items are in the cart. Classes used: badge, bg-danger, rounded-pill
// This was NOT covered in the class videos — it's the second of two new Bootstrap features.
//
// This component uses the arrow function style (const CartSummary = () => {}) rather
// than the function declaration style. Both are valid — React is trending toward arrow functions.

import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartSummary = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  // .reduce() collapses the cart array to a single total.
  // Starts at 0, adds each item's (price × quantity) as it goes.
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="d-flex justify-content-end align-items-center gap-3 p-2 bg-light rounded border mb-2">
      <span className="text-muted">
        {itemCount === 0 ? 'Your cart is empty' : `Total: $${total.toFixed(2)}`}
      </span>

      {/* Bootstrap Badge — NEW Bootstrap feature #2 (not covered in class videos)
          The badge sits inside the button and shows the live cart item count.
          rounded-pill gives it the pill shape; bg-danger makes it red. */}
      <button
        className="btn btn-outline-dark btn-sm"
        onClick={() => navigate('/cart')}
      >
        🛒 View Cart
        <span className="badge bg-danger rounded-pill ms-2">
          {itemCount}
        </span>
      </button>
    </div>
  );
};

export default CartSummary;
