using API.Data;
using API.Helpers;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Controllers
builder.Services.AddControllers();

// EF Core + PostgreSQL
builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"));
});

// AutoMapper
builder.Services.AddAutoMapper(typeof(AutoMapperProfiles).Assembly);

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Swagger
app.UseSwagger();
app.UseSwaggerUI();

// HTTPS
app.UseHttpsRedirection();

// Map controllers
app.MapControllers();

// Apply migrations + seed data
using var scope = app.Services.CreateScope();
var services = scope.ServiceProvider;

try
{
    var context = services.GetRequiredService<DataContext>();

    // Apply migrations automatically (creates/updates tables)
    await context.Database.MigrateAsync();

    // Seed sample users (only if Users table is empty)
    await Seed.SeedUsers(context);
}
catch (Exception ex)
{
    Console.WriteLine("An error occurred during migration/seed:");
    Console.WriteLine(ex);
}

app.Run();