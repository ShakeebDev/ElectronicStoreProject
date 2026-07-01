using Microsoft.EntityFrameworkCore;
using ElectronicStoreApi.Data;
using ElectronicStoreApi.Models;
using ElectronicStoreApi.Repositories.Interfaces;

namespace ElectronicStoreApi.Repositories
{
    // تنفيذ العمليات المعرفة في الواجهة
    public class CategoryRepository : ICategoryRepository
    {
        // كائن قاعدة البيانات
        private readonly AppDbContext _db;

        // Constructor لاستقبال DbContext
        public CategoryRepository(AppDbContext db)
        {
            _db = db;
        }

        // جلب جميع التصنيفات
        public async Task<IEnumerable<Category>> GetAllAsync()
        {
            return await _db.Categories.ToListAsync();
        }

        // جلب تصنيف حسب المعرف
        public async Task<Category?> GetByIdAsync(int id)
        {
            return await _db.Categories.FindAsync(id);
        }

        // إضافة تصنيف جديد
        public async Task<Category> CreateAsync(Category category)
        {
            // إضافة الكائن
            _db.Categories.Add(category);

            // حفظ التغييرات
            await _db.SaveChangesAsync();

            return category;
        }

        // تعديل تصنيف
        public async Task<Category?> UpdateAsync(
            int id,
            Category category)
        {
            // البحث عن التصنيف
            var oldCategory =
                await _db.Categories.FindAsync(id);

            // التحقق من وجوده
            if (oldCategory == null)
                return null;

            // تحديث البيانات
            oldCategory.Name = category.Name;

            // حفظ التعديلات
            await _db.SaveChangesAsync();

            return oldCategory;
        }

        // حذف تصنيف
        public async Task<bool> DeleteAsync(int id)
        {
            // البحث عن التصنيف
            var category =
                await _db.Categories.FindAsync(id);

            // التحقق من وجوده
            if (category == null)
                return false;

            // حذف السجل
            _db.Categories.Remove(category);

            // حفظ التغييرات
            await _db.SaveChangesAsync();

            return true;
        }
    }
}