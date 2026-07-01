import api from "./axios";

// تسجيل مستخدم جديد
export const registerUser =
    async (data) => {

        const response =
            await api.post(
                "/auth/register",
                data
            );

        return response.data;
    };

// تسجيل الدخول
export const loginUser =
    async (data) => {

        const response =
            await api.post(
                "/auth/login",
                data
            );

        return response.data;
    };