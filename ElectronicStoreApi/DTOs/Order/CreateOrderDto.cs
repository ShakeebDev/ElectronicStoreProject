namespace ElectronicStoreApi.DTOs.Order
{
    public class CreateOrderDto
    {
        public string Address { get; set; }
            = string.Empty;


        public string PaymentMethod { get; set; }
            = string.Empty;
    }
}