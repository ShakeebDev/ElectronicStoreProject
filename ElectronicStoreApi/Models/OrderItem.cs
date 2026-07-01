namespace ElectronicStoreApi.Models
{
    public class OrderItem
    {
        // المفتاح الأساسي
        public int Id { get; set; }

        // الطلب
        public int OrderId { get; set; }

        public Order? Order { get; set; }

        // المنتج
        public int ProductId { get; set; }

        public Product? Product { get; set; }

        // الكمية
        public int Quantity { get; set; }

        // السعر وقت الشراء
        public decimal UnitPrice { get; set; }
    }
}