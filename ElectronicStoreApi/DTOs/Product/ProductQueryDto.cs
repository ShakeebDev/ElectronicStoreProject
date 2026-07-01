namespace ElectronicStoreApi.DTOs.Product
{
    public class ProductQueryDto
    {
        // كلمة البحث
        public string? Search { get; set; }

        // التصنيف
        public int? CategoryId { get; set; }

        // رقم الصفحة
        public int PageNumber { get; set; } = 1;

        // حجم الصفحة
        public int PageSize { get; set; } = 10;
    }
}