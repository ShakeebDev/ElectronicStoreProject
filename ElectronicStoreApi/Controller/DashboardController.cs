using ElectronicStoreApi.Data;
using ElectronicStoreApi.DTOs.Dashboard;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStoreApi.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _db;

        public DashboardController(AppDbContext db)
        {
            _db = db;
        }

        // ==========================================================
        // إحصائيات لوحة التحكم (للمشرفين فقط - Admin Only)
        // ==========================================================
        [Authorize(Roles = "Admin")]
        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            var stats = new DashboardStatsDto
            {
                TotalUsers = await _db.Users.CountAsync(),
                TotalProducts = await _db.Products.CountAsync(),
                TotalOrders = await _db.Orders.CountAsync(),
                TotalSales = await _db.Orders
                    .SumAsync(o => (decimal?)o.TotalAmount) ?? 0
            };

            return Ok(stats);
        }
    }
}