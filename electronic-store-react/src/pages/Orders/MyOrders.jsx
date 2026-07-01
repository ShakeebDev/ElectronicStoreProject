import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../../api/orderApi";
import { useAuth } from "../../context/AuthContext";
import { FaBoxOpen, FaEye, FaClipboardList } from "react-icons/fa";

// ==========================================================
// مكون صفحة طلباتي (MyOrders Page)
// تعرض جميع الطلبات التاريخية للمستخدم المسجل مع حالة كل طلب
// ==========================================================
function MyOrders() {
    const { isAuthenticated } = useAuth();

    // قائمة الطلبات
    const [orders, setOrders] = useState([]);
    // حالة التحميل
    const [isLoading, setIsLoading] = useState(true);
    // رسالة الخطأ
    const [error, setError] = useState("");

    // ==========================================================
    // دالة تحميل الطلبات من الـ API
    // ==========================================================
    const loadOrders = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getMyOrders();
            setOrders(data);
        } catch (err) {
            console.error("خطأ في جلب الطلبات:", err);
            setError("فشل تحميل الطلبات، يرجى المحاولة لاحقاً.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            loadOrders();
        }
    }, [isAuthenticated]);

    // ==========================================================
    // دالة تحويل حالة الطلب من إنجليزي لعربي
    // ==========================================================
    const getStatusInfo = (status) => {
        switch (status) {
            case "Pending":
                return { label: "قيد الانتظار", badgeClass: "bg-warning text-dark" };
            case "Processing":
                return { label: "جاري المعالجة", badgeClass: "bg-info text-dark" };
            case "Shipped":
                return { label: "تم الشحن", badgeClass: "bg-primary" };
            case "Completed":
            case "Delivered":
                return { label: "تم التسليم", badgeClass: "bg-success" };
            case "Cancelled":
                return { label: "ملغي", badgeClass: "bg-danger" };
            default:
                return { label: status, badgeClass: "bg-secondary" };
        }
    };

    // حالة: غير مسجل دخول
    if (!isAuthenticated) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "480px" }}>
                    <FaClipboardList className="text-muted mb-4 mx-auto" style={{ fontSize: "4rem" }} />
                    <h3 className="fw-bold mb-3">تسجيل الدخول مطلوب</h3>
                    <p className="text-muted mb-4">يجب تسجيل الدخول لعرض سجل طلباتك.</p>
                    <Link to="/login" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold">
                        تسجيل الدخول
                    </Link>
                </div>
            </div>
        );
    }

    // حالة التحميل
    if (isLoading) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
                    <span className="visually-hidden">جاري التحميل...</span>
                </div>
                <p className="text-muted fw-semibold">جاري جلب سجل طلباتك...</p>
            </div>
        );
    }

    // حالة الخطأ
    if (error) {
        return (
            <div className="container mt-5" dir="rtl">
                <div className="alert alert-danger text-center p-5 rounded-4 shadow-sm">
                    <h4 className="fw-bold mb-3">خطأ في التحميل</h4>
                    <p className="mb-4">{error}</p>
                    <button className="btn btn-outline-danger px-4 py-2 rounded-3 fw-bold" onClick={loadOrders}>
                        إعادة المحاولة
                    </button>
                </div>
            </div>
        );
    }

    // حالة: لا توجد طلبات
    if (orders.length === 0) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "480px" }}>
                    <FaBoxOpen className="text-muted mb-4 mx-auto" style={{ fontSize: "4rem" }} />
                    <h3 className="fw-bold mb-3">لا توجد طلبات بعد</h3>
                    <p className="text-muted mb-4">لم تقم بأي عملية شراء حتى الآن. ابدأ التسوق الآن!</p>
                    <Link to="/products" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold">
                        تصفح المنتجات
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5 mb-5" dir="rtl">

            {/* عنوان الصفحة */}
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                    <FaClipboardList className="text-primary" />
                    <span>سجل طلباتي</span>
                </h2>
                <span className="badge bg-primary rounded-pill fs-6 px-3 py-2">
                    {orders.length} طلب
                </span>
            </div>

            {/* جدول الطلبات */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-dark text-white">
                            <tr>
                                <th className="py-3 px-4">رقم الطلب</th>
                                <th className="py-3 px-4">تاريخ الطلب</th>
                                <th className="py-3 px-4">عدد المنتجات</th>
                                <th className="py-3 px-4">الإجمالي</th>
                                <th className="py-3 px-4">الحالة</th>
                                <th className="py-3 px-4 text-center">التفاصيل</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => {
                                const statusInfo = getStatusInfo(order.status);
                                return (
                                    <tr key={order.id} className="border-bottom">
                                        {/* رقم الطلب */}
                                        <td className="px-4 fw-bold text-primary">#{order.id}</td>

                                        {/* تاريخ الطلب */}
                                        <td className="px-4 text-muted">
                                            {new Date(order.orderDate).toLocaleDateString("ar-SA", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            })}
                                        </td>

                                        {/* عدد المنتجات */}
                                        <td className="px-4">
                                            <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                                                {order.items?.length || 0} منتج
                                            </span>
                                        </td>

                                        {/* الإجمالي */}
                                        <td className="px-4 fw-bold text-success fs-6">
                                            {order.totalAmount?.toLocaleString("ar-SA")} $
                                        </td>

                                        {/* حالة الطلب بألوان ديناميكية */}
                                        <td className="px-4">
                                            <span className={`badge ${statusInfo.badgeClass} rounded-pill px-3 py-2`}>
                                                {statusInfo.label}
                                            </span>
                                        </td>

                                        {/* زر عرض التفاصيل */}
                                        <td className="px-4 text-center">
                                            <Link
                                                to={`/orders/${order.id}`}
                                                className="btn btn-outline-primary btn-sm rounded-3 d-inline-flex align-items-center gap-1"
                                            >
                                                <FaEye />
                                                <span>عرض</span>
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default MyOrders;
