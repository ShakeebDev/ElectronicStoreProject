import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
    FaChartBar, FaBoxOpen, FaTags, FaClipboardList,
    FaUsers, FaSignOutAlt, FaBars, FaTimes, FaHome
} from "react-icons/fa";
import { getProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import { getAllOrders } from "../../api/adminApi";
import { getAllUsers } from "../../api/adminApi";

// ==========================================================
// مكون لوحة تحكم الإدارة (AdminDashboard)
// يشمل القائمة الجانبية والإحصاءات والـ Outlet للصفحات الفرعية
// ==========================================================
function AdminDashboard() {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // إظهار/إخفاء القائمة الجانبية على الشاشات الصغيرة
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // إحصاءات لوحة التحكم
    const [stats, setStats] = useState({ products: 0, categories: 0, orders: 0, users: 0 });
    const [isLoadingStats, setIsLoadingStats] = useState(true);

    // ==========================================================
    // جلب إحصاءات لوحة التحكم
    // ==========================================================
    const loadStats = async () => {
        setIsLoadingStats(true);
        try {
            const [products, categories, orders, users] = await Promise.all([
                getProducts(),
                getCategories(),
                getAllOrders().catch(() => []),
                getAllUsers().catch(() => [])
            ]);
            setStats({
                products: products.length,
                categories: categories.length,
                orders: orders.length,
                users: users.length
            });
        } catch (error) {
            console.error("خطأ في جلب الإحصاءات:", error);
        } finally {
            setIsLoadingStats(false);
        }
    };

    useEffect(() => {
        loadStats();
    }, []);

    // بيانات قائمة التنقل الجانبية
    const navItems = [
        { to: "/admin",            icon: <FaChartBar />,      label: "لوحة التحكم"  },
        { to: "/admin/products",   icon: <FaBoxOpen />,       label: "المنتجات"      },
        { to: "/admin/categories", icon: <FaTags />,          label: "التصنيفات"     },
        { to: "/admin/orders",     icon: <FaClipboardList />, label: "الطلبات"       },
        { to: "/admin/users",      icon: <FaUsers />,         label: "المستخدمون"   },
    ];

    // بطاقات الإحصاءات
    const statCards = [
        { label: "إجمالي المنتجات",   value: stats.products,   icon: <FaBoxOpen />,       color: "primary",  link: "/admin/products"   },
        { label: "إجمالي التصنيفات",  value: stats.categories, icon: <FaTags />,           color: "success",  link: "/admin/categories" },
        { label: "إجمالي الطلبات",    value: stats.orders,     icon: <FaClipboardList />,  color: "warning",  link: "/admin/orders"     },
        { label: "إجمالي المستخدمين", value: stats.users,      icon: <FaUsers />,          color: "danger",   link: "/admin/users"      },
    ];

    return (
        <div dir="rtl" className="d-flex" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>

            {/* ===== القائمة الجانبية ===== */}
            <div
                className="admin-sidebar d-flex flex-column py-4 px-3"
                style={{
                    width: sidebarOpen ? "260px" : "68px",
                    minHeight: "100vh",
                    background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)",
                    transition: "width 0.3s ease",
                    flexShrink: 0
                }}
            >
                {/* رأس القائمة الجانبية */}
                <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom border-secondary">
                    {sidebarOpen && <span className="text-white fw-bold fs-6">لوحة الإدارة</span>}
                    <button
                        className="btn btn-sm text-white border-0"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* عناصر التنقل */}
                <nav className="nav flex-column gap-1 flex-grow-1">
                    {navItems.map((item) => {
                        // التحقق من الرابط النشط الحالي
                        const isActive = location.pathname === item.to ||
                            (item.to !== "/admin" && location.pathname.startsWith(item.to));
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                className={`nav-link d-flex align-items-center gap-3 ${isActive ? "active" : ""}`}
                                title={!sidebarOpen ? item.label : ""}
                            >
                                <span className="icon">{item.icon}</span>
                                {sidebarOpen && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* روابط السفلية */}
                <div className="border-top border-secondary pt-3 mt-3 d-flex flex-column gap-2">
                    <Link to="/" className="nav-link d-flex align-items-center gap-3 text-secondary">
                        <span className="icon"><FaHome /></span>
                        {sidebarOpen && <span>العودة للمتجر</span>}
                    </Link>
                    <button
                        className="btn btn-sm text-secondary d-flex align-items-center gap-3 px-2 border-0"
                        onClick={() => { logout(); navigate("/login"); }}
                    >
                        <span style={{ width: "22px", textAlign: "center" }}><FaSignOutAlt /></span>
                        {sidebarOpen && <span>تسجيل الخروج</span>}
                    </button>
                </div>
            </div>

            {/* ===== منطقة المحتوى الرئيسي ===== */}
            <div className="flex-grow-1 p-4 overflow-auto">

                {/* رأس المحتوى */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold text-dark mb-0">مرحباً، {user?.name} 👋</h4>
                        <small className="text-muted">هذا ما يحدث في متجرك اليوم</small>
                    </div>
                    <span className="badge bg-danger rounded-pill px-3 py-2">مشرف</span>
                </div>

                {/* ===== بطاقات الإحصاءات (تظهر فقط في الصفحة الرئيسية للوحة) ===== */}
                {location.pathname === "/admin" && (
                    <>
                        <div className="row g-3 mb-4">
                            {statCards.map((card) => (
                                <div className="col-xl-3 col-md-6" key={card.label}>
                                    <Link to={card.link} className="text-decoration-none">
                                        <div className={`card border-0 shadow-sm rounded-4 p-4 stat-card border-bottom border-${card.color} border-3`}>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <p className="text-muted mb-1 small fw-semibold">{card.label}</p>
                                                    {isLoadingStats ? (
                                                        <div className="spinner-border spinner-border-sm text-secondary" role="status" />
                                                    ) : (
                                                        <h2 className={`fw-bold text-${card.color} mb-0`}>{card.value}</h2>
                                                    )}
                                                </div>
                                                <div className={`rounded-3 p-3 bg-${card.color} bg-opacity-10`}>
                                                    <span className={`text-${card.color} fs-3`}>{card.icon}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                        {/* رسالة ترحيبية عند عدم وجود صفحة فرعية */}
                        <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
                            <FaChartBar className="text-primary mb-3 mx-auto" style={{ fontSize: "3rem" }} />
                            <h5 className="fw-bold mb-2">لوحة تحكم المتجر الإلكتروني</h5>
                            <p className="text-muted mb-4">اختر أحد الأقسام من القائمة الجانبية لإدارة محتوى المتجر.</p>
                            <div className="d-flex justify-content-center gap-3 flex-wrap">
                                <Link to="/admin/products"   className="btn btn-outline-primary rounded-3 px-4">إدارة المنتجات</Link>
                                <Link to="/admin/orders"     className="btn btn-outline-warning rounded-3 px-4">إدارة الطلبات</Link>
                                <Link to="/admin/categories" className="btn btn-outline-success rounded-3 px-4">إدارة التصنيفات</Link>
                            </div>
                        </div>
                    </>
                )}

                {/* منفذ الصفحات الفرعية */}
                <Outlet />

            </div>
        </div>
    );
}

export default AdminDashboard;
