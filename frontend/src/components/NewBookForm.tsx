// NewBookForm.tsx — Blank form for adding a new book.
// The parent (AdminBooksPage) decides what to do after success or cancel via callback props.

import { useState } from 'react';
import type { Book } from '../types/Book';
import { addBook } from '../api/books.api';

interface NewBookFormProps {
    onSuccess: () => void;
    onCancel: () => void;
}

function NewBookForm({ onSuccess, onCancel }: NewBookFormProps) {
    const [formData, setFormData] = useState<Omit<Book, 'bookID'>>({
        title: '',
        author: '',
        publisher: '',
        isbn: '',
        classification: '',
        category: '',
        pageCount: 0,
        price: 0,
    });

    // One handler for every input field — [e.target.name] picks the right key dynamically.
    // Number inputs are converted so they don't end up stored as strings.
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.type === 'number' ? Number(e.target.value) : e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await addBook(formData);
        onSuccess();
    };

    return (
        <div className="card mb-4">
            <div className="card-header">
                <h5 className="mb-0">Add New Book</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label">Title</label>
                            <input
                                className="form-control"
                                type="text"
                                name="title"
                                value={formData.title ?? ''}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Author</label>
                            <input
                                className="form-control"
                                type="text"
                                name="author"
                                value={formData.author ?? ''}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Publisher</label>
                            <input
                                className="form-control"
                                type="text"
                                name="publisher"
                                value={formData.publisher ?? ''}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">ISBN</label>
                            <input
                                className="form-control"
                                type="text"
                                name="isbn"
                                value={formData.isbn ?? ''}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Classification</label>
                            <input
                                className="form-control"
                                type="text"
                                name="classification"
                                value={formData.classification ?? ''}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Category</label>
                            <input
                                className="form-control"
                                type="text"
                                name="category"
                                value={formData.category ?? ''}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Page Count</label>
                            <input
                                className="form-control"
                                type="number"
                                name="pageCount"
                                value={formData.pageCount}
                                onChange={handleChange}
                                min={1}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Price ($)</label>
                            <input
                                className="form-control"
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min={0}
                                step={0.01}
                                required
                            />
                        </div>
                    </div>
                    <div className="mt-3 d-flex gap-2">
                        <button type="submit" className="btn btn-primary">
                            Save Book
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={onCancel}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default NewBookForm;
