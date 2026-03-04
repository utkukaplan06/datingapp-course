using API.Entities;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public static class Seed
{
    public static async Task SeedUsers(DataContext context)
    {
        if (await context.Users.AnyAsync()) return;

        var users = new List<AppUser>
        {
            new() { UserName = "zehra" },
            new() { UserName = "furkan" },
            new() { UserName = "yavuz" }
        };

        context.Users.AddRange(users);
        await context.SaveChangesAsync();
    }
}