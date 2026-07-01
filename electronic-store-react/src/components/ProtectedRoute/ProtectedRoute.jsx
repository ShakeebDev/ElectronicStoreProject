import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// ==========================================================
// مكون المسار المحمي (ProtectedRoute)
// يمنع الوصول للصفحات التي تتطلب تسجيل دخول أو صلاحيات محددة
// ==========================================================
function ProtectedRoute({ children, adminOnly = false }) {
    const { isAuthenticated, user } = useAuth();

    // إذا لم يكن مسجلاً دخول، أعده لصفحة تسجيل الدخول
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // إذا كانت الصفحة للمشرفين فقط وليس مشرفاً، أعده للرئيسية
    if (adminOnly && user?.role !== "Admin") {
        return <Navigate to="/" replace />;
    }

    // إذا اجتاز الشروط، عرض المحتوى المطلوب
    return children;
}

export default ProtectedRoute;