// books.api.ts — Centralized API functions for book CRUD operations.
// Used by AdminBooksPage to add, update, and delete books.
// The base URL is defined once so a single change updates every function.

import type { Book } from '../types/Book';

const API_URL = 'https://mission13bookbackend-hxgvbqh6egd8eyhg.westus2-01.azurewebsites.net/api/Books';

// Fetch all books for the admin table (no pagination — show everything).
export const fetchAllBooks = async (): Promise<Book[]> => {
    const response = await fetch(`${API_URL}?pageSize=1000&pageNum=1`);
    if (!response.ok) throw new Error('Failed to fetch books');
    const data = await response.json();
    return data.books;
};

// POST /api/Books — adds a new book, returns the saved book (with its new bookID).
export const addBook = async (newBook: Omit<Book, 'bookID'>): Promise<Book> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook),
    });
    if (!response.ok) throw new Error('Failed to add book');
    return await response.json();
};

// PUT /api/Books/{id} — updates an existing book, returns the updated book.
export const updateBook = async (id: number, updatedBook: Book): Promise<Book> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedBook),
    });
    if (!response.ok) throw new Error('Failed to update book');
    return await response.json();
};

// DELETE /api/Books/{id} — removes a book. Returns void (204 No Content from the API).
export const deleteBook = async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete book');
};
