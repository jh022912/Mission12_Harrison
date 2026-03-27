using Microsoft.EntityFrameworkCore;

namespace Mission12_Harrison.Data;

// BookstoreContext.cs — This is the "DbContext". Think of it as the bridge between
// our C# code and the SQLite database. It inherits from DbContext (provided by
// Entity Framework Core) which gives it all the database querying capabilities.
//
// Any time a controller needs to talk to the database, it asks for a BookstoreContext
// via dependency injection, and ASP.NET Core automatically provides one.
public class BookstoreContext : DbContext
{
    // The constructor accepts DbContextOptions, which contains configuration details
    // like the connection string. These options are set up in Program.cs and passed in
    // automatically by ASP.NET Core's dependency injection system.
    // The ": base(options)" part sends those options up to the parent DbContext class.
    public BookstoreContext(DbContextOptions<BookstoreContext> options) : base(options) { }

    // DbSet<Book> represents the Books table in the database.
    // You can think of it like a list of all Book records that you can query, add, update, or delete.
    // EF Core sees the property name "Books" and knows to map it to the "Books" table in SQLite.
    public DbSet<Book> Books { get; set; }
}
