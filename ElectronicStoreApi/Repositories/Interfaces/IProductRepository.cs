using ElectronicStoreApi.Models;

namespace ElectronicStoreApi.Repositories.Interfaces
{
    // واجهة تحدد جميع العمليات الخاصة بالمنتجات
    public interface IProductRepository
    {
        // جلب جميع المنتجات
        Task<IEnumerable<Product>> GetAllAsync();

        // جلب منتج بواسطة المعرف
        Task<Product?> GetByIdAsync(int id);

        // إضافة منتج جديد
        Task<Product> CreateAsync(Product product);

        // تعديل منتج موجود
        Task<Product?> UpdateAsync(int id, Product product);

        // حذف منتج
        Task<bool> DeleteAsync(int id);
    }
}