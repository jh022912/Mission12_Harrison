using Microsoft.EntityFrameworkCore;
using Mission12_Harrison.Data;

// Program.cs is the entry point of the ASP.NET Core app.
// It has two jobs:
//   1. Register "services" — things the app needs (database, controllers, CORS)
//   2. Set up the middleware "pipeline" — how incoming HTTP requests are handled

// WebApplication.CreateBuilder sets up the app with default configuration,
// including reading from appsettings.json, environment variables, etc.
var builder = WebApplication.CreateBuilder(args);

// AddControllers() tells the app to look for classes marked with [ApiController]
// and automatically route HTTP requests to the right methods in those classes.
builder.Services.AddControllers();

// AddDbContext registers our BookstoreContext with ASP.NET Core's dependency injection system.
// This means whenever a controller constructor asks for a BookstoreContext, the framework
// automatically creates one and provides it — we never have to call "new BookstoreContext()" ourselves.
// UseSqlite() tells EF Core to use SQLite as the database engine, and reads the connection
// string (the file path to Bookstore.sqlite) from the "BookstoreConnection" key in appsettings.json.
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BookstoreConnection")));

// CORS = Cross-Origin Resource Sharing.
// Browsers block JavaScript from calling APIs on a different "origin" (different port counts!).
// Our React app runs on localhost:3000 and our API runs on localhost:5158 — different origins.
// This policy tells the browser it's safe to allow requests from localhost:3000.
// Without this, the browser would block every fetch() call in our React app.
builder.Services.AddCors(options =>
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins(
                  "http://localhost:3000",
                  "http://localhost:5173",
                  "https://ashy-pond-021b9e11e.6.azurestaticapps.net"
              ) // Allow requests from local dev and the deployed frontend
              .AllowAnyHeader()                     // Allow any request headers (e.g. Content-Type)
              .AllowAnyMethod()));                   // Allow GET, POST, PUT, DELETE, etc.

// Build() finalizes the app configuration and creates the WebApplication object
// that we use to configure the HTTP request pipeline below.
var app = builder.Build();

// UseCors() activates the CORS policy we defined above.
// IMPORTANT: This must come BEFORE MapControllers() so that CORS headers are added
// to every response before the controller processes the request.
app.UseCors("AllowReact");

// MapControllers() registers the routing for all controller classes.
// When a request comes in (e.g. GET /api/Books), it finds the matching
// controller method and calls it.
app.MapControllers();

// Run() starts the web server and begins listening for incoming HTTP requests.
// The app will keep running until it's stopped (Ctrl+C or the process is killed).
app.Run();
