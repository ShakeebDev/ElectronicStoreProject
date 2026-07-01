import { useState, useEffect } from "react";
import { getAllUsers, deleteUser } from "../../api/adminApi";
import { FaUsers, FaTrashAlt, FaUserShield, FaUser } from "react-icons/fa";
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة إدارة المستخدمين (Admin - Users Management)
// يتيح للمشرف عرض جميع المستخدمين المسجلين وحذف حساب
// ==========================================================
function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const loadUsers = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            console.error("خطأ في جلب المستخدمين:", err);
            setError("فشل تحميل بيانات المستخدمين.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => { loadUsers(); }, []);

    // ==========================================================
    // حذف مستخدم مع تأكيد SweetAlert2
    // ==========================================================
    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: `حذف حساب "${name}"؟`,
            text: "سيتم حذف جميع بيانات هذا المستخدم بشكل نهائي!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "نعم، احذف الحساب",
            cancelButtonText: "إلغاء",
            customClass: {
                confirmButton: "btn btn-danger px-4 py-2 rounded-3 me-2",
                cancelButton: "btn btn-outline-secondary px-4 py-2 rounded-3 ms-2"
            },
            buttonsStyling: false
        });

        if (result.isConfirmed) {
            try {
                await deleteUser(id);
                await loadUsers();
                const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 2000 });
                Toast.fire({ icon: "success", title: "تم حذف الحساب بنجاح" });
            } catch (err) {
                console.error("خطأ في الحذف:", err);
                Swal.fire({ title: "خطأ!", text: "فشل حذف الحساب.", icon: "error" });
            }
        }
    };

    return (
        <div>
            <div className="mb-4">
                <h4 className="fw-bold text-dark mb-0">إدارة المستخدمين</h4>
                <small className="text-muted">{users.length} مستخدم مسجل</small>
            </div>

            {isLoading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="text-muted mt-2">جاري تحميل بيانات المستخدمين...</p>
                </div>
            ) : error ? (
                <div className="alert alert-danger rounded-4">{error}</div>
            ) : users.length === 0 ? (
                <div className="text-center py-5 bg-light rounded-4">
                    <FaUsers className="text-muted mb-3" style={{ fontSize: "3rem" }} />
                    <p className="text-muted fw-semibold">لا يوجد مستخدمون مسجلون بعد</p>
                </div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-dark text-white">
                                <tr>
                                    <th className="py-3 px-4">#</th>
                                    <th className="py-3 px-4">الاسم</th>
                                    <th className="py-3 px-4">البريد الإلكتروني</th>
                                    <th className="py-3 px-4">الدور</th>
                                    <th className="py-3 px-4 text-center">الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u.id}>
                                        <td className="px-4 text-muted">{u.id}</td>
                                        <td className="px-4 fw-semibold d-flex align-items-center gap-2 border-0">
                                            <div className={`rounded-circle d-flex align-items-center justify-content-center ${u.role === "Admin" ? "bg-danger" : "bg-primary"} bg-opacity-10`} style={{ width: "36px", height: "36px" }}>
                                                {u.role === "Admin"
                                                    ? <FaUserShield className="text-danger" />
                                                    : <FaUser className="text-primary" />
                                                }
                                            </div>
                                            {u.fullName || u.name || "—"}
                                        </td>
                                        <td className="px-4 text-muted">{u.email}</td>
                                        <td className="px-4">
                                            <span className={`badge rounded-pill px-3 py-2 ${u.role === "Admin" ? "bg-danger" : "bg-primary"}`}>
                                                {u.role === "Admin" ? "مشرف" : "عميل"}
                                            </span>
                                        </td>
                                        <td className="px-4 text-center">
                                            {u.role !== "Admin" && (
                                                <button
                                                    className="btn btn-sm btn-outline-danger rounded-3 d-flex align-items-center gap-1 mx-auto"
                                                    onClick={() => handleDelete(u.id, u.fullName || u.name)}
                                                >
                                                    <FaTrashAlt /> حذف
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminUsers;
