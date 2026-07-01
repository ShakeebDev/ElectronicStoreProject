import api from "./axios";

// ==========================================================
// إتمام عملية الشراء (Checkout)
// يقوم بتحويل محتوى السلة إلى طلب شراء جديد في قاعدة البيانات
// POST /api/orders/checkout
// ==========================================================
export const checkout = async (shippingData) => {
    const response = await api.post("/orders/checkout", shippingData);
    return response.data;
};

// ==========================================================
// جلب جميع طلبات المستخدم المسجل الحالي
// GET /api/orders/my-orders
// ==========================================================
export const getMyOrders = async () => {
    const response = await api.get("/orders/my-orders");
    return response.data;
};

// ==========================================================
// جلب تفاصيل طلب معين بواسطة المعرف
// GET /api/orders/{id}
// ==========================================================
export const getOrderById = async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
};
