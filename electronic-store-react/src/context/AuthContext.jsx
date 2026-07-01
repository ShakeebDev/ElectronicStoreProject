import { createContext, useContext, useState } from "react";

// ==========================================================
// إنشاء سياق المصادقة (AuthContext)
// وظيفته مشاركة حالة تسجيل دخول المستخدم وبياناته عبر التطبيق بالكامل
// ==========================================================
const AuthContext = createContext();

// ==========================================================
// مكون موفر المصادقة (AuthProvider)
// يحيط بالتطبيق ليوفر قيم التوكن والمستخدم والدوال الخاصة بالدخول والخروج
// ==========================================================
export function AuthProvider({ children }) {
    
    // حالة لتخزين رمز JWT Token (يتم تحميله من LocalStorage عند بدء التشغيل)
    const [token, setToken] = useState(() => {
        return localStorage.getItem("token");
    });

    // حالة لتخزين معلومات المستخدم (الاسم، البريد، الدور، المعرف)
    // يتم تحميلها وتحليلها من JSON المخزن في LocalStorage
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // متغير منطقي لمعرفة هل المستخدم مسجل دخول حالياً (إذا كان التوكن موجوداً)
    const isAuthenticated = token !== null;

    // دالة لتسجيل الدخول: يتم استدعاؤها بعد نجاح طلب الـ API
    // تستقبل التوكن ومعلومات المستخدم وتقوم بحفظها في الـ State والـ LocalStorage
    const login = (jwtToken, userData) => {
        // حفظ رمز التوكن في المتصفح لاستخدامه في الطلبات القادمة
        localStorage.setItem("token", jwtToken);
        // حفظ بيانات المستخدم بعد تحويلها لنص JSON
        localStorage.setItem("user", JSON.stringify(userData));

        // تحديث الحالات (States) لتنعكس على الواجهة فوراً
        setToken(jwtToken);
        setUser(userData);
    };

    // دالة لتسجيل الخروج: تقوم بمسح البيانات من المتصفح والـ State
    const logout = () => {
        // حذف البيانات من LocalStorage
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // إعادة تعيين الحالات إلى null
        setToken(null);
        setUser(null);
    };

    return (
        // تمرير البيانات والدوال عبر الـ Provider لتكون متاحة لجميع المكونات الفرعية
        <AuthContext.Provider
            value={{
                token,
                user,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// ==========================================================
// Hook مخصص (useAuth) لتسهيل استدعاء سياق المصادقة في المكونات
// بدلاً من استيراد useContext و AuthContext في كل ملف
// ==========================================================
export function useAuth() {
    return useContext(AuthContext);
}