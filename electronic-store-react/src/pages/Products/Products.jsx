import { useEffect, useState } from "react";
import { getProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import ProductCard from "../../components/ProductCard/ProductCard";
// استيراد أيقونة البحث
import { FaSearch, FaTimes, FaThList } from "react-icons/fa";

// ==========================================================
// مكون صفحة كتالوج المنتجات (Products Page)
// يجمع بين عرض المنتجات + البحث النصي + الفلترة بالتصنيف
// ==========================================================
function Products() {

    // قائمة جميع المنتجات القادمة من الـ API
    const [products, setProducts] = useState([]);

    // قائمة جميع التصنيفات القادمة من الـ API
    const [categories, setCategories] = useState([]);

    // نص البحث المكتوب من المستخدم
    const [searchQuery, setSearchQuery] = useState("");

    // التصنيف المحدد للفلترة (فارغ = عرض الجميع)
    const [selectedCategory, setSelectedCategory] = useState("");

    // ترتيب المنتجات (افتراضي / السعر تصاعدي / السعر تنازلي)
    const [sortOrder, setSortOrder] = useState("default");

    // حالة التحميل
    const [isLoading, setIsLoading] = useState(true);

    // رسالة الخطأ
    const [error, setError] = useState("");

    // ==========================================================
    // تحميل المنتجات والتصنيفات معاً عند فتح الصفحة
    // ==========================================================
    const loadData = async () => {
        setIsLoading(true);
        setError("");
        try {
            // تنفيذ الطلبين بالتوازي لتوفير الوقت
            const [productsData, categoriesData] = await Promise.all([
                getProducts(),
                getCategories()
            ]);
            setProducts(productsData);
            setCategories(categoriesData);
        } catch (err) {
            console.error("خطأ في تحميل البيانات:", err);
            setError("فشل تحميل المنتجات، يرجى المحاولة مرة أخرى.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // ==========================================================
    // منطق الفلترة والبحث والترتيب
    // يُعاد تطبيقه تلقائياً كلما تغير أي من المتغيرات المعتمدة عليه
    // ==========================================================
    const getFilteredAndSortedProducts = () => {
        let filtered = [...products];

        // 1. فلترة حسب التصنيف المحدد
        if (selectedCategory) {
            filtered = filtered.filter(
                p => p.categoryName === selectedCategory
            );
        }

        // 2. فلترة حسب نص البحث (في الاسم)
        if (searchQuery.trim()) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // 3. الترتيب
        if (sortOrder === "price_asc") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortOrder === "price_desc") {
            filtered.sort((a, b) => b.price - a.price);
        }

        return filtered;
    };

    // نتيجة الفلترة النهائية التي سيتم عرضها
    const displayedProducts = getFilteredAndSortedProducts();

    // ==========================================================
    // دالة إعادة تهيئة جميع الفلاتر
    // ==========================================================
    const resetFilters = () => {
        setSearchQuery("");
        setSelectedCategory("");
        setSortOrder("default");
    };

    return (
        <div className="container-fluid mt-4" dir="rtl">
            <div className="container">

                {/* عنوان الصفحة */}
                <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                    <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                        <FaThList className="text-primary" />
                        <span>تسوق منتجاتنا</span>
                    </h2>
                    <span className="badge bg-primary rounded-pill fs-6 px-3 py-2">
                        {displayedProducts.length} منتج
                    </span>
                </div>

                {/* ===== شريط البحث والفلاتر ===== */}
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-light">
                    <div className="row g-3 align-items-end">

                        {/* حقل البحث النصي */}
                        <div className="col-lg-5 col-md-12">
                            <label className="form-label fw-semibold text-secondary mb-1">
                                <FaSearch className="me-1" />
                                البحث عن منتج
                            </label>
                            <div className="input-group shadow-sm">
                                <input
                                    type="text"
                                    className="form-control rounded-end-3"
                                    placeholder="اكتب اسم المنتج..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                {searchQuery && (
                                    <button
                                        className="btn btn-outline-secondary rounded-start-3"
                                        onClick={() => setSearchQuery("")}
                                        title="مسح البحث"
                                    >
                                        <FaTimes />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* قائمة اختيار التصنيف */}
                        <div className="col-lg-3 col-md-6">
                            <label className="form-label fw-semibold text-secondary mb-1">
                                الفلترة بالتصنيف
                            </label>
                            <select
                                className="form-select shadow-sm rounded-3"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">جميع التصنيفات</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.name}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* قائمة الترتيب */}
                        <div className="col-lg-3 col-md-6">
                            <label className="form-label fw-semibold text-secondary mb-1">
                                الترتيب
                            </label>
                            <select
                                className="form-select shadow-sm rounded-3"
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                            >
                                <option value="default">الافتراضي</option>
                                <option value="price_asc">السعر: من الأقل للأعلى</option>
                                <option value="price_desc">السعر: من الأعلى للأقل</option>
                            </select>
                        </div>

                        {/* زر إعادة تهيئة الفلاتر */}
                        <div className="col-lg-1 col-md-12 d-grid">
                            <button
                                className="btn btn-outline-danger rounded-3 shadow-sm"
                                onClick={resetFilters}
                                title="إعادة تهيئة الفلاتر"
                            >
                                <FaTimes />
                            </button>
                        </div>

                    </div>
                </div>

                {/* ===== منطقة عرض المنتجات ===== */}

                {/* 1. حالة التحميل */}
                {isLoading ? (
                    <div className="d-flex flex-column align-items-center justify-content-center py-5">
                        <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
                            <span className="visually-hidden">جاري التحميل...</span>
                        </div>
                        <p className="text-muted fw-semibold">جاري جلب أحدث المنتجات من المتجر...</p>
                    </div>

                // 2. حالة الخطأ
                ) : error ? (
                    <div className="alert alert-danger text-center p-5 rounded-4 shadow-sm" role="alert">
                        <h4 className="alert-heading fw-bold mb-3">عذراً، حدث خطأ!</h4>
                        <p className="mb-4">{error}</p>
                        <button className="btn btn-outline-danger px-4 py-2 rounded-3 fw-bold" onClick={loadData}>
                            إعادة محاولة التحميل
                        </button>
                    </div>

                // 3. لا توجد نتائج للبحث أو الفلترة
                ) : displayedProducts.length === 0 ? (
                    <div className="text-center py-5 bg-light rounded-4 border">
                        <FaSearch className="text-muted mb-3" style={{ fontSize: "3rem" }} />
                        <h4 className="text-muted fw-semibold mb-2">لا توجد نتائج مطابقة</h4>
                        <p className="text-muted mb-4">جرب تغيير كلمة البحث أو اختيار تصنيف مختلف.</p>
                        <button className="btn btn-outline-primary px-4 py-2 rounded-3" onClick={resetFilters}>
                            عرض جميع المنتجات
                        </button>
                    </div>

                // 4. عرض المنتجات في شبكة متجاوبة
                ) : (
                    <div className="row g-4">
                        {displayedProducts.map((product) => (
                            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6" key={product.id}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default Products;