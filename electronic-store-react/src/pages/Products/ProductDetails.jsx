import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById } from "../../api/productApi";
import { addToCart } from "../../api/cartApi";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
// استيراد أيقونات Bootstrap/FontAwesome المتاحة
import { FaShoppingCart, FaArrowRight, FaPlus, FaMinus } from "react-icons/fa";
// استيراد SweetAlert2 للإشعارات والمنبثقات التفاعلية
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة تفاصيل المنتج (ProductDetails Component)
// يعرض صفحة كاملة لمعلومات المنتج المحدد، وإمكانية تحديد الكمية وإضافته للسلة
// ==========================================================
function ProductDetails() {
    // جلب معرف المنتج من معلمات العنوان (URL Parameters)
    const { id } = useParams();
    const navigate = useNavigate();

    // جلب سياق السلة لتحديث عداد العناصر تلقائياً
    const { loadCart } = useCart();
    // جلب حالة المصادقة للتحقق من تسجيل دخول المستخدم قبل الشراء
    const { isAuthenticated } = useAuth();

    // حالات التخزين المحلية
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1); // الكمية المحددة للشراء (تبدأ بـ 1)
    const [isLoading, setIsLoading] = useState(true); // مؤشر الانتظار
    const [error, setError] = useState(""); // تخزين الأخطاء

    // ==========================================================
    // جلب بيانات المنتج المحدد من الباك إند عند تحميل الصفحة
    // ==========================================================
    const loadProductDetails = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getProductById(id);
            setProduct(data);
        } catch (err) {
            console.error("خطأ في جلب تفاصيل المنتج:", err);
            setError("عذراً، فشل تحميل تفاصيل هذا المنتج. قد يكون غير موجود أو هناك مشكلة في الخادم.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadProductDetails();
    }, [id]);

    // ==========================================================
    // دوال التحكم بالكمية المحددة (الزيادة والنقصان)
    // ==========================================================
    const handleIncrement = () => {
        // عدم السماح بتجاوز الكمية المتوفرة في المخزن
        if (quantity < product.stockQuantity) {
            setQuantity(prev => prev + 1);
        } else {
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 1500
            });
            Toast.fire({
                icon: "warning",
                title: "عذراً، لقد وصلت للحد الأقصى للمخزون المتوفر!"
            });
        }
    };

    const handleDecrement = () => {
        // عدم السماح بالنزول عن قطعة واحدة
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    // ==========================================================
    // دالة إضافة الكمية المحددة إلى السلة
    // ==========================================================
    const handleAddToCart = async () => {
        // 1. التحقق من تسجيل الدخول
        if (!isAuthenticated) {
            Swal.fire({
                title: "تسجيل الدخول مطلوب",
                text: "يجب عليك تسجيل الدخول أولاً لتتمكن من إضافة المنتجات إلى عربة التسوق.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "سجل الدخول الآن",
                cancelButtonText: "إلغاء",
                customClass: {
                    confirmButton: "btn btn-primary px-4 py-2 rounded-3 me-2",
                    cancelButton: "btn btn-outline-secondary px-4 py-2 rounded-3 ms-2"
                },
                buttonsStyling: false
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate("/login");
                }
            });
            return;
        }

        // 2. إرسال طلب الإضافة بالكمية المختارة
        try {
            await addToCart(product.id, quantity);
            await loadCart(); // تحديث شريط التنقل

            // إظهار إشعار Toast بنجاح الإضافة
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true
            });

            Toast.fire({
                icon: "success",
                title: `تمت إضافة (${quantity}) قطع من المنتج للسلة`
            });

        } catch (err) {
            console.error("خطأ في إضافة المنتج للسلة:", err);
            Swal.fire({
                title: "خطأ!",
                text: "حدث خطأ غير متوقع أثناء إضافة المنتج للسلة، يرجى المحاولة لاحقاً.",
                icon: "error",
                confirmButtonText: "حسناً"
            });
        }
    };

    // 1. حالة التحميل
    if (isLoading) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
                    <span className="visually-hidden">جاري التحميل...</span>
                </div>
                <p className="text-muted fw-semibold">جاري جلب تفاصيل المنتج...</p>
            </div>
        );
    }

    // 2. حالة حدوث خطأ
    if (error || !product) {
        return (
            <div className="container mt-5" dir="rtl">
                <div className="alert alert-danger text-center p-5 rounded-4 shadow-sm" role="alert">
                    <h4 className="alert-heading fw-bold mb-3">خطأ في تحميل الصفحة</h4>
                    <p className="mb-4">{error || "هذا المنتج غير متوفر."}</p>
                    <Link to="/products" className="btn btn-danger px-4 py-2 rounded-3">
                        العودة لقائمة المنتجات
                    </Link>
                </div>
            </div>
        );
    }

    return (
        // تهيئة الصفحة باتجاه من اليمين إلى اليسار (RTL)
        <div className="container mt-5" dir="rtl">
            
            {/* رابط الرجوع إلى كتالوج المنتجات */}
            <div className="mb-4">
                <Link to="/products" className="text-decoration-none text-secondary fw-semibold d-inline-flex align-items-center gap-2 hover-primary">
                    <FaArrowRight />
                    <span>العودة لقائمة المنتجات</span>
                </Link>
            </div>

            {/* تفاصيل المنتج داخل صف متجاوب */}
            <div className="row g-5">
                
                {/* العمود الأيمن (الفرونت إند RTL): صورة المنتج */}
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white p-2">
                        {product.imageUrl ? (
                            <img
                                src={product.imageUrl}
                                className="img-fluid rounded-4 w-100"
                                alt={product.name}
                                style={{ maxHeight: "480px", objectFit: "cover" }}
                            />
                        ) : (
                            <div className="d-flex align-items-center justify-content-center bg-light text-muted rounded-4 w-100" style={{ height: "400px" }}>
                                <span className="fs-5">لا توجد صورة متوفرة للمنتج</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* العمود الأيسر (الفرونت إند RTL): معلومات المنتج وأزرار الشراء */}
                <div className="col-lg-6">
                    <div className="d-flex flex-column h-100">
                        
                        {/* تصنيف المنتج كشارة علوية */}
                        <div className="mb-2">
                            <span className="badge bg-dark px-3 py-2 rounded-pill fs-7">{product.categoryName}</span>
                        </div>

                        {/* اسم المنتج */}
                        <h1 className="fw-bold text-dark mb-3">{product.name}</h1>

                        {/* السعر البارز */}
                        <h3 className="text-primary fw-bold mb-4 fs-2">
                            {product.price.toLocaleString("ar-SA")} $
                        </h3>

                        {/* حالة المخزون (Badge) */}
                        <div className="mb-4">
                            {product.stockQuantity <= 0 ? (
                                <span className="badge bg-danger px-3 py-2 rounded-3 fs-6">غير متوفر (نفذت الكمية)</span>
                            ) : product.stockQuantity < 5 ? (
                                <span className="badge bg-warning text-dark px-3 py-2 rounded-3 fs-6">
                                    كمية محدودة! متبقي {product.stockQuantity} قطع فقط
                                </span>
                            ) : (
                                <span className="badge bg-success px-3 py-2 rounded-3 fs-6">
                                    متوفر في المخزن ({product.stockQuantity} قطعة)
                                </span>
                            )}
                        </div>

                        {/* وصف المنتج بالتفصيل */}
                        <div className="mb-4">
                            <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">وصف المنتج</h5>
                            <p className="text-muted lh-lg" style={{ textAlign: "justify" }}>
                                {product.description || "لا يوجد وصف تفصيلي متوفر لهذا المنتج حالياً في المتجر."}
                            </p>
                        </div>

                        {/* محدد الكمية للشراء وزر الإضافة (يظهران فقط إن كان المنتج متوفراً) */}
                        {product.stockQuantity > 0 && (
                            <div className="mt-auto pt-3 border-top">
                                <div className="d-flex align-items-center flex-wrap gap-4">
                                    
                                    {/* متحكم الكمية */}
                                    <div>
                                        <label className="form-label fw-bold text-secondary mb-2">الكمية المطلوبة</label>
                                        <div className="input-group" style={{ width: "140px" }}>
                                            <button
                                                className="btn btn-outline-secondary px-3"
                                                type="button"
                                                onClick={handleDecrement}
                                                disabled={quantity <= 1}
                                            >
                                                <FaMinus />
                                            </button>
                                            <input
                                                type="text"
                                                className="form-control text-center fw-bold bg-white"
                                                value={quantity}
                                                readOnly
                                            />
                                            <button
                                                className="btn btn-outline-secondary px-3"
                                                type="button"
                                                onClick={handleIncrement}
                                                disabled={quantity >= product.stockQuantity}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                    </div>

                                    {/* زر إضافة إلى السلة بالكمية المحددة */}
                                    <div className="flex-grow-1 align-self-end">
                                        <button
                                            className="btn btn-primary bg-gradient w-100 py-3 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow"
                                            onClick={handleAddToCart}
                                        >
                                            <FaShoppingCart className="fs-5" />
                                            <span>إضافة إلى سلة المشتريات</span>
                                        </button>
                                    </div>

                                </div>
                            </div>
                        )}

                    </div>
                </div>

            </div>

        </div>
    );
}

export default ProductDetails;
