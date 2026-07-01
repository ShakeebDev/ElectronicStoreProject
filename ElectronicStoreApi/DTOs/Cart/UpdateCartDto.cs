namespace ElectronicStoreApi.DTOs.Cart
{
    public class UpdateCartDto
    {
        // معرف المنتج
        public int ProductId { get; set; }

        // الكمية الجديدة
        public int Quantity { get; set; }
    }
}