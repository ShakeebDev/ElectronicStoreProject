namespace ElectronicStoreApi.DTOs.Cart
{
    public class CartItemResponseDto
    {
        // معرف المنتج
        public int ProductId { get; set; }

        // اسم المنتج
        public string ProductName { get; set; } = string.Empty;

        // سعر المنتج
        public decimal Price { get; set; }

        // الكمية
        public int Quantity { get; set; }

        // الإجمالي
        public decimal Total =>
            Price * Quantity;
    }
}