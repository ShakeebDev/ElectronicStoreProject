import api from "./axios";

// ==========================================================
// ===== إدارة المنتجات (Admin - Products) =====
// ==========================================================

// إضافة منتج جديد
// POST /api/products
export const createProduct = async (productData) => {
    const response = await api.post("/products", productData);
    return response.data;
};

// تعديل منتج موجود
// PUT /api/products/{id}
export const updateProduct = async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
};

// حذف منتج
// DELETE /api/products/{id}
export const deleteProduct = async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
};

// ==========================================================
// ===== إدارة التصنيفات (Admin - Categories) =====
// ==========================================================

// إضافة تصنيف جديد
// POST /api/categories
export const createCategory = async (categoryData) => {
    const response = await api.post("/categories", categoryData);
    return response.data;
};

// حذف تصنيف
// DELETE /api/categories/{id}
export const deleteCategory = async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
};

// ==========================================================
// ===== إدارة الطلبات (Admin - Orders) =====
// ==========================================================

// جلب جميع الطلبات للمشرف
// GET /api/orders
export const getAllOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

// تحديث حالة طلب
// PUT /api/orders/{id}/status
export const updateOrderStatus = async (id, status) => {
    const response = await api.put(`/orders/${id}/status`, { status });
    return response.data;
};

// ==========================================================
// ===== إدارة المستخدمين (Admin - Users) =====
// ==========================================================

// جلب جميع المستخدمين
// GET /api/users
export const getAllUsers = async () => {
    const response = await api.get("/users");
    return response.data;
};

// حذف مستخدم
// DELETE /api/users/{id}
export const deleteUser = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};

// ==========================================================
// ===== رفع الصور (Admin - Upload) =====
// ==========================================================
export const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await api.post("/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
    return response.data; // ترجع { fileName, url }
};

