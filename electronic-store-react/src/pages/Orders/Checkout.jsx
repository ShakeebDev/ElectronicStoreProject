import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { checkout } from "../../api/orderApi";
import {
    FaCreditCard,
    FaMapMarkerAlt,
    FaPhone,
    FaUser,
    FaCheckCircle,
    FaArrowLeft,
    FaShoppingBag
} from "react-icons/fa";
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة إتمام الشراء (Checkout Page)
// يعرض ملخص الطلب ونموذج بيانات الشحن، ويرسل الطلب للباك إند
// ==========================================================
function Checkout() {
    const navigate = useNavigate();
    const { cart, loadCart } = useCart();
    const { isAuthenticated, user } = useAuth();

    // حالة بيانات نموذج الشحن
    const [formData, setFormData] = useState({
        fullName: user?.name || "",
        phone: "",
        address: "",
        city: "",
        notes: ""
    });

    // حالة أخطاء التحقق
    const [errors, setErrors] = useState({});

    // حالة التحميل أثناء إرسال الطلب
    const [isLoading, setIsLoading] = useState(false);

    // ==========================================================
    // حساب الإجمالي
    // ==========================================================
    const calculateTotal = () => {
        if (!cart || !cart.items) return 0;
        return cart.items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    };

    // ==========================================================
    // التعامل مع تغيير الحقول
    // ==========================================================
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" });
        }
    };

    // ==========================================================
    // التحقق من صحة بيانات الشحن
    // ==========================================================
    const validateForm = () => {
        const tempErrors = {};

        if (!formData.fullName.trim())
            tempErrors.fullName = "الاسم الكامل مطلوب";

        if (!formData.phone.trim())
            tempErrors.phone = "رقم الهاتف مطلوب";
        else if (!/^[0-9+\s-]{7,15}$/.test(formData.phone.trim()))
            tempErrors.phone = "رقم الهاتف غير صالح";

        if (!formData.address.trim())
            tempErrors.address = "العنوان التفصيلي مطلوب";

        if (!formData.city.trim())
            tempErrors.city = "المدينة مطلوبة";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    // ==========================================================
    // إرسال الطلب (handleCheckout)
    // ==========================================================
    const handleCheckout = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        try {
            // استدعاء API الشراء مع بيانات الشحن
            const result = await checkout({
                shippingAddress: `${formData.address}، ${formData.city}`,
                phone: formData.phone,
                notes: formData.notes
            });

            // تحديث السلة (ستصبح فارغة بعد إتمام الطلب)
            await loadCart();

            // إظهار رسالة نجاح منبثقة مع معرف الطلب
            await Swal.fire({
                title: "تم تأكيد طلبك! 🎉",
                html: `
                    <p class="mb-2">شكراً لتسوقك معنا!</p>
                    <p class="mb-1">رقم طلبك: <strong class="text-primary">#${result.orderId}</strong></p>
                    <p class="text-muted">سيتم التواصل معك قريباً لتأكيد التسليم.</p>
                `,
                icon: "success",
                confirmButtonText: "عرض طلباتي",
                customClass: {
                    confirmButton: "btn btn-primary px-4 py-2 rounded-3"
                },
                buttonsStyling: false
            });

            // التوجيه لصفحة طلباتي
            navigate("/my-orders");

        } catch (error) {
            console.error("خطأ في إتمام الطلب:", error);
            Swal.fire({
                title: "خطأ في معالجة الطلب",
                text: error.response?.data || "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى.",
                icon: "error",
                confirmButtonText: "حسناً"
            });
        } finally {
            setIsLoading(false);
        }
    };

    // حالة: غير مسجل دخول
    if (!isAuthenticated) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "480px" }}>
                    <FaCreditCard className="text-muted mb-4 mx-auto" style={{ fontSize: "4rem" }} />
                    <h3 className="fw-bold mb-3">تسجيل الدخول مطلوب</h3>
                    <p className="text-muted mb-4">يجب تسجيل الدخول أولاً لإتمام عملية الشراء.</p>
                    <Link to="/login" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold">
                        تسجيل الدخول
                    </Link>
                </div>
            </div>
        );
    }

    // حالة: السلة فارغة
    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "480px" }}>
                    <FaShoppingBag className="text-muted mb-4 mx-auto" style={{ fontSize: "4rem" }} />
                    <h3 className="fw-bold mb-3">سلتك فارغة</h3>
                    <p className="text-muted mb-4">لا يمكن إتمام الشراء بسلة فارغة.</p>
                    <Link to="/products" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold">
                        تصفح المنتجات
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5 mb-5" dir="rtl">

            {/* عنوان الصفحة */}
            <div className="d-flex align-items-center gap-3 mb-4 border-bottom pb-3">
                <FaCreditCard className="text-primary fs-3" />
                <h2 className="fw-bold text-dark mb-0">إتمام عملية الشراء</h2>
            </div>

            <div className="row g-4">

                {/* ===== العمود الأيمن: نموذج بيانات الشحن ===== */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm rounded-4 p-4">
                        <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                            <FaMapMarkerAlt className="text-danger" />
                            <span>بيانات الشحن والتسليم</span>
                        </h5>

                        <form onSubmit={handleCheckout} noValidate>

                            {/* الاسم الكامل */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary">الاسم الكامل</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-start-0 rounded-end-3 text-secondary">
                                        <FaUser />
                                    </span>
                                    <input
                                        type="text"
                                        name="fullName"
                                        className={`form-control border-end-0 rounded-start-3 ${errors.fullName ? "is-invalid" : ""}`}
                                        placeholder="اكتب اسمك الكامل"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                    {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                                </div>
                            </div>

                            {/* رقم الهاتف */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary">رقم الهاتف</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-start-0 rounded-end-3 text-secondary">
                                        <FaPhone />
                                    </span>
                                    <input
                                        type="tel"
                                        name="phone"
                                        className={`form-control border-end-0 rounded-start-3 ${errors.phone ? "is-invalid" : ""}`}
                                        placeholder="05xxxxxxxx"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                                </div>
                            </div>

                            {/* المدينة والعنوان في صف واحد */}
                            <div className="row g-3 mb-3">
                                <div className="col-md-4">
                                    <label className="form-label fw-semibold text-secondary">المدينة</label>
                                    <input
                                        type="text"
                                        name="city"
                                        className={`form-control rounded-3 ${errors.city ? "is-invalid" : ""}`}
                                        placeholder="مثال: الرياض"
                                        value={formData.city}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                    {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                                </div>
                                <div className="col-md-8">
                                    <label className="form-label fw-semibold text-secondary">العنوان التفصيلي</label>
                                    <input
                                        type="text"
                                        name="address"
                                        className={`form-control rounded-3 ${errors.address ? "is-invalid" : ""}`}
                                        placeholder="الحي، الشارع، رقم المبنى"
                                        value={formData.address}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                                </div>
                            </div>

                            {/* ملاحظات إضافية */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold text-secondary">
                                    ملاحظات إضافية <span className="text-muted fw-normal">(اختياري)</span>
                                </label>
                                <textarea
                                    name="notes"
                                    className="form-control rounded-3"
                                    rows="3"
                                    placeholder="أي تعليمات خاصة للتوصيل..."
                                    value={formData.notes}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                />
                            </div>

                            {/* زر تأكيد الطلب */}
                            <button
                                type="submit"
                                className="btn btn-success bg-gradient w-100 py-3 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow fs-5"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm" role="status"></span>
                                        <span>جاري تأكيد الطلب...</span>
                                    </>
                                ) : (
                                    <>
                                        <FaCheckCircle />
                                        <span>تأكيد الطلب الآن</span>
                                    </>
                                )}
                            </button>

                        </form>
                    </div>

                    {/* رابط العودة للسلة */}
                    <div className="mt-3">
                        <Link to="/cart" className="text-decoration-none text-secondary fw-semibold d-inline-flex align-items-center gap-2">
                            <FaArrowLeft />
                            <span>العودة لسلة المشتريات</span>
                        </Link>
                    </div>
                </div>

                {/* ===== العمود الأيسر: ملخص الطلب ===== */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: "100px" }}>
                        <h5 className="fw-bold border-bottom pb-3 mb-4 d-flex align-items-center gap-2">
                            <FaShoppingBag className="text-primary" />
                            <span>ملخص طلبك</span>
                        </h5>

                        {/* قائمة عناصر الطلب */}
                        <div className="d-flex flex-column gap-3 mb-4">
                            {cart.items.map((item) => (
                                <div key={item.productId} className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="badge bg-primary rounded-pill">{item.quantity}</span>
                                        <span className="text-dark fw-semibold text-truncate" style={{ maxWidth: "160px" }}>
                                            {item.productName}
                                        </span>
                                    </div>
                                    <span className="fw-bold text-muted">
                                        {(item.price * item.quantity).toLocaleString("ar-SA")} $
                                    </span>
                                </div>
                            ))}
                        </div>

                        <hr className="my-3" />

                        {/* الإجمالي */}
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-muted">المجموع الفرعي</span>
                            <span className="fw-semibold">{calculateTotal().toLocaleString("ar-SA")} $</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-muted">رسوم الشحن</span>
                            <span className="text-success fw-semibold">مجاني</span>
                        </div>

                        <hr className="my-3" />

                        <div className="d-flex justify-content-between align-items-center fw-bold fs-5">
                            <span>الإجمالي الكلي</span>
                            <span className="text-primary">{calculateTotal().toLocaleString("ar-SA")} $</span>
                        </div>

                        {/* إشعار توصيل مجاني */}
                        <div className="alert alert-success rounded-3 mt-3 py-2 text-center mb-0" role="alert">
                            ✅ توصيل مجاني لجميع المناطق
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Checkout;
