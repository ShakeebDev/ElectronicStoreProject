namespace ElectronicStoreApi.DTOs.Dashboard
{
    public class DashboardStatsDto
    {
        // عدد المستخدمين
        public int TotalUsers { get; set; }

        // عدد المنتجات
        public int TotalProducts { get; set; }

        // عدد الطلبات
        public int TotalOrders { get; set; }

        // إجمالي المبيعات
        public decimal TotalSales { get; set; }
    }
}