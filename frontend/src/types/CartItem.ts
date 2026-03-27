// CartItem.ts — Defines the shape of a single item in the shopping cart.
// This is the same pattern as a model class in .NET — a contract that says
// any cart item must have exactly these fields with these types.
export interface CartItem {
  bookId: number;    // Matches the book's bookID so we can detect duplicates
  title: string;
  price: number;
  quantity: number;  // Tracks how many of this book the user has added
}
