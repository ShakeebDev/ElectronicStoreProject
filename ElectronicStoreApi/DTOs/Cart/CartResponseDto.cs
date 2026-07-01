namespace ElectronicStoreApi.DTOs.Cart
{
    public class CartResponseDto
    {
        // رقم السلة
        public int Id { get; set; }

        // رقم المستخدم
        public int UserId { get; set; }

        // عناصر السلة
        public List<CartItemResponseDto> Items
        {
            get;
            set;
        } = new();
    }
}