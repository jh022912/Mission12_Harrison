namespace Mission11_Harrison.Data;

// Book.cs — This is a "model" class. It represents a single row in the Books table
// of the SQLite database. Entity Framework Core uses this class to automatically
// map database columns to C# properties so we can work with book data as objects
// instead of writing raw SQL queries.
public class Book
{
    // BookID is the primary key — every book in the database has a unique ID.
    // EF Core recognizes the "ID" suffix and automatically treats this as the primary key.
    public int BookID { get; set; }

    // The string? type means the value can be null (the ? makes it nullable).
    // In a real app you'd mark these required, but nullable is fine for this assignment.
    public string? Title { get; set; }
    public string? Author { get; set; }
    public string? Publisher { get; set; }

    // ISBN stands for International Standard Book Number — a unique identifier for books.
    public string? ISBN { get; set; }

    // Classification and Category describe what genre/type of book it is.
    public string? Classification { get; set; }
    public string? Category { get; set; }

    // PageCount is a non-nullable int because a book always has a number of pages.
    // In SQLite this column is stored as INTEGER.
    public int PageCount { get; set; }

    // Price is a non-nullable double. In SQLite this is stored as REAL (a decimal number).
    // We use double in C# because that's what EF Core maps SQLite REAL to by default.
    public double Price { get; set; }
}
