import api from "./axios";

// ==========================================================
// إضافة منتج إلى سلة المشتريات
// POST /api/cart/add
// ==========================================================
export const addToCart = async (productId, quantity = 1) => {
    const response = await api.post("/cart/add", {
        productId,
        quantity
    });
    return response.data;
};

// ==========================================================
// جلب سلة المشتريات الحالية للمستخدم المسجل
// GET /api/cart
// ==========================================================
export const getCart = async () => {
    const response = await api.get("/cart");
    return response.data;
};

// ==========================================================
// تحديث كمية منتج معين في السلة
// PUT /api/cart/update
// ==========================================================
export const updateCartItem = async (productId, quantity) => {
    const response = await api.put("/cart/update", {
        productId,
        quantity
    });
    return response.data;
};

// ==========================================================
// حذف منتج معين من السلة بواسطة معرف المنتج
// DELETE /api/cart/remove/{productId}
// ==========================================================
export const removeCartItem = async (productId) => {
    const response = await api.delete(`/cart/remove/${productId}`);
    return response.data;
};

// ==========================================================
// تفريغ السلة بالكامل (حذف جميع العناصر)
// DELETE /api/cart/clear
// ==========================================================
export const clearCart = async () => {
    const response = await api.delete("/cart/clear");
    return response.data;
};