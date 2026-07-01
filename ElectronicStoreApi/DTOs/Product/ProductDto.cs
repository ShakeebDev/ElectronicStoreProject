namespace ElectronicStoreApi.DTOs.Product
{
    // ==========================================================
    // كائن نقل البيانات الخاص بالمنتج (ProductDto)
    // يُستخدم لتحديد البيانات التي يتم إرسالها إلى الفرونت إند
    // ==========================================================
    public class ProductDto
    {
        // معرف المنتج الفريد
        public int Id { get; set; }

        // اسم المنتج
        public string Name { get; set; } = string.Empty;

        // وصف المنتج بالتفصيل
        public string? Description { get; set; }

        // سعر المنتج
        public decimal Price { get; set; }

        // الكمية المتوفرة في المخزن
        public int StockQuantity { get; set; }

        // رابط صورة المنتج
        public string? ImageUrl { get; set; }

        // اسم التصنيف الذي ينتمي إليه المنتج
        public string CategoryName { get; set; } = string.Empty;
    }
}