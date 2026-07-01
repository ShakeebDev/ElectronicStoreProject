using ElectronicStoreApi.Models;

namespace ElectronicStoreApi.Repositories.Interfaces
{
    // واجهة تحدد العمليات المتاحة للتصنيفات
    public interface ICategoryRepository
    {
        // جلب جميع التصنيفات
        Task<IEnumerable<Category>> GetAllAsync();

        // جلب تصنيف بواسطة المعرف
        Task<Category?> GetByIdAsync(int id);

        // إضافة تصنيف جديد
        Task<Category> CreateAsync(Category category);

        // تعديل تصنيف
        Task<Category?> UpdateAsync(int id, Category category);

        // حذف تصنيف
        Task<bool> DeleteAsync(int id);
    }
}