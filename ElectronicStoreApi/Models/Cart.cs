namespace ElectronicStoreApi.Models
{
    public class Cart
    {
        // المفتاح الأساسي
        public int Id { get; set; }

        // المستخدم صاحب السلة
        public int UserId { get; set; }

        // العلاقة مع المستخدم
        public User? User { get; set; }

        // عناصر السلة
        public ICollection<CartItem> Items { get; set; }
            = new List<CartItem>();
    }
}