import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import ProductCard from "../../components/ProductCard/ProductCard";
import {
    FaShoppingCart, FaTruck, FaShieldAlt, FaHeadset,
    FaTag, FaArrowLeft, FaStar
} from "react-icons/fa";

// ==========================================================
// مكون الصفحة الرئيسية (Home Page)
// تعرض: قسم Hero، إحصاءات، أبرز المنتجات، التصنيفات، مزايا المتجر
// ==========================================================
function Home() {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // ==========================================================
    // جلب المنتجات والتصنيفات لعرضها في الصفحة الرئيسية
    // ==========================================================
    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                const [productsData, categoriesData] = await Promise.all([
                    getProducts(),
                    getCategories()
                ]);
                // عرض أول 8 منتجات فقط كمنتجات مميزة
                setFeaturedProducts(productsData.slice(0, 8));
                setCategories(categoriesData);
            } catch (err) {
                console.error("خطأ في تحميل بيانات الصفحة الرئيسية:", err);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    // ألوان مخصصة لبطاقات التصنيفات
    const categoryColors = [
        "primary", "success", "warning", "danger",
        "info", "secondary", "dark", "purple"
    ];

    return (
        <div dir="rtl">

            {/* ==========================================================
                قسم Hero الرئيسي
            ========================================================== */}
            <section
                className="text-white py-5"
                style={{
                    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
                    minHeight: "85vh",
                    display: "flex",
                    alignItems: "center"
                }}
            >
                <div className="container py-5">
                    <div className="row align-items-center g-5">

                        {/* النص الرئيسي */}
                        <div className="col-lg-6 text-center text-lg-start">
                            <span className="badge bg-primary bg-opacity-25 border border-primary text-primary rounded-pill px-3 py-2 mb-3 fs-6">
                                🎉 عروض حصرية لفترة محدودة
                            </span>
                            <h1 className="fw-bold mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: "1.2" }}>
                                اكتشف أفضل
                                <span className="text-warning"> الأجهزة الإلكترونية</span>
                                <br />بأسعار لا تُقاوم
                            </h1>
                            <p className="text-secondary fs-5 mb-5 lh-lg">
                                تسوق من أحدث الهواتف الذكية والحواسيب واللوحيات
                                مع ضمان الجودة وتوصيل مجاني لكل مكان.
                            </p>
                            <div className="d-flex gap-3 flex-wrap justify-content-center justify-content-lg-start">
                                <Link
                                    to="/products"
                                    className="btn btn-warning fw-bold px-5 py-3 rounded-pill shadow d-flex align-items-center gap-2 fs-5"
                                >
                                    <FaShoppingCart />
                                    <span>تسوق الآن</span>
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn btn-outline-light fw-semibold px-5 py-3 rounded-pill d-flex align-items-center gap-2 fs-5"
                                >
                                    <span>سجل مجاناً</span>
                                </Link>
                            </div>
                        </div>

                        {/* الجانب الأيمن: أرقام إحصائية */}
                        <div className="col-lg-6">
                            <div className="row g-4">
                                {[
                                    { number: "500+",  label: "منتج متاح",        icon: "📦", color: "primary"  },
                                    { number: "10K+",  label: "عميل سعيد",        icon: "😊", color: "success"  },
                                    { number: "100%",  label: "ضمان الجودة",      icon: "✅", color: "warning"  },
                                    { number: "24/7",  label: "دعم فني متواصل",   icon: "🎧", color: "info"     },
                                ].map((stat) => (
                                    <div key={stat.label} className="col-6">
                                        <div
                                            className="rounded-4 p-4 text-center"
                                            style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)" }}
                                        >
                                            <div className="fs-1 mb-2">{stat.icon}</div>
                                            <h3 className={`fw-bold text-${stat.color} mb-1`}>{stat.number}</h3>
                                            <p className="text-secondary mb-0 small">{stat.label}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ==========================================================
                شريط مزايا المتجر
            ========================================================== */}
            <section className="bg-white py-4 border-bottom shadow-sm">
                <div className="container">
                    <div className="row g-3 text-center">
                        {[
                            { icon: <FaTruck className="text-primary fs-3" />,   label: "توصيل مجاني",       sub: "لجميع الطلبات" },
                            { icon: <FaShieldAlt className="text-success fs-3" />, label: "ضمان الجودة",     sub: "على جميع المنتجات" },
                            { icon: <FaHeadset className="text-warning fs-3" />,  label: "دعم 24/7",         sub: "نحن دائماً هنا" },
                            { icon: <FaTag className="text-danger fs-3" />,       label: "أسعار تنافسية",   sub: "أفضل قيمة مقابل المال" },
                        ].map((feat) => (
                            <div key={feat.label} className="col-6 col-md-3">
                                <div className="d-flex flex-column align-items-center gap-2 py-2">
                                    {feat.icon}
                                    <span className="fw-bold text-dark">{feat.label}</span>
                                    <small className="text-muted">{feat.sub}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==========================================================
                قسم التصنيفات
            ========================================================== */}
            {categories.length > 0 && (
                <section className="py-5 bg-light">
                    <div className="container">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h2 className="fw-bold text-dark mb-1">تسوق بالتصنيف</h2>
                                <p className="text-muted mb-0">اختر التصنيف الذي يناسب احتياجاتك</p>
                            </div>
                            <Link to="/products" className="btn btn-outline-primary rounded-pill px-4 d-flex align-items-center gap-2">
                                <span>عرض الكل</span>
                                <FaArrowLeft />
                            </Link>
                        </div>
                        <div className="row g-3">
                            {categories.map((cat, index) => {
                                const color = categoryColors[index % categoryColors.length];
                                return (
                                    <div key={cat.id} className="col-6 col-md-3 col-lg-2">
                                        <Link to={`/products`} className="text-decoration-none">
                                            <div className={`card border-0 shadow-sm rounded-4 p-4 text-center stat-card bg-${color} bg-opacity-10`}>
                                                <div className="fs-1 mb-2">🏷️</div>
                                                <span className={`fw-bold text-${color === "dark" ? "dark" : color}`}>{cat.name}</span>
                                            </div>
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* ==========================================================
                قسم المنتجات المميزة
            ========================================================== */}
            <section className="py-5">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                                <FaStar className="text-warning" />
                                <span>منتجات مميزة</span>
                            </h2>
                            <p className="text-muted mb-0">أحدث وأفضل ما في متجرنا</p>
                        </div>
                        <Link to="/products" className="btn btn-outline-primary rounded-pill px-4 d-flex align-items-center gap-2">
                            <span>عرض الكل</span>
                            <FaArrowLeft />
                        </Link>
                    </div>

                    {isLoading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary mb-3" style={{ width: "3rem", height: "3rem" }} role="status">
                                <span className="visually-hidden">جاري التحميل...</span>
                            </div>
                            <p className="text-muted fw-semibold">جاري جلب أحدث المنتجات...</p>
                        </div>
                    ) : featuredProducts.length === 0 ? (
                        <div className="text-center py-5 bg-light rounded-4">
                            <p className="text-muted fw-semibold">لا توجد منتجات متاحة حالياً.</p>
                            <Link to="/products" className="btn btn-primary rounded-3 mt-2">عرض المتجر</Link>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {featuredProducts.map((product) => (
                                <div key={product.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* زر عرض الكل في الأسفل */}
                    {featuredProducts.length > 0 && (
                        <div className="text-center mt-5">
                            <Link
                                to="/products"
                                className="btn btn-primary bg-gradient rounded-pill px-5 py-3 fw-bold shadow fs-5 d-inline-flex align-items-center gap-2"
                            >
                                <FaShoppingCart />
                                <span>عرض جميع المنتجات</span>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* ==========================================================
                قسم الدعوة للتسجيل (CTA Banner)
            ========================================================== */}
            <section
                className="py-5 text-white text-center"
                style={{ background: "linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)" }}
            >
                <div className="container py-4">
                    <h2 className="fw-bold mb-3 fs-1">انضم لآلاف العملاء السعداء</h2>
                    <p className="text-white opacity-75 fs-5 mb-5 mx-auto" style={{ maxWidth: "600px" }}>
                        سجل الآن واستمتع بتجربة تسوق لا مثيل لها مع عروض حصرية وتوصيل مجاني لباب منزلك
                    </p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <Link
                            to="/register"
                            className="btn btn-warning fw-bold px-5 py-3 rounded-pill shadow fs-5"
                        >
                            إنشاء حساب مجاني
                        </Link>
                        <Link
                            to="/products"
                            className="btn btn-outline-light fw-semibold px-5 py-3 rounded-pill fs-5"
                        >
                            تصفح المنتجات
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Home;