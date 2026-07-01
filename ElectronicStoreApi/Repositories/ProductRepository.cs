using ElectronicStoreApi.Data;
using ElectronicStoreApi.Models;
using ElectronicStoreApi.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ElectronicStoreApi.Repositories
{
    // تنفيذ العمليات المعرفة داخل IProductRepository
    public class ProductRepository : IProductRepository
    {
        // مرجع قاعدة البيانات
        private readonly AppDbContext _db;

        // Constructor لاستقبال DbContext
        public ProductRepository(AppDbContext db)
        {
            _db = db;
        }

        // جلب جميع المنتجات مع التصنيف المرتبط بها
        public async Task<IEnumerable<Product>> GetAllAsync()
        {
            return await _db.Products

                // تحميل بيانات التصنيف مع المنتج
                .Include(p => p.Category)

                // تحويل النتائج إلى قائمة
                .ToListAsync();
        }

        // جلب منتج بواسطة المعرف
        public async Task<Product?> GetByIdAsync(int id)
        {
            return await _db.Products

                // جلب بيانات التصنيف
                .Include(p => p.Category)

                // البحث عن المنتج
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        // إضافة منتج جديد
        public async Task<Product> CreateAsync(Product product)
        {
            // إضافة المنتج
            _db.Products.Add(product);

            // حفظ البيانات داخل قاعدة البيانات
            await _db.SaveChangesAsync();

            return product;
        }

        // تعديل منتج
        public async Task<Product?> UpdateAsync(
            int id,
            Product product)
        {
            // البحث عن المنتج المطلوب
            var oldProduct =
                await _db.Products.FindAsync(id);

            // التحقق من وجود المنتج
            if (oldProduct == null)
                return null;

            // تحديث اسم المنتج
            oldProduct.Name = product.Name;

            // تحديث الوصف
            oldProduct.Description = product.Description;

            // تحديث السعر
            oldProduct.Price = product.Price;

            // تحديث الكمية
            oldProduct.StockQuantity =
                product.StockQuantity;

            // تحديث رابط الصورة
            oldProduct.ImageUrl =
                product.ImageUrl;

            // تحديث التصنيف
            oldProduct.CategoryId =
                product.CategoryId;

            // حفظ التعديلات
            await _db.SaveChangesAsync();

            return oldProduct;
        }

        // حذف منتج
        public async Task<bool> DeleteAsync(int id)
        {
            // البحث عن المنتج
            var product =
                await _db.Products.FindAsync(id);

            // التحقق من وجود المنتج
            if (product == null)
                return false;

            // حذف المنتج
            _db.Products.Remove(product);

            // حفظ التغييرات
            await _db.SaveChangesAsync();

            return true;
        }
    }
}