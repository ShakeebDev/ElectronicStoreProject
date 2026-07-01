import api from "./axios";

// ==========================================================
// جلب جميع التصنيفات من الباك إند
// GET /api/categories
// ==========================================================
export const getCategories = async () => {
    const response = await api.get("/categories");
    return response.data;
};
