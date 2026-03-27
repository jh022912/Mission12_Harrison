using Microsoft.AspNetCore.Mvc;
using Mission11_Harrison.Data;

namespace Mission11_Harrison.Controllers;

// [ApiController] tells ASP.NET Core that this class handles HTTP API requests.
// It enables automatic model validation, better error responses, and [FromQuery] binding.
[ApiController]

// [Route("api/[controller]")] sets the base URL for this controller.
// [controller] is replaced with the class name minus "Controller", so this becomes "api/Books".
// The React frontend will call: http://localhost:5158/api/Books
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    // _context holds a reference to the database. The underscore is a convention for private fields.
    // It's readonly because we only set it once in the constructor and never change it.
    private readonly BookstoreContext _context;

    // This constructor is called by ASP.NET Core's dependency injection system.
    // When a request comes in, ASP.NET Core automatically creates a BookstoreContext
    // (using the connection string from appsettings.json) and passes it here.
    public BooksController(BookstoreContext context)
    {
        _context = context;
    }

    // [HttpGet] means this method runs when someone makes a GET request to api/Books.
    // The three parameters come from the URL query string (e.g. ?pageNum=2&pageSize=5&sortBy=title_asc).
    // Default values are used if the caller doesn't include them, so api/Books with no params
    // returns page 1 with 5 results in natural order.
    [HttpGet]
    public IActionResult GetBooks(
        [FromQuery] int pageNum = 1,       // Which page to return (1-indexed)
        [FromQuery] int pageSize = 5,      // How many books per page
        [FromQuery] string sortBy = "")    // Sort direction: "", "title_asc", or "title_desc"
    {
        // AsQueryable() starts building a database query without executing it yet.
        // EF Core uses "deferred execution" — it waits until we call .ToList() or .Count()
        // to actually send the SQL to the database. This lets us keep adding to the query first.
        var query = _context.Books.AsQueryable();

        // Apply sorting based on the sortBy parameter.
        // This switch expression checks the value of sortBy and picks the right ordering.
        // EF Core translates OrderBy/OrderByDescending into SQL "ORDER BY" clauses.
        query = sortBy switch
        {
            "title_asc"  => query.OrderBy(b => b.Title),           // A → Z
            "title_desc" => query.OrderByDescending(b => b.Title),  // Z → A
            _            => query  // Default: no sorting, returns books in natural DB order
        };

        // Count() executes a "SELECT COUNT(*)" query to get the total number of books
        // matching our query (before we apply pagination). The React frontend needs this
        // number to figure out how many page buttons to display (e.g. 16 books / 5 per page = 4 pages).
        int totalCount = query.Count();

        // Now apply pagination:
        // Skip() jumps past the books from previous pages.
        //   - Page 1: skip 0 books  (1-1)*5 = 0
        //   - Page 2: skip 5 books  (2-1)*5 = 5
        //   - Page 3: skip 10 books (3-1)*5 = 10
        // Take() limits the result to only pageSize books.
        // ToList() actually executes the SQL query and brings the results into memory.
        var books = query
            .Skip((pageNum - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        // Return an HTTP 200 OK response with a JSON object containing:
        // - books: the list of Book objects for this page
        // - totalCount: the total number of books in the database (so React can calculate pages)
        // The "new { ... }" syntax creates an anonymous object that gets serialized to JSON.
        return Ok(new
        {
            books,
            totalCount
        });
    }
}
