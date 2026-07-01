import { Link, useNavigate } from "react-router-dom";
import { addToCart } from "../../api/cartApi";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
// استيراد الأيقونات المفيدة
import { FaShoppingCart, FaInfoCircle } from "react-icons/fa";
// استيراد SweetAlert2 للتنبيهات العصرية والمنبثقات التفاعلية
import Swal from "sweetalert2";

// ==========================================================
// مكون بطاقة المنتج الفردي (ProductCard)
// يُستخدم لعرض تفاصيل موجزة عن منتج معين، مع إتاحة إضافته للسلة أو الانتقال لتفاصيله
// ==========================================================
function ProductCard({ product }) {
    // هوك الملاحة لتوجيه المستخدمين
    const navigate = useNavigate();

    // جلب دالة إعادة تحميل السلة من السياق العام للسلة
    const { loadCart } = useCart();

    // جلب حالة المصادقة لمعرفة هل المستخدم مسجل دخول حالياً أم لا
    const { isAuthenticated } = useAuth();

    // ==========================================================
    // دالة إضافة المنتج إلى السلة (handleAddToCart)
    // تقوم بالتحقق من حالة الدخول وإرسال طلب الإضافة للباك إند
    // ==========================================================
    const handleAddToCart = async () => {
        // 1. التحقق من تسجيل الدخول: إذا لم يكن مسجلاً، نطلب منه الدخول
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
                    navigate("/login"); // التوجيه لصفحة تسجيل الدخول
                }
            });
            return;
        }

        // 2. إذا كان مسجلاً، نرسل طلب الإضافة إلى السلة
        try {
            await addToCart(product.id, 1); // إضافة قطعة واحدة افتراضياً
            await loadCart(); // تحديث السلة في شريط التنقل فوراً

            // إظهار إشعار سريع (Toast) بنجاح الإضافة
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true
            });

            Toast.fire({
                icon: "success",
                title: "تمت إضافة المنتج إلى السلة بنجاح"
            });

        } catch (error) {
            console.error("خطأ في إضافة المنتج:", error);
            Swal.fire({
                title: "خطأ!",
                text: "حدث خطأ غير متوقع أثناء إضافة المنتج للسلة، يرجى المحاولة لاحقاً.",
                icon: "error",
                confirmButtonText: "حسناً"
            });
        }
    };

    return (
        // بطاقة منتج بظل خفيف، وتأثير حركي عند تمرير مؤشر الفأرة (hover)
        <div className="card shadow-sm h-100 border-0 rounded-4 overflow-hidden position-relative product-card-hover">
            
            {/* شارة التصنيف (Category Badge) بالأعلى */}
            {product.categoryName && (
                <span className="position-absolute top-0 right-0 m-3 badge bg-dark bg-opacity-75 rounded-pill fs-7 text-white z-3">
                    {product.categoryName}
                </span>
            )}

            {/* صورة المنتج مع فحص وجودها وعرض بديل في حال غيابها */}
            <div className="position-relative overflow-hidden" style={{ height: "220px" }}>
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        className="card-img-top w-100 h-100"
                        alt={product.name}
                        style={{ objectFit: "cover", transition: "transform 0.3s ease" }}
                    />
                ) : (
                    <div className="d-flex align-items-center justify-content-center bg-light text-muted w-100 h-100 fs-6">
                        لا توجد صورة
                    </div>
                )}

                {/* شارة نفاد الكمية */}
                {product.stockQuantity <= 0 && (
                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex align-items-center justify-content-center">
                        <span className="badge bg-danger fs-5 px-3 py-2 rounded-3 shadow">نفذت الكمية</span>
                    </div>
                )}
            </div>

            {/* محتوى البطاقة */}
            <div className="card-body d-flex flex-column p-4">
                
                {/* اسم المنتج */}
                <h5 className="card-title fw-bold text-dark text-truncate mb-2" title={product.name}>
                    {product.name}
                </h5>

                {/* وصف المنتج (مختصر) */}
                <p className="card-text text-muted text-start text-clamp-2 mb-3 fs-7" style={{ height: "38px", overflow: "hidden" }}>
                    {product.description || "لا يوجد وصف متوفر لهذا المنتج حالياً."}
                </p>

                {/* السعر وتنبيه انخفاض المخزن */}
                <div className="mt-auto d-flex justify-content-between align-items-center mb-3">
                    <span className="text-primary fw-bold fs-4">
                        {product.price.toLocaleString("ar-SA")} $
                    </span>

                    {/* إشعار تحذيري في حال كانت الكمية قليلة جداً (أقل من 5 قطع وأكثر من صفر) */}
                    {product.stockQuantity > 0 && product.stockQuantity < 5 && (
                        <span className="badge bg-warning text-dark rounded-pill fs-8">
                            متبقي {product.stockQuantity} فقط!
                        </span>
                    )}
                </div>

                {/* أزرار العمليات (تفاصيل المنتج + إضافة للسلة) */}
                <div className="d-flex gap-2 mt-2">
                    
                    {/* زر إضافة إلى السلة */}
                    <button
                        className="btn btn-primary bg-gradient rounded-3 py-2 px-3 flex-grow-1 d-flex align-items-center justify-content-center gap-2 fw-semibold"
                        onClick={handleAddToCart}
                        disabled={product.stockQuantity <= 0}
                    >
                        <FaShoppingCart />
                        <span>إضافة</span>
                    </button>

                    {/* زر عرض التفاصيل */}
                    <Link
                        to={`/products/${product.id}`}
                        className="btn btn-outline-secondary rounded-3 py-2 px-3 d-flex align-items-center justify-content-center"
                        title="عرض تفاصيل المنتج كاملة"
                    >
                        <FaInfoCircle className="fs-5" />
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;