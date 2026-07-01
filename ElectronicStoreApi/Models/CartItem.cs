namespace ElectronicStoreApi.Models
{
    public class CartItem
    {
        // المفتاح الأساسي
        public int Id { get; set; }

        // السلة
        public int CartId { get; set; }

        public Cart? Cart { get; set; }

        // المنتج
        public int ProductId { get; set; }

        public Product? Product { get; set; }

        // الكمية
        public int Quantity { get; set; }
    }
}