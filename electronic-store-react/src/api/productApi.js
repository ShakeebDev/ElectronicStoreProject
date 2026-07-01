import api from "./axios";

// ==========================================================
// جلب جميع المنتجات من الباك إند
// GET /api/products
// ==========================================================
export const getProducts = async () => {
    const response = await api.get("/products");
    return response.data;
};

// ==========================================================
// جلب تفاصيل منتج معين بواسطة المعرف فريد (Id)
// GET /api/products/{id}
// ==========================================================
export const getProductById = async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};