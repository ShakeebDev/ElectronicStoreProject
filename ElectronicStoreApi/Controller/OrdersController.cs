using ElectronicStoreApi.Data;
using ElectronicStoreApi.DTOs.Order;
using ElectronicStoreApi.Models;
using ElectronicStoreApi.Models.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ElectronicStoreApi.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _db;

        public OrdersController(AppDbContext db)
        {
            _db = db;
        }

        // دالة مساعدة لاستخراج معرف المستخدم بأمان من Claims التوكن بمختلف تسمياتها (NameIdentifier أو sub)
        private int? GetCurrentUserId()
        {
            var claim = User.FindFirst(ClaimTypes.NameIdentifier) 
                        ?? User.FindFirst("http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier")
                        ?? User.FindFirst("sub");

            if (claim == null || !int.TryParse(claim.Value, out var userId))
            {
                return null;
            }
            return userId;
        }

        // ==========================================================
        // إتمام عملية الشراء (Checkout)
        // ==========================================================
        [Authorize]
        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout(CreateOrderDto dto)
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            // جلب السلة مع المنتجات
            var cart = await _db.Carts
                .Include(c => c.Items)
                .ThenInclude(i => i.Product)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (cart == null)
                return NotFound("Cart not found");

            if (!cart.Items.Any())
                return BadRequest("Cart is empty");

            decimal total = 0;
            var orderItems = new List<OrderItem>();

            foreach (var item in cart.Items)
            {
                if (item.Product == null)
                    continue;

                total += item.Product.Price * item.Quantity;

                orderItems.Add(new OrderItem
                {
                    ProductId = item.ProductId,
                    Quantity = item.Quantity,
                    UnitPrice = item.Product.Price
                });
            }

            // إنشاء الطلب وحفظ عنوان الشحن القادم من الفرونت إند (Address أو shippingAddress)
            var order = new Order
            {
                UserId = userId.Value,
                TotalAmount = total,
                Status = OrderStatus.Pending,
                OrderItems = orderItems,
                OrderDate = DateTime.Now
            };

            _db.Orders.Add(order);

            // تفريغ سلة المشتريات بعد الشراء الناجح
            _db.CartItems.RemoveRange(cart.Items);
            await _db.SaveChangesAsync();

            return Ok(new
            {
                message = "Order created successfully",
                orderId = order.Id,
                total = order.TotalAmount
            });
        }

        // ==========================================================
        // جلب طلباتي (My Orders)
        // ==========================================================
        [Authorize]
        [HttpGet("my-orders")]
        public async Task<IActionResult> GetMyOrders()
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            var orders = await _db.Orders
                .Where(o => o.UserId == userId.Value)
                .Include(o => o.OrderItems)
                .ThenInclude(i => i.Product)
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();

            // تحويل الطلبات إلى DTO مع فحص null للمنتجات لتفادي أخطاء NullReferenceException
            var result = orders.Select(order => new OrderResponseDto
            {
                Id = order.Id,
                OrderDate = order.OrderDate,
                TotalAmount = order.TotalAmount,
                Status = order.Status.ToString(),
                Items = order.OrderItems
                    .Select(item => new OrderItemResponseDto
                    {
                        ProductId = item.ProductId,
                        ProductName = item.Product != null ? item.Product.Name : "منتج غير معروف أو محذوف",
                        Quantity = item.Quantity,
                        UnitPrice = item.UnitPrice
                    })
                    .ToList()
            }).ToList();

            return Ok(result);
        }

        // ==========================================================
        // جلب تفاصيل طلب معين للمستخدم
        // ==========================================================
        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetOrderById(int id)
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            var order = await _db.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(i => i.Product)
                .FirstOrDefaultAsync(o => o.Id == id && o.UserId == userId.Value);

            if (order == null)
                return NotFound("Order not found");

            var result = new OrderResponseDto
            {
                Id = order.Id,
                OrderDate = order.OrderDate,
                TotalAmount = order.TotalAmount,
                Status = order.Status.ToString(),
                Items = order.OrderItems
                    .Select(item => new OrderItemResponseDto
                    {
                        ProductId = item.ProductId,
                        ProductName = item.Product != null ? item.Product.Name : "منتج غير معروف أو محذوف",
                        Quantity = item.Quantity,
                        UnitPrice = item.UnitPrice
                    })
                    .ToList()
            };

            return Ok(result);
        }

        // ==========================================================
        // جلب جميع طلبات المتجر (للمشرفين فقط - Admin Only)
        // ==========================================================
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _db.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(i => i.Product)
                .Include(o => o.User)
                .OrderByDescending(o => o.OrderDate)
                .ToListAsync();

            var result = orders.Select(order => new
            {
                order.Id,
                order.OrderDate,
                order.TotalAmount,
                order.Status,
                CustomerName = order.User != null ? order.User.FullName : "عميل غير معروف",
                CustomerEmail = order.User != null ? order.User.Email : "—",
                Items = order.OrderItems.Select(i => new
                {
                    i.ProductId,
                    ProductName = i.Product != null ? i.Product.Name : "منتج غير معروف أو محذوف",
                    i.Quantity,
                    i.UnitPrice
                })
            });

            return Ok(result);
        }

        // ==========================================================
        // تحديث حالة الطلب (للمشرفين فقط - Admin Only)
        // ==========================================================
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, UpdateOrderStatusDto dto)
        {
            var order = await _db.Orders.FindAsync(id);

            if (order == null)
                return NotFound("Order not found");

            if (!Enum.TryParse<OrderStatus>(dto.Status, true, out var status))
            {
                return BadRequest("Invalid order status");
            }

            order.Status = status;
            await _db.SaveChangesAsync();

            return Ok(new { message = "Order status updated" });
        }
    }
}
