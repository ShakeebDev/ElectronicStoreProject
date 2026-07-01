import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import {
    FaUser, FaEnvelope, FaClipboardList,
    FaShoppingCart, FaUserCircle, FaCheckCircle
} from "react-icons/fa";

// ==========================================================
// مكون صفحة الملف الشخصي (Profile Page)
// تعرض بيانات المستخدم المسجل ومعلومات حسابه
// ==========================================================
function Profile() {
    const { user, isAuthenticated } = useAuth();

    // حالة: غير مسجل دخول
    if (!isAuthenticated || !user) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "480px" }}>
                    <FaUserCircle className="text-muted mb-4 mx-auto" style={{ fontSize: "5rem" }} />
                    <h3 className="fw-bold mb-3">يرجى تسجيل الدخول</h3>
                    <p className="text-muted mb-4">لعرض ملفك الشخصي يجب تسجيل الدخول أولاً.</p>
                    <Link to="/login" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold">
                        تسجيل الدخول
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5 mb-5" dir="rtl">
            <div className="row g-4 justify-content-center">

                {/* بطاقة الملف الشخصي الرئيسية */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden text-center">
                        {/* رأس الكارد بتدرج لوني */}
                        <div className="py-5 px-3" style={{ background: "linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)" }}>
                            <div className="d-flex justify-content-center mb-3">
                                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow" style={{ width: "90px", height: "90px" }}>
                                    <FaUserCircle style={{ fontSize: "5rem", color: "#0d6efd" }} />
                                </div>
                            </div>
                            <h4 className="text-white fw-bold mb-1">{user.name || "المستخدم"}</h4>
                            <span className={`badge rounded-pill px-3 py-2 ${user.role === "Admin" ? "bg-warning text-dark" : "bg-light text-primary"}`}>
                                {user.role === "Admin" ? "مشرف" : "عميل"}
                            </span>
                        </div>

                        {/* بيانات الملف */}
                        <div className="card-body p-4">
                            <ul className="list-unstyled text-start">
                                <li className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                                    <FaUser className="text-primary fs-5 flex-shrink-0" />
                                    <div>
                                        <small className="text-muted d-block">الاسم الكامل</small>
                                        <span className="fw-semibold">{user.name || "—"}</span>
                                    </div>
                                </li>
                                <li className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                                    <FaEnvelope className="text-primary fs-5 flex-shrink-0" />
                                    <div>
                                        <small className="text-muted d-block">البريد الإلكتروني</small>
                                        <span className="fw-semibold">{user.email || "—"}</span>
                                    </div>
                                </li>
                                <li className="d-flex align-items-center gap-3 mb-2">
                                    <FaCheckCircle className="text-success fs-5 flex-shrink-0" />
                                    <div>
                                        <small className="text-muted d-block">حالة الحساب</small>
                                        <span className="fw-semibold text-success">مفعّل</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* عمود روابط الإجراءات السريعة */}
                <div className="col-lg-8">
                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                        <FaUserCircle className="text-primary" />
                        <span>إجراءات سريعة</span>
                    </h5>

                    <div className="row g-3">
                        {/* بطاقة: طلباتي */}
                        <div className="col-md-6">
                            <Link to="/my-orders" className="text-decoration-none">
                                <div className="card border-0 shadow-sm rounded-4 p-4 stat-card h-100">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="rounded-3 p-3 bg-primary bg-opacity-10">
                                            <FaClipboardList className="text-primary fs-3" />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-0 text-dark">سجل طلباتي</h6>
                                            <small className="text-muted">استعرض جميع طلباتك السابقة</small>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* بطاقة: السلة */}
                        <div className="col-md-6">
                            <Link to="/cart" className="text-decoration-none">
                                <div className="card border-0 shadow-sm rounded-4 p-4 stat-card h-100">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="rounded-3 p-3 bg-success bg-opacity-10">
                                            <FaShoppingCart className="text-success fs-3" />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-0 text-dark">سلة المشتريات</h6>
                                            <small className="text-muted">عرض وإدارة مشترياتك الحالية</small>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* بطاقة: تصفح المنتجات */}
                        <div className="col-md-6">
                            <Link to="/products" className="text-decoration-none">
                                <div className="card border-0 shadow-sm rounded-4 p-4 stat-card h-100">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="rounded-3 p-3 bg-warning bg-opacity-10">
                                            <FaShoppingCart className="text-warning fs-3" />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-0 text-dark">تصفح المنتجات</h6>
                                            <small className="text-muted">اكتشف أحدث العروض والمنتجات</small>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* بطاقة لوحة الإدارة (للمشرفين فقط) */}
                        {user.role === "Admin" && (
                            <div className="col-md-6">
                                <Link to="/admin" className="text-decoration-none">
                                    <div className="card border-0 shadow-sm rounded-4 p-4 stat-card h-100" style={{ borderRight: "4px solid #dc3545" }}>
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="rounded-3 p-3 bg-danger bg-opacity-10">
                                                <FaUser className="text-danger fs-3" />
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-0 text-dark">لوحة التحكم</h6>
                                                <small className="text-muted">إدارة المتجر والمستخدمين</small>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Profile;
