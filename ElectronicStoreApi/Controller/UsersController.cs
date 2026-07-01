using ElectronicStoreApi.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStoreApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")] // تقييد جميع العمليات للمسؤولين فقط
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _db;

        public UsersController(AppDbContext db)
        {
            _db = db;
        }

        // ==========================================================
        // جلب جميع المستخدمين
        // GET /api/users
        // ==========================================================
        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _db.Users
                .Select(u => new
                {
                    u.Id,
                    FullName = u.FullName,
                    Email = u.Email,
                    Role = u.Role
                })
                .ToListAsync();

            return Ok(users);
        }

        // ==========================================================
        // حذف مستخدم (لا يسمح بحذف حسابات المشرفين الآخرين)
        // DELETE /api/users/{id}
        // ==========================================================
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _db.Users.FindAsync(id);

            if (user == null)
                return NotFound("User not found");

            // حماية إضافية: منع حذف المشرفين لتجنب إغلاق لوحة التحكم
            if (user.Role == "Admin")
                return BadRequest("Cannot delete an Administrator account.");

            _db.Users.Remove(user);
            await _db.SaveChangesAsync();

            return Ok(new { message = "User deleted successfully" });
        }
    }
}
