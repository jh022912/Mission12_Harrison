// CartPage.tsx — The shopping cart screen.
//
// Key features:
//   - Reads cart from CartContext (shared global state via useCart())
//   - Shows each item with its quantity, unit price, and subtotal
//   - Uses .reduce() to calculate the grand total
//   - "Continue Shopping" uses navigate(-1) — the browser's back button equivalent.
//     Since book list state lives in App.tsx (above the Router), returning here
//     restores the user to the exact page and filters they had before.
//   - Conditional rendering: empty cart message vs. full cart table

import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  // .reduce() collapses the cart array into a single total dollar amount.
  // Starts at 0 and adds each item's (price × quantity) as it iterates.
  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Shopping Cart</h1>

      {/* Conditional rendering: show empty message or the cart table */}
      {cart.length === 0 ? (
        <div className="alert alert-info">
          <p className="mb-2">Your cart is empty.</p>
          <button className="btn btn-primary" onClick={() => navigate(-1)}>
            ← Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Unit Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {/* .map() renders one row per cart item */}
              {cart.map((item) => (
                <tr key={item.bookId}>
                  <td>{item.title}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  {/* Subtotal = unit price × quantity, formatted to 2 decimal places */}
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.bookId)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="table-secondary fw-bold">
                <td colSpan={3} className="text-end">
                  Grand Total:
                </td>
                <td>${grandTotal.toFixed(2)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>

          {/* Action buttons */}
          <div className="d-flex gap-3 mt-3">
            {/* navigate(-1) pops the browser history stack — goes back to wherever the user
                was before navigating to the cart. Because the book list state lives in App.tsx,
                it was never lost, so they return to the exact same page and category filter. */}
            <button className="btn btn-primary" onClick={() => navigate(-1)}>
              ← Continue Shopping
            </button>

            <button className="btn btn-outline-danger" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
