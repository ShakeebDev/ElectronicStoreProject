using System.ComponentModel.DataAnnotations;

namespace ElectronicStoreApi.Models
{
    public class Category
    {
        // المفتاح الأساسي
        [Key]
        public int Id { get; set; }

        // اسم التصنيف
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        // المنتجات التابعة للتصنيف
        public ICollection<Product>? Products { get; set; }
    }
}