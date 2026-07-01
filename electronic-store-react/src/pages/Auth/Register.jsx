import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../api/authApi";
// استيراد أيقونات Bootstrap/FontAwesome المتاحة من مكتبة react-icons
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";
// استيراد مكتبة SweetAlert2 لعرض تنبيهات نجاح ممتازة وعصرية للمستخدم
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة إنشاء حساب جديد (Register Component)
// صفحة تتيح للزوار الجدد إنشاء حساب في المتجر الإلكتروني
// ==========================================================
function Register() {
    // هوك للتنقل بين الصفحات برمجياً (مثلاً لتوجيه المستخدم لصفحة تسجيل الدخول بعد النجاح)
    const navigate = useNavigate();

    // حالة لتخزين بيانات النموذج (الاسم الكامل، البريد، كلمة المرور)
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: ""
    });

    // حالة لتخزين أخطاء التحقق من المدخلات المحلية (Client-side validation errors)
    const [errors, setErrors] = useState({});

    // حالة لتخزين رسالة الخطأ العامة القادمة من الخادم (Server validation errors)
    const [serverError, setServerError] = useState("");

    // حالة لمعرفة هل جاري إرسال الطلب وحفظ البيانات (Loading state)
    const [isLoading, setIsLoading] = useState(false);

    // ==========================================================
    // دالة التعامل مع تغيير الحقول (handleChange)
    // تقوم بتحديث قيم formData وتصفير الأخطاء المعروضة للحقل المعني فوراً
    // ==========================================================
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // إخفاء رسالة التحقق الخاصة بالحقل الذي يتم تعديله حالياً
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ""
            });
        }

        // إخفاء خطأ الخادم عند بدء تعديل البيانات
        if (serverError) {
            setServerError("");
        }
    };

    // ==========================================================
    // دالة التحقق من صحة المدخلات محلياً (validateForm)
    // ==========================================================
    const validateForm = () => {
        let tempErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // التحقق من الاسم الكامل
        if (!formData.fullName.trim()) {
            tempErrors.fullName = "الاسم الكامل مطلوب";
        } else if (formData.fullName.trim().length < 3) {
            tempErrors.fullName = "الاسم الكامل يجب أن يكون 3 حروف على الأقل";
        }

        // التحقق من البريد الإلكتروني
        if (!formData.email.trim()) {
            tempErrors.email = "البريد الإلكتروني مطلوب";
        } else if (!emailRegex.test(formData.email)) {
            tempErrors.email = "صيغة البريد الإلكتروني غير صحيحة";
        }

        // التحقق من كلمة المرور
        if (!formData.password) {
            tempErrors.password = "كلمة المرور مطلوبة";
        } else if (formData.password.length < 6) {
            tempErrors.password = "يجب أن تكون كلمة المرور 6 أحرف على الأقل";
        }

        setErrors(tempErrors);
        // ترجع true إذا كان النموذج صالحاً للإرسال (لا توجد أخطاء)
        return Object.keys(tempErrors).length === 0;
    };

    // ==========================================================
    // دالة إرسال البيانات للتسجيل (handleSubmit)
    // ==========================================================
    const handleSubmit = async (e) => {
        e.preventDefault(); // منع سلوك إرسال النموذج الافتراضي وإعادة تحميل الصفحة

        // التأكد من صحة المدخلات أولاً
        if (!validateForm()) return;

        setIsLoading(true); // تشغيل مؤشر التحميل
        setServerError(""); // تصفير الأخطاء السابقة

        try {
            // استدعاء دالة الـ API الخاصة بإنشاء الحساب
            await registerUser(formData);

            // عرض رسالة نجاح منبثقة ممتازة باللغة العربية باستخدام SweetAlert2
            Swal.fire({
                title: "تم التسجيل بنجاح!",
                text: "لقد تم إنشاء حسابك بنجاح، يمكنك الآن تسجيل الدخول.",
                icon: "success",
                confirmButtonText: "حسناً",
                customClass: {
                    confirmButton: "btn btn-success px-4 py-2 rounded-3"
                },
                buttonsStyling: false
            }).then(() => {
                // توجيه المستخدم لصفحة تسجيل الدخول بعد ضغط موافق
                navigate("/login");
            });

        } catch (error) {
            console.error("خطأ في إنشاء الحساب:", error);

            // قراءة رسالة الخطأ القادمة من الباك إند
            if (error.response && error.response.status === 400) {
                // إذا أرسل الخادم رسالة تفيد بوجود البريد مسبقاً
                if (error.response.data === "Email already exists" || (error.response.data.message && error.response.data.message.includes("exists"))) {
                    setServerError("هذا البريد الإلكتروني مسجل بالفعل لدينا! يرجى استخدام بريد آخر.");
                } else {
                    setServerError(error.response.data || "البيانات المرسلة غير صالحة، يرجى مراجعة الحقول.");
                }
            } else {
                setServerError("حدث خطأ أثناء الاتصال بالخادم، يرجى المحاولة لاحقاً.");
            }
        } finally {
            setIsLoading(false); // إيقاف مؤشر التحميل
        }
    };

    return (
        // تهيئة الصفحة باتجاه من اليمين إلى اليسار (rtl) لتناسب اللغة العربية
        <div className="container mt-5" dir="rtl">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    
                    {/* بطاقة إنشاء الحساب بتصميم أنيق وظل عميق */}
                    <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                        
                        {/* رأس البطاقة بخلفية خضراء متدرجة تعبر عن نجاح الإنشاء */}
                        <div className="card-header bg-gradient bg-success text-white py-4 text-center">
                            <h3 className="mb-0 fw-bold">إنشاء حساب جديد</h3>
                            <small className="opacity-75">انضم إلينا واستمتع بتجربة تسوق فريدة</small>
                        </div>

                        <div className="card-body p-4">
                            
                            {/* صندوق تنبيه يعرض خطأ السيرفر إن وجد */}
                            {serverError && (
                                <div className="alert alert-danger text-center py-2 rounded-3 mb-4" role="alert">
                                    {serverError}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} noValidate>
                                
                                {/* حقل الاسم الكامل */}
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
                                            placeholder="اكتب اسمك الثلاثي"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            disabled={isLoading}
                                        />
                                        {errors.fullName && (
                                            <div className="invalid-feedback text-start">{errors.fullName}</div>
                                        )}
                                    </div>
                                </div>

                                {/* حقل البريد الإلكتروني */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold text-secondary">البريد الإلكتروني</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-start-0 rounded-end-3 text-secondary">
                                            <FaEnvelope />
                                        </span>
                                        <input
                                            type="email"
                                            name="email"
                                            className={`form-control border-end-0 rounded-start-3 ${errors.email ? "is-invalid" : ""}`}
                                            placeholder="example@mail.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={isLoading}
                                        />
                                        {errors.email && (
                                            <div className="invalid-feedback text-start">{errors.email}</div>
                                        )}
                                    </div>
                                </div>

                                {/* حقل كلمة المرور */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary">كلمة المرور</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-start-0 rounded-end-3 text-secondary">
                                            <FaLock />
                                        </span>
                                        <input
                                            type="password"
                                            name="password"
                                            className={`form-control border-end-0 rounded-start-3 ${errors.password ? "is-invalid" : ""}`}
                                            placeholder="••••••••"
                                            value={formData.password}
                                            onChange={handleChange}
                                            disabled={isLoading}
                                        />
                                        {errors.password && (
                                            <div className="invalid-feedback text-start">{errors.password}</div>
                                        )}
                                    </div>
                                </div>

                                {/* زر إرسال النموذج */}
                                <button
                                    type="submit"
                                    className="btn btn-success w-100 py-2.5 rounded-3 fw-bold bg-gradient shadow-sm d-flex align-items-center justify-content-center gap-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            <span>جاري التسجيل...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaUserPlus />
                                            <span>تسجيل الحساب</span>
                                        </>
                                    )}
                                </button>

                            </form>

                            {/* رابط للتوجه لصفحة تسجيل الدخول للمستخدمين المسجلين سابقاً */}
                            <div className="text-center mt-4">
                                <span className="text-muted">لديك حساب بالفعل؟ </span>
                                <Link to="/login" className="text-success fw-bold text-decoration-none hover-underline">
                                    سجل الدخول هنا
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Register;