using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ElectronicStoreApi.Models
{
    public class Product
    {
        // المفتاح الأساسي
        [Key]
        public int Id { get; set; }

        // اسم المنتج
        [Required]
        [MaxLength(200)]
        public string Name { get; set; } = string.Empty;

        // الوصف
        public string? Description { get; set; }

        // السعر
        [Column(TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }

        // الكمية المتوفرة
        public int StockQuantity { get; set; }

        // رابط الصورة
        public string? ImageUrl { get; set; }

        // المفتاح الخارجي للتصنيف
        public int CategoryId { get; set; }

        // بيانات التصنيف
        public Category? Category { get; set; }
    }
}