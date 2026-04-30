using System.Security.Cryptography;
using System.Text;
using API.Entities;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public static class Seed
{
    public static async Task SeedUsers(AppDbContext context)
    {
        if (await context.Users.AnyAsync()) return;

        var usernames = new List<string> { "zehra", "furkan", "yavuz" };

        var users = new List<AppUser>();

        foreach (var username in usernames)
        {
            using var hmac = new HMACSHA512();

            users.Add(new AppUser
            {
                UserName = username,
                PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes("123456")),
                PasswordSalt = hmac.Key
            });
        }

        context.Users.AddRange(users);
        await context.SaveChangesAsync();
    }
}