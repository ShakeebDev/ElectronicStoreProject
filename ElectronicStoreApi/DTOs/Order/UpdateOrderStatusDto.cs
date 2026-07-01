namespace ElectronicStoreApi.DTOs.Order
{
    public class UpdateOrderStatusDto
    {
        // الحالة الجديدة للطلب
        // مثال:
        // Pending
        // Processing
        // Shipped
        // Completed

        public string Status { get; set; }
            = string.Empty;
    }
}