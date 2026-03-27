using Microsoft.AspNetCore.Mvc;
using Mission12_Harrison.Data;

namespace Mission12_Harrison.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly BookstoreContext _context;

    public BooksController(BookstoreContext context)
    {
        _context = context;
    }

    // GET /api/Books?pageNum=1&pageSize=5&sortBy=title_asc&category=Classic&category=Biography
    // The [FromQuery] List<string>? category parameter lets the frontend send multiple category
    // values as repeated query params (e.g. category=Classic&category=Biography).
    // ASP.NET Core automatically binds them into a List<string>.
    [HttpGet]
    public IActionResult GetBooks(
        [FromQuery] int pageNum = 1,
        [FromQuery] int pageSize = 5,
        [FromQuery] string sortBy = "",
        [FromQuery] List<string>? category = null)
    {
        // AsQueryable() starts building the query without executing it yet (IQueryable pattern).
        // This lets us add conditions (like category filtering) before hitting the database.
        var query = _context.Books.AsQueryable();

        // Apply category filter BEFORE counting and paginating so the results are correct.
        // .Contains() on a List<string> translates to SQL WHERE Category IN (...).
        if (category != null && category.Any())
        {
            query = query.Where(b => b.Category != null && category.Contains(b.Category));
        }

        // Apply sorting
        query = sortBy switch
        {
            "title_asc"  => query.OrderBy(b => b.Title),
            "title_desc" => query.OrderByDescending(b => b.Title),
            _            => query
        };

        // Count AFTER filtering so pagination is calculated against filtered results.
        int totalCount = query.Count();

        var books = query
            .Skip((pageNum - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return Ok(new { books, totalCount });
    }

    // GET /api/Books/categories
    // Returns the list of distinct category values from the database, sorted alphabetically.
    // The frontend uses this to populate the category filter checkboxes.
    [HttpGet("categories")]
    public IActionResult GetCategories()
    {
        var categories = _context.Books
            .Select(b => b.Category)
            .Distinct()
            .OrderBy(c => c)
            .ToList();

        return Ok(categories);
    }
}
