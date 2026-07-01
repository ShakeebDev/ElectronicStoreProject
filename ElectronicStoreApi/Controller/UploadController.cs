using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace TestApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")] // تقييد رفع الصور للمشرفين فقط لحماية مساحة الخادم
    public class UploadController : ControllerBase
    {
        // قائمة الامتدادات المسموح بها للصور فقط
        private static readonly string[] AllowedExtensions = { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
        
        // الحجم الأقصى المسموح به: 5 ميجابايت
        private const long MaxFileSize = 5 * 1024 * 1024; 

        [HttpPost]
        public async Task<IActionResult> Upload(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file was uploaded.");

            // 1. التحقق من حجم الملف
            if (file.Length > MaxFileSize)
                return BadRequest("File size exceeds the limit of 5 MB.");

            // 2. التحقق من الامتداد
            var extension = Path.GetExtension(file.FileName).ToLowerSuffix();
            if (!AllowedExtensions.Contains(extension))
                return BadRequest("Invalid file type. Only image files (.jpg, .jpeg, .png, .gif, .webp) are allowed.");

            // اسم فريد وآمن للصورة لتفادي تداخل أسماء الملفات
            var fileName = Guid.NewGuid().ToString() + extension;

            // مسار المجلد الأساسي للحفظ
            var uploadDirectory = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");

            // إنشاء المجلد إذا لم يكن موجوداً
            if (!Directory.Exists(uploadDirectory))
            {
                Directory.CreateDirectory(uploadDirectory);
            }

            var path = Path.Combine(uploadDirectory, fileName);

            // حفظ الملف على القرص
            using (var stream = new FileStream(path, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // توليد الرابط الكامل للوصول للملف
            var url = $"{Request.Scheme}://{Request.Host}/images/{fileName}";

            return Ok(new
            {
                FileName = fileName,
                Url = url
            });
        }
    }

    // امتداد مساعد لتحويل الصيغة لحالة صغيرة بأمان
    public static class StringExtensions
    {
        public static string ToLowerSuffix(this string value)
        {
            return value?.ToLower() ?? string.Empty;
        }
    }
}