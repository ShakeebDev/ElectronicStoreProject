using ElectronicStoreApi.Models.Enums;

namespace ElectronicStoreApi.Models
{
    public class Order
    {
        public int Id { get; set; }

        public DateTime OrderDate { get; set; }
            = DateTime.Now;

        public decimal TotalAmount { get; set; }

        // حالة الطلب
        public OrderStatus Status { get; set; }
            = OrderStatus.Pending;

        public int UserId { get; set; }

        public User? User { get; set; }

        public ICollection<OrderItem> OrderItems { get; set; }
            = new List<OrderItem>();
    }
}