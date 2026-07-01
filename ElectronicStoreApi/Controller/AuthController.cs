using ElectronicStoreApi.Data;
using ElectronicStoreApi.DTOs.Auth;
using ElectronicStoreApi.Models;
using ElectronicStoreApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStoreApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly JwtService _jwtService;
        private readonly PasswordHasher _passwordHasher;

        // حقن الخدمات المطلوبة
        public AuthController(
            AppDbContext db,
            JwtService jwtService,
            PasswordHasher passwordHasher)
        {
            _db = db;
            _jwtService = jwtService;
            _passwordHasher = passwordHasher;
        }

        // ==========================================
        // Register (إنشاء حساب جديد مشفر)
        // ==========================================
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            // التحقق من وجود البريد مسبقاً
            var existingUser = await _db.Users
                .FirstOrDefaultAsync(x => x.Email == dto.Email);

            if (existingUser != null)
            {
                return BadRequest("Email already exists");
            }

            // تشفير كلمة المرور قبل حفظها
            string hashedPassword = _passwordHasher.HashPassword(dto.Password);

            // إنشاء مستخدم جديد
            var user = new User
            {
                FullName = dto.FullName,
                Email = dto.Email,
                PasswordHash = hashedPassword,
                Role = "Customer"
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            return Ok(new { Message = "User Registered Successfully" });
        }

        // ==========================================
        // Login (التحقق من كلمة المرور المشفرة)
        // ==========================================
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            // البحث عن المستخدم بالبريد فقط أولاً
            var user = await _db.Users
                .FirstOrDefaultAsync(x => x.Email == dto.Email);

            // التحقق من وجود المستخدم وصحة الهاش
            if (user == null || !_passwordHasher.VerifyPassword(user.PasswordHash, dto.Password))
            {
                return Unauthorized("Invalid Email Or Password");
            }

            // إنشاء التوكن
            var token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                Token = token,
                UserId = user.Id,
                Name = user.FullName,
                Email = user.Email,
                Role = user.Role
            });
        }

        // ==========================================
        // Current User
        // ==========================================
        [Authorize]
        [HttpGet("me")]
        public IActionResult GetCurrentUser()
        {
            var email = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Email)?.Value;
            return Ok(new { Email = email });
        }

        // ==========================================
        // Admin Area Test
        // ==========================================
        [Authorize(Roles = "Admin")]
        [HttpGet("admin")]
        public IActionResult AdminArea()
        {
            return Ok("Welcome Admin");
        }
    }
}