namespace ElectronicStoreApi.DTOs.Cart
{
    public class AddToCartDto
    {
        // معرف المنتج
        public int ProductId { get; set; }

        // الكمية
        public int Quantity { get; set; }
    }
}