// AdminBooksPage.tsx — Admin interface for managing books in the database.
//
// State design:
//   showAddForm: boolean   — toggles NewBookForm visibility
//   editingBook: Book|null — null = not editing; a Book object = show EditBookForm pre-populated
//
// After any mutation (add/edit/delete), we re-fetch the full list so the table stays in sync.

import { useEffect, useState } from 'react';
import type { Book } from '../types/Book';
import { fetchAllBooks, deleteBook } from '../api/books.api';
import NewBookForm from '../components/NewBookForm';
import EditBookForm from '../components/EditBookForm';
import { Link } from 'react-router-dom';

function AdminBooksPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [showAddForm, setShowAddForm] = useState<boolean>(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    const loadBooks = async () => {
        try {
            setLoading(true);
            const data = await fetchAllBooks();
            setBooks(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBooks();
    }, []);

    const handleDelete = async (bookId: number) => {
        const confirmed = window.confirm('Are you sure you want to delete this book?');
        if (!confirmed) return;
        try {
            await deleteBook(bookId);
            // Optimistic UI update — remove from local state immediately without re-fetching.
            setBooks((prev) => prev.filter((b) => b.bookID !== bookId));
        } catch {
            alert('Failed to delete book. Please try again.');
        }
    };

    if (loading) return <p className="container mt-4">Loading books...</p>;
    if (error) return <p className="container mt-4 text-danger">Error: {error}</p>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>Admin — Manage Books</h1>
                <Link to="/" className="btn btn-outline-secondary">
                    ← Back to Store
                </Link>
            </div>

            {/* Add form — shown when showAddForm is true, hidden when false */}
            {showAddForm && (
                <NewBookForm
                    onSuccess={() => {
                        setShowAddForm(false);
                        loadBooks();
                    }}
                    onCancel={() => setShowAddForm(false)}
                />
            )}

            {/* Edit form — shown when a book is selected for editing */}
            {editingBook && (
                <EditBookForm
                    book={editingBook}
                    onSuccess={() => {
                        setEditingBook(null);
                        loadBooks();
                    }}
                    onCancel={() => setEditingBook(null)}
                />
            )}

            {/* Add button — only visible when no form is open */}
            {!showAddForm && !editingBook && (
                <button
                    className="btn btn-success mb-3"
                    onClick={() => setShowAddForm(true)}
                >
                    + Add Book
                </button>
            )}

            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((book) => (
                        <tr key={book.bookID}>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.category}</td>
                            <td>${book.price.toFixed(2)}</td>
                            <td>
                                <button
                                    className="btn btn-sm btn-warning me-2"
                                    onClick={() => setEditingBook(book)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDelete(book.bookID)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminBooksPage;
