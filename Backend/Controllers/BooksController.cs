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

    // POST /api/Books
    // Adds a new book to the database. The book object is sent as JSON in the request body.
    // [FromBody] tells ASP.NET to deserialize the JSON body into a Book object.
    [HttpPost]
    public IActionResult AddBook([FromBody] Book newBook)
    {
        _context.Books.Add(newBook);
        _context.SaveChanges();
        return Ok(newBook);
    }

    // PUT /api/Books/{id}
    // Updates an existing book. Finds it by ID, then overwrites each field.
    // Returns 404 if no book with that ID exists.
    [HttpPut("{id}")]
    public IActionResult UpdateBook(int id, [FromBody] Book updatedBook)
    {
        var existing = _context.Books.Find(id);
        if (existing == null) return NotFound();
        existing.Title = updatedBook.Title;
        existing.Author = updatedBook.Author;
        existing.Publisher = updatedBook.Publisher;
        existing.ISBN = updatedBook.ISBN;
        existing.Classification = updatedBook.Classification;
        existing.Category = updatedBook.Category;
        existing.PageCount = updatedBook.PageCount;
        existing.Price = updatedBook.Price;
        _context.SaveChanges();
        return Ok(existing);
    }

    // DELETE /api/Books/{id}
    // Removes a book from the database by ID.
    // Returns 204 No Content on success (nothing to send back — the book is gone).
    [HttpDelete("{id}")]
    public IActionResult DeleteBook(int id)
    {
        var book = _context.Books.Find(id);
        if (book == null) return NotFound();
        _context.Books.Remove(book);
        _context.SaveChanges();
        return NoContent();
    }
}
