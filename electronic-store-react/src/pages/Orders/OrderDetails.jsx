import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrderById } from "../../api/orderApi";
import { FaArrowRight, FaClipboardList, FaBoxOpen, FaMapMarkerAlt } from "react-icons/fa";

// ==========================================================
// مكون صفحة تفاصيل الطلب (OrderDetails Page)
// تعرض الفاتورة الكاملة لطلب محدد مع قائمة المنتجات والإجمالي والحالة
// ==========================================================
function OrderDetails() {
    // جلب معرف الطلب من رابط الصفحة
    const { id } = useParams();

    // حالة بيانات الطلب
    const [order, setOrder] = useState(null);
    // حالة التحميل
    const [isLoading, setIsLoading] = useState(true);
    // حالة الخطأ
    const [error, setError] = useState("");

    // ==========================================================
    // جلب تفاصيل الطلب من الـ API عند تحميل الصفحة
    // ==========================================================
    const loadOrder = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getOrderById(id);
            setOrder(data);
        } catch (err) {
            console.error("خطأ في جلب الطلب:", err);
            setError("لم يتم العثور على هذا الطلب أو ليس لديك صلاحية لعرضه.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadOrder();
    }, [id]);

    // ==========================================================
    // تحويل حالة الطلب من إنجليزي لعربي وتحديد اللون
    // ==========================================================
    const getStatusInfo = (status) => {
        switch (status) {
            case "Pending":     return { label: "قيد الانتظار",   badgeClass: "bg-warning text-dark" };
            case "Processing":  return { label: "جاري المعالجة",  badgeClass: "bg-info text-dark" };
            case "Shipped":     return { label: "تم الشحن",       badgeClass: "bg-primary" };
            case "Delivered":   return { label: "تم التسليم",     badgeClass: "bg-success" };
            case "Cancelled":   return { label: "ملغي",           badgeClass: "bg-danger" };
            default:            return { label: status,            badgeClass: "bg-secondary" };
        }
    };

    // حالة التحميل
    if (isLoading) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
                    <span className="visually-hidden">جاري التحميل...</span>
                </div>
                <p className="text-muted fw-semibold">جاري تحميل تفاصيل الطلب...</p>
            </div>
        );
    }

    // حالة الخطأ
    if (error || !order) {
        return (
            <div className="container mt-5" dir="rtl">
                <div className="alert alert-danger text-center p-5 rounded-4 shadow-sm">
                    <h4 className="fw-bold mb-3">خطأ في التحميل</h4>
                    <p className="mb-4">{error || "الطلب غير موجود."}</p>
                    <Link to="/my-orders" className="btn btn-danger px-4 py-2 rounded-3 fw-bold">
                        العودة لطلباتي
                    </Link>
                </div>
            </div>
        );
    }

    const statusInfo = getStatusInfo(order.status);
    const total = order.items?.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) || 0;

    return (
        <div className="container mt-5 mb-5" dir="rtl">

            {/* رابط العودة */}
            <div className="mb-4">
                <Link to="/my-orders" className="text-decoration-none text-secondary fw-semibold d-inline-flex align-items-center gap-2">
                    <FaArrowRight />
                    <span>العودة لسجل طلباتي</span>
                </Link>
            </div>

            {/* رأس الفاتورة */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                <div className="card-header bg-dark text-white py-4 px-4">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                        <div className="d-flex align-items-center gap-3">
                            <FaClipboardList className="fs-3 text-primary" />
                            <div>
                                <h4 className="fw-bold mb-0">فاتورة الطلب #{order.id}</h4>
                                <small className="text-secondary">
                                    تاريخ الطلب: {new Date(order.orderDate).toLocaleDateString("ar-SA", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit"
                                    })}
                                </small>
                            </div>
                        </div>
                        {/* حالة الطلب */}
                        <span className={`badge ${statusInfo.badgeClass} px-4 py-2 rounded-pill fs-6`}>
                            {statusInfo.label}
                        </span>
                    </div>
                </div>
            </div>

            <div className="row g-4">

                {/* ===== عمود: تفاصيل المنتجات ===== */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                        <div className="card-header bg-light py-3 px-4">
                            <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
                                <FaBoxOpen className="text-primary" />
                                <span>المنتجات المطلوبة ({order.items?.length || 0})</span>
                            </h5>
                        </div>

                        <div className="table-responsive">
                            <table className="table align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="py-3 px-4">المنتج</th>
                                        <th className="py-3 px-4 text-center">الكمية</th>
                                        <th className="py-3 px-4 text-center">سعر الوحدة</th>
                                        <th className="py-3 px-4 text-center">الإجمالي</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items?.map((item, index) => (
                                        <tr key={index} className="border-bottom">
                                            <td className="px-4">
                                                <span className="fw-semibold text-dark">{item.productName}</span>
                                            </td>
                                            <td className="px-4 text-center">
                                                <span className="badge bg-primary rounded-pill px-3 py-2">
                                                    {item.quantity}
                                                </span>
                                            </td>
                                            <td className="px-4 text-center text-muted fw-semibold">
                                                {item.unitPrice?.toLocaleString("ar-SA")} $
                                            </td>
                                            <td className="px-4 text-center fw-bold text-success">
                                                {(item.unitPrice * item.quantity).toLocaleString("ar-SA")} $
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* ===== عمود: ملخص الفاتورة ===== */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 p-4">
                        <h5 className="fw-bold border-bottom pb-3 mb-4">ملخص الفاتورة</h5>

                        <div className="d-flex justify-content-between mb-2 text-muted">
                            <span>عدد المنتجات</span>
                            <span className="fw-semibold text-dark">{order.items?.length || 0} منتج</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2 text-muted">
                            <span>رسوم الشحن</span>
                            <span className="fw-semibold text-success">مجاني</span>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                            <span>الإجمالي الكلي</span>
                            <span className="text-primary">{order.totalAmount?.toLocaleString("ar-SA")} $</span>
                        </div>

                        {/* حالة الطلب التفصيلية */}
                        <div className={`alert mb-0 py-2 text-center rounded-3 ${statusInfo.badgeClass.includes("warning") ? "alert-warning" : statusInfo.badgeClass.includes("success") ? "alert-success" : statusInfo.badgeClass.includes("danger") ? "alert-danger" : "alert-info"}`}>
                            <strong>حالة الطلب: {statusInfo.label}</strong>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default OrderDetails;
