using System.ComponentModel.DataAnnotations;

namespace ElectronicStoreApi.Models
{
    public class User
    {
        // المفتاح الأساسي
        public int Id { get; set; }

        // الاسم
        [Required]
        public string FullName { get; set; } = string.Empty;

        // البريد الإلكتروني
        [Required]
        public string Email { get; set; } = string.Empty;

        // كلمة المرور المشفرة
        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        // الدور
        public string Role { get; set; } = "Customer";
    }
}