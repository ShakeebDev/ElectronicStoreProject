import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";
// استيراد الأيقونات من مكتبة react-icons لتحسين المظهر البصري للمدخلات
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";

// ==========================================================
// مكون صفحة تسجيل الدخول (Login Component)
// صفحة تتيح للمستخدمين تسجيل الدخول باستخدام البريد الإلكتروني وكلمة المرور
// ==========================================================
function Login() {
    // هوك للتنقل بين المسارات والصفحات برمجياً
    const navigate = useNavigate();

    // جلب دالة تسجيل الدخول (login) من سياق المصادقة (AuthContext)
    const { login } = useAuth();

    // حالة لتخزين بيانات النموذج (البريد الإلكتروني وكلمة المرور)
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // حالة لتخزين أخطاء التحقق من المدخلات (Client-side validation errors)
    const [errors, setErrors] = useState({});

    // حالة لتخزين الخطأ العام الراجع من الخادم (Server response error)
    const [serverError, setServerError] = useState("");

    // حالة لمعرفة هل جاري إرسال الطلب للخادم حالياً (Loading state)
    // تُستخدم لتعطيل الأزرار وعرض مؤشر التحميل أثناء الاتصال بالـ API
    const [isLoading, setIsLoading] = useState(false);

    // ==========================================================
    // دالة التعامل مع تغيير قيم المدخلات (handleChange)
    // تقوم بتحديث حالة النموذج فور كتابة المستخدم في الحقول
    // ==========================================================
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // إزالة أخطاء التحقق الخاصة بالحقل الجاري تعديله فوراً لتحسين تجربة المستخدم
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ""
            });
        }

        // إزالة خطأ الخادم العام عند تعديل أي حقل
        if (serverError) {
            setServerError("");
        }
    };

    // ==========================================================
    // دالة التحقق من صحة المدخلات قبل الإرسال (validateForm)
    // ==========================================================
    const validateForm = () => {
        let tempErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
        // ترجع true إذا كانت الأخطاء فارغة (أي النموذج صالح للإرسال)
        return Object.keys(tempErrors).length === 0;
    };

    // ==========================================================
    // دالة إرسال النموذج (handleSubmit)
    // تقوم بالاتصال بالـ API للتحقق من بيانات المستخدم وحفظ الجلسة
    // ==========================================================
    const handleSubmit = async (e) => {
        e.preventDefault(); // منع الصفحة من إعادة التحميل الافتراضية

        // التحقق من صحة المدخلات في الطرف العميل أولاً
        if (!validateForm()) return;

        setIsLoading(true); // تفعيل وضع التحميل
        setServerError(""); // تصفير الأخطاء السابقة

        try {
            // استدعاء دالة الـ API وتمرير بيانات تسجيل الدخول
            const result = await loginUser(formData);

            // حفظ التوكن وبيانات المستخدم في السياق العام (AuthContext)
            // الترتيب: التوكن، ثم كائن بيانات المستخدم
            login(result.token, {
                userId: result.userId,
                name: result.name,
                email: result.email,
                role: result.role
            });

            // الانتقال إلى الصفحة الرئيسية بعد نجاح العملية
            navigate("/");

        } catch (error) {
            console.error("خطأ في تسجيل الدخول:", error);

            // قراءة رسالة الخطأ القادمة من الـ API إن وجدت، أو عرض رسالة افتراضية
            if (error.response && error.response.status === 401) {
                setServerError("البريد الإلكتروني أو كلمة المرور غير صحيحة!");
            } else {
                setServerError("حدث خطأ أثناء الاتصال بالخادم، يرجى المحاولة لاحقاً.");
            }
        } finally {
            setIsLoading(false); // إيقاف وضع التحميل
        }
    };

    return (
        // تهيئة الصفحة باتجاه من اليمين إلى اليسار (rtl) لتناسب اللغة العربية
        <div className="container mt-5" dir="rtl">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    
                    {/* بطاقة تسجيل دخول بتصميم عصري وظل خفيف */}
                    <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                        
                        {/* رأس البطاقة بخلفية ملونة جذابة */}
                        <div className="card-header bg-gradient bg-primary text-white py-4 text-center">
                            <h3 className="mb-0 fw-bold">تسجيل الدخول</h3>
                            <small className="opacity-75">مرحباً بك مجدداً في متجرنا الإلكتروني</small>
                        </div>

                        <div className="card-body p-4">
                            
                            {/* عرض أخطاء الخادم في صندوق تنبيه أحمر */}
                            {serverError && (
                                <div className="alert alert-danger text-center py-2 rounded-3 mb-4" role="alert">
                                    {serverError}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} noValidate>
                                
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
                                        {/* رسالة الخطأ عند عدم صحة الحقل */}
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
                                        {/* رسالة الخطأ عند عدم صحة الحقل */}
                                        {errors.password && (
                                            <div className="invalid-feedback text-start">{errors.password}</div>
                                        )}
                                    </div>
                                </div>

                                {/* زر إرسال النموذج */}
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-2.5 rounded-3 fw-bold bg-gradient shadow-sm d-flex align-items-center justify-content-center gap-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            <span>جاري التحميل...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaSignInAlt />
                                            <span>دخول</span>
                                        </>
                                    )}
                                </button>

                            </form>

                            {/* رابط لإنشاء حساب جديد للمستخدمين غير المسجلين */}
                            <div className="text-center mt-4">
                                <span className="text-muted">ليس لديك حساب؟ </span>
                                <Link to="/register" className="text-primary fw-bold text-decoration-none hover-underline">
                                    إنشاء حساب جديد
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Login;