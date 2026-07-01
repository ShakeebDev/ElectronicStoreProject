import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
// استيراد الأيقونات لتسهيل التعرف البصري على الروابط وتجميل المظهر
import {
    FaHome,
    FaBoxOpen,
    FaShoppingCart,
    FaUser,
    FaSignInAlt,
    FaUserPlus,
    FaSignOutAlt,
    FaUserShield,
    FaClipboardList
} from "react-icons/fa";

// ==========================================================
// مكون شريط التنقل (Navbar Component)
// شريط علوي تفاعلي يعرض الشعار والروابط وحالة السلة والجلسة الحالية
// ==========================================================
function Navbar() {
    // هوك التنقل البرمجي (لتوجيه المستخدم بعد تسجيل الخروج مثلاً)
    const navigate = useNavigate();

    // جلب بيانات وحالة المصادقة
    const { isAuthenticated, user, logout } = useAuth();

    // جلب بيانات السلة الحالية لحساب إجمالي عدد القطع
    const { cart } = useCart();

    // ==========================================================
    // حساب إجمالي كمية المنتجات في السلة
    // إذا كان كائن السلة وعناصرها متوفرين، نجمع كمية كل عنصر
    // ==========================================================
    const getCartCount = () => {
        if (cart && cart.items) {
            return cart.items.reduce((total, item) => total + item.quantity, 0);
        }
        return 0;
    };

    // ==========================================================
    // دالة تنفيذ الخروج (handleLogout)
    // تقوم بتسجيل الخروج وتوجيه المستخدم لصفحة تسجيل الدخول مع تنبيه خفيف
    // ==========================================================
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        // تفعيل اتجاه RTL للغة العربية وإضافة كلاسات Bootstrap 5 للمظهر الداكن الفاخر
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3" dir="rtl">
            <div className="container">
                
                {/* شعار الموقع مع أيقونة عربة التسوق */}
                <Link className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2" to="/">
                    <FaShoppingCart className="text-primary" />
                    <span>المتجر الإلكتروني</span>
                </Link>

                {/* زر القائمة المنسدلة في الشاشات الصغيرة (Responsive Mobile Toggle) */}
                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* روابط التنقل وعناصر الجلسة */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    
                    {/* القائمة اليمنى: الروابط العامة (الرئيسية، المنتجات، التصنيفات) */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1 fs-6">
                        
                        {/* رابط الرئيسية */}
                        <li className="nav-item">
                            <Link className="nav-link d-flex align-items-center gap-2 px-3 rounded-3" to="/">
                                <FaHome />
                                <span>الرئيسية</span>
                            </Link>
                        </li>

                        {/* رابط المنتجات */}
                        <li className="nav-item">
                            <Link className="nav-link d-flex align-items-center gap-2 px-3 rounded-3" to="/products">
                                <FaBoxOpen />
                                <span>المنتجات</span>
                            </Link>
                        </li>
                    </ul>

                    {/* القائمة اليسرى: السلة، لوحة التحكم، الحساب، وتسجيل الخروج أو الدخول */}
                    <div className="d-flex align-items-lg-center flex-column flex-lg-row gap-3 ms-auto ms-lg-0 mt-3 mt-lg-0">
                        
                        {/* زر السلة مع عداد القطع المتحرك */}
                        <Link
                            to="/cart"
                            className="btn btn-outline-light rounded-pill px-4 py-2 position-relative d-flex align-items-center gap-2 shadow-sm border-secondary hover-primary"
                        >
                            <FaShoppingCart className="fs-5 text-warning" />
                            <span>السلة</span>
                            {/* إظهار شارة العداد فقط إذا كان هناك عناصر في السلة */}
                            {getCartCount() > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-2 border-dark animate-pulse shadow">
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>

                        {/* شروط العرض بناءً على تسجيل الدخول ودور المستخدم */}
                        {isAuthenticated ? (
                            <>
                                {/* رابط لوحة التحكم للمشرف (Admin Area) */}
                                {user && user.role === "Admin" && (
                                    <Link
                                        to="/admin"
                                        className="btn btn-primary bg-gradient rounded-pill px-4 py-2 d-flex align-items-center gap-2 shadow"
                                    >
                                        <FaUserShield />
                                        <span>لوحة التحكم</span>
                                    </Link>
                                )}

                                {/* رابط طلباتي */}
                                <Link
                                    to="/my-orders"
                                    className="btn btn-outline-light rounded-pill px-3 py-2 d-flex align-items-center gap-2"
                                >
                                    <FaClipboardList />
                                    <span>طلباتي</span>
                                </Link>

                                {/* رابط الملف الشخصي للمستخدم ومرحب ترحيبي */}
                                <Link
                                    to="/profile"
                                    className="text-light text-decoration-none d-flex align-items-center gap-2 px-2 hover-opacity"
                                >
                                    <FaUser className="text-secondary" />
                                    <span className="fw-semibold">مرحباً، {user?.name || "المستخدم"}</span>
                                </Link>

                                {/* زر تسجيل الخروج */}
                                <button
                                    onClick={handleLogout}
                                    className="btn btn-danger bg-gradient rounded-pill px-4 py-2 d-flex align-items-center gap-2 shadow-sm"
                                >
                                    <FaSignOutAlt />
                                    <span>خروج</span>
                                </button>
                            </>
                        ) : (
                            // إذا لم يكن مسجلاً، اعرض أزرار تسجيل الدخول وإنشاء حساب
                            <div className="d-flex gap-2 w-100 justify-content-start">
                                
                                {/* زر دخول */}
                                <Link
                                    to="/login"
                                    className="btn btn-outline-primary rounded-pill px-4 py-2 d-flex align-items-center gap-2 hover-bg-primary"
                                >
                                    <FaSignInAlt />
                                    <span>دخول</span>
                                </Link>

                                {/* زر إنشاء حساب */}
                                <Link
                                    to="/register"
                                    className="btn btn-success bg-gradient rounded-pill px-4 py-2 d-flex align-items-center gap-2 shadow"
                                >
                                    <FaUserPlus />
                                    <span>تسجيل</span>
                                </Link>

                            </div>
                        )}

                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;