import { useState, useEffect } from "react";
import { getAllOrders, updateOrderStatus } from "../../api/adminApi";
import { FaClipboardList } from "react-icons/fa";
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة إدارة الطلبات (Admin - Orders Management)
// يتيح للمشرف عرض جميع الطلبات وتغيير حالة كل طلب
// ==========================================================
function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const loadOrders = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getAllOrders();
            setOrders(data);
        } catch (err) {
            console.error("خطأ في جلب الطلبات:", err);
            setError("فشل تحميل الطلبات.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => { loadOrders(); }, []);

    // ==========================================================
    // تحويل حالة الطلب لعربي
    // ==========================================================
    const getStatusInfo = (status) => {
        switch (status?.toString()) {
            case "0": case "Pending":    return { label: "قيد الانتظار",  badgeClass: "bg-warning text-dark" };
            case "1": case "Processing": return { label: "جاري المعالجة", badgeClass: "bg-info text-dark" };
            case "2": case "Shipped":    return { label: "تم الشحن",      badgeClass: "bg-primary" };
            case "3": case "Delivered":  return { label: "تم التسليم",    badgeClass: "bg-success" };
            case "4": case "Cancelled":  return { label: "ملغي",          badgeClass: "bg-danger" };
            default:                     return { label: status,           badgeClass: "bg-secondary" };
        }
    };

    // ==========================================================
    // تحديث حالة الطلب
    // ==========================================================
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            await loadOrders();
            const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 2000 });
            Toast.fire({ icon: "success", title: "تم تحديث حالة الطلب" });
        } catch (err) {
            console.error("خطأ في تحديث الحالة:", err);
            Swal.fire({ title: "خطأ!", text: "فشل تحديث الحالة.", icon: "error" });
        }
    };

    // قائمة الحالات المتاحة للتغيير
    const statusOptions = [
        { value: "Pending",    label: "قيد الانتظار" },
        { value: "Processing", label: "جاري المعالجة" },
        { value: "Shipped",    label: "تم الشحن" },
        { value: "Delivered",  label: "تم التسليم" },
        { value: "Cancelled",  label: "ملغي" },
    ];

    return (
        <div>
            <div className="mb-4">
                <h4 className="fw-bold text-dark mb-0">إدارة الطلبات</h4>
                <small className="text-muted">{orders.length} طلب في النظام</small>
            </div>

            {isLoading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="text-muted mt-2">جاري تحميل الطلبات...</p>
                </div>
            ) : error ? (
                <div className="alert alert-danger rounded-4">{error}</div>
            ) : orders.length === 0 ? (
                <div className="text-center py-5 bg-light rounded-4">
                    <FaClipboardList className="text-muted mb-3" style={{ fontSize: "3rem" }} />
                    <p className="text-muted fw-semibold">لا توجد طلبات بعد</p>
                </div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-dark text-white">
                                <tr>
                                    <th className="py-3 px-4">رقم الطلب</th>
                                    <th className="py-3 px-4">اسم العميل</th>
                                    <th className="py-3 px-4">البريد الإلكتروني</th>
                                    <th className="py-3 px-4">التاريخ</th>
                                    <th className="py-3 px-4">الإجمالي</th>
                                    <th className="py-3 px-4">الحالة الحالية</th>
                                    <th className="py-3 px-4">تغيير الحالة</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => {
                                    const statusInfo = getStatusInfo(order.status);
                                    return (
                                        <tr key={order.id}>
                                            <td className="px-4 fw-bold text-primary">#{order.id}</td>
                                            <td className="px-4 fw-semibold">{order.customerName || "—"}</td>
                                            <td className="px-4 text-muted small">{order.customerEmail || "—"}</td>
                                            <td className="px-4 text-muted small">
                                                {new Date(order.orderDate).toLocaleDateString("ar-SA")}
                                            </td>
                                            <td className="px-4 fw-bold text-success">
                                                {order.totalAmount?.toLocaleString("ar-SA")} $
                                            </td>
                                            <td className="px-4">
                                                <span className={`badge ${statusInfo.badgeClass} rounded-pill px-3 py-2`}>
                                                    {statusInfo.label}
                                                </span>
                                            </td>
                                            <td className="px-4">
                                                <select
                                                    className="form-select form-select-sm rounded-3"
                                                    style={{ minWidth: "150px" }}
                                                    defaultValue={order.status?.toString()}
                                                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                >
                                                    {statusOptions.map(opt => (
                                                        <option key={opt.value} value={opt.value}>
                                                            {opt.label}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminOrders;
