using ElectronicStoreApi.Data;
using ElectronicStoreApi.DTOs.Cart;
using ElectronicStoreApi.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ElectronicStoreApi.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class CartController : ControllerBase
    {
        private readonly AppDbContext _db;

        public CartController(AppDbContext db)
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
        // إضافة منتج إلى سلة المشتريات
        // POST /api/cart/add
        // ==========================================================
        [Authorize]
        [HttpPost("add")]
        public async Task<IActionResult> AddToCart(AddToCartDto dto)
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            // البحث عن السلة
            var cart = await _db.Carts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserId == userId.Value);

            // إذا لم توجد سلة، نقوم بإنشائها
            if (cart == null)
            {
                cart = new Cart
                {
                    UserId = userId.Value
                };
                _db.Carts.Add(cart);
                await _db.SaveChangesAsync();
            }

            // البحث عن المنتج داخل السلة
            var existingItem = cart.Items.FirstOrDefault(x => x.ProductId == dto.ProductId);

            if (existingItem != null)
            {
                existingItem.Quantity += dto.Quantity;
            }
            else
            {
                cart.Items.Add(new CartItem
                {
                    ProductId = dto.ProductId,
                    Quantity = dto.Quantity
                });
            }

            await _db.SaveChangesAsync();
            return Ok("Added To Cart");
        }

        // ==========================================================
        // جلب سلة المشتريات الحالية للمستخدم
        // GET /api/cart
        // ==========================================================
        [Authorize]
        [HttpGet]
        public async Task<IActionResult> GetCart()
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            var cart = await _db.Carts
                .Include(c => c.Items)
                .ThenInclude(i => i.Product)
                .FirstOrDefaultAsync(c => c.UserId == userId.Value);

            // إذا لم تكن هناك سلة بعد، نرجع كائن سلة فارغ لتفادي الأخطاء في الفرونت إند
            if (cart == null)
            {
                return Ok(new CartResponseDto
                {
                    Id = 0,
                    UserId = userId.Value,
                    Items = new System.Collections.Generic.List<CartItemResponseDto>()
                });
            }

            var result = new CartResponseDto
            {
                Id = cart.Id,
                UserId = cart.UserId,
                Items = cart.Items
                    .Where(i => i.Product != null) // تصفية العناصر التي قد تكون منتجاتها حذفت
                    .Select(i => new CartItemResponseDto
                    {
                        ProductId = i.ProductId,
                        ProductName = i.Product!.Name,
                        Price = i.Product.Price,
                        Quantity = i.Quantity
                    })
                    .ToList()
            };

            return Ok(result);
        }

        // ==========================================================
        // تحديث كمية منتج في السلة
        // PUT /api/cart/update
        // ==========================================================
        [Authorize]
        [HttpPut("update")]
        public async Task<IActionResult> UpdateCart(UpdateCartDto dto)
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            var cart = await _db.Carts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserId == userId.Value);

            if (cart == null)
                return NotFound("Cart not found");

            var item = cart.Items.FirstOrDefault(i => i.ProductId == dto.ProductId);

            if (item == null)
                return NotFound("Product not found in cart");

            if (dto.Quantity <= 0)
            {
                return BadRequest("Quantity must be greater than zero");
            }

            item.Quantity = dto.Quantity;
            await _db.SaveChangesAsync();

            return Ok(new { message = "Cart updated successfully" });
        }

        // ==========================================================
        // حذف منتج من السلة
        // DELETE /api/cart/remove/{productId}
        // ==========================================================
        [Authorize]
        [HttpDelete("remove/{productId}")]
        public async Task<IActionResult> RemoveFromCart(int productId)
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            var cart = await _db.Carts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserId == userId.Value);

            if (cart == null)
                return NotFound("Cart not found");

            var item = cart.Items.FirstOrDefault(i => i.ProductId == productId);

            if (item == null)
                return NotFound("Product not found in cart");

            cart.Items.Remove(item);
            _db.CartItems.Remove(item);
            await _db.SaveChangesAsync();

            return Ok(new { message = "Product removed from cart" });
        }

        // ==========================================================
        // تفريغ السلة بالكامل
        // DELETE /api/cart/clear
        // ==========================================================
        [Authorize]
        [HttpDelete("clear")]
        public async Task<IActionResult> ClearCart()
        {
            var userId = GetCurrentUserId();
            if (userId == null)
                return Unauthorized("User authorization claims are invalid.");

            var cart = await _db.Carts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserId == userId.Value);

            if (cart == null)
                return NotFound("Cart not found");

            _db.CartItems.RemoveRange(cart.Items);
            await _db.SaveChangesAsync();

            return Ok(new { message = "Cart cleared successfully" });
        }
    }
}
