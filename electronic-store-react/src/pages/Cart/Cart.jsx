import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { updateCartItem, removeCartItem, clearCart } from "../../api/cartApi";
import { useAuth } from "../../context/AuthContext";
// أيقونات متنوعة لتجميل الواجهة
import { FaShoppingCart, FaTrashAlt, FaPlus, FaMinus, FaBoxOpen, FaCreditCard, FaArrowLeft } from "react-icons/fa";
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة سلة المشتريات (Cart Page)
// تعرض جميع المنتجات المضافة للسلة مع إمكانية التعديل والحذف والدفع
// ==========================================================
function Cart() {
    const navigate = useNavigate();

    // جلب السلة من السياق العام
    const { cart, loadCart } = useCart();

    // التحقق من حالة تسجيل الدخول
    const { isAuthenticated } = useAuth();

    // ==========================================================
    // حساب إجمالي قيمة السلة
    // ==========================================================
    const calculateTotal = () => {
        if (!cart || !cart.items) return 0;
        return cart.items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    };

    // ==========================================================
    // دالة تحديث كمية عنصر في السلة
    // ==========================================================
    const handleUpdateQuantity = async (productId, newQuantity) => {
        if (newQuantity < 1) return; // لا نسمح بكمية أقل من 1

        try {
            await updateCartItem(productId, newQuantity);
            await loadCart(); // تحديث السلة بعد التغيير
        } catch (error) {
            console.error("خطأ في تحديث الكمية:", error);
            Swal.fire({
                title: "خطأ!",
                text: "فشل تحديث الكمية، يرجى المحاولة مرة أخرى.",
                icon: "error",
                confirmButtonText: "حسناً"
            });
        }
    };

    // ==========================================================
    // دالة حذف عنصر واحد من السلة مع تأكيد المستخدم
    // ==========================================================
    const handleRemoveItem = async (productId, productName) => {
        const result = await Swal.fire({
            title: "حذف من السلة؟",
            text: `هل أنت متأكد من رغبتك في حذف "${productName}" من سلتك؟`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "نعم، احذفه",
            cancelButtonText: "إلغاء",
            customClass: {
                confirmButton: "btn btn-danger px-4 py-2 rounded-3 me-2",
                cancelButton: "btn btn-outline-secondary px-4 py-2 rounded-3 ms-2"
            },
            buttonsStyling: false
        });

        if (result.isConfirmed) {
            try {
                await removeCartItem(productId);
                await loadCart();

                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    showConfirmButton: false,
                    timer: 1500
                });
                Toast.fire({ icon: "success", title: "تم حذف المنتج من السلة" });

            } catch (error) {
                console.error("خطأ في الحذف:", error);
                Swal.fire({ title: "خطأ!", text: "فشل الحذف، يرجى المحاولة مرة أخرى.", icon: "error" });
            }
        }
    };

    // ==========================================================
    // دالة تفريغ السلة بالكامل مع تأكيد المستخدم
    // ==========================================================
    const handleClearCart = async () => {
        const result = await Swal.fire({
            title: "تفريغ السلة بالكامل؟",
            text: "سيتم حذف جميع المنتجات من سلتك، هل تريد الاستمرار؟",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "نعم، فرّغ السلة",
            cancelButtonText: "إلغاء",
            customClass: {
                confirmButton: "btn btn-danger px-4 py-2 rounded-3 me-2",
                cancelButton: "btn btn-outline-secondary px-4 py-2 rounded-3 ms-2"
            },
            buttonsStyling: false
        });

        if (result.isConfirmed) {
            try {
                await clearCart();
                await loadCart();

                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    showConfirmButton: false,
                    timer: 1500
                });
                Toast.fire({ icon: "success", title: "تم تفريغ السلة بنجاح" });

            } catch (error) {
                console.error("خطأ في تفريغ السلة:", error);
                Swal.fire({ title: "خطأ!", text: "فشل تفريغ السلة.", icon: "error" });
            }
        }
    };

    // ==========================================================
    // حالة: المستخدم غير مسجل دخول
    // ==========================================================
    if (!isAuthenticated) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "500px" }}>
                    <FaShoppingCart className="text-muted mb-4 mx-auto" style={{ fontSize: "5rem" }} />
                    <h3 className="fw-bold mb-3">سلة المشتريات</h3>
                    <p className="text-muted mb-4">يرجى تسجيل الدخول أولاً لعرض سلتك والمتابعة نحو الدفع.</p>
                    <Link to="/login" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold">
                        تسجيل الدخول
                    </Link>
                </div>
            </div>
        );
    }

    // ==========================================================
    // حالة: السلة فارغة
    // ==========================================================
    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="container mt-5 py-5 text-center" dir="rtl">
                <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: "500px" }}>
                    <FaBoxOpen className="text-muted mb-4 mx-auto" style={{ fontSize: "5rem" }} />
                    <h3 className="fw-bold mb-3">سلتك فارغة</h3>
                    <p className="text-muted mb-4">لم تقم بإضافة أي منتجات بعد. تصفح متجرنا واختر ما يعجبك!</p>
                    <Link to="/products" className="btn btn-primary bg-gradient rounded-3 px-4 py-2 fw-bold d-inline-flex align-items-center gap-2">
                        <FaArrowLeft />
                        <span>تصفح المنتجات</span>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5" dir="rtl">

            {/* رأس الصفحة */}
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                    <FaShoppingCart className="text-primary" />
                    <span>سلة مشترياتك</span>
                    <span className="badge bg-primary rounded-pill ms-2">{cart.items.length} منتج</span>
                </h2>
                {/* زر تفريغ السلة */}
                <button
                    className="btn btn-outline-danger rounded-3 d-flex align-items-center gap-2"
                    onClick={handleClearCart}
                >
                    <FaTrashAlt />
                    <span>تفريغ السلة</span>
                </button>
            </div>

            <div className="row g-4">

                {/* عمود: قائمة المنتجات */}
                <div className="col-lg-8">
                    <div className="d-flex flex-column gap-3">
                        {cart.items.map((item) => (
                            <div key={item.productId} className="card border-0 shadow-sm rounded-4 p-4">
                                <div className="row align-items-center g-3">

                                    {/* اسم المنتج وسعره */}
                                    <div className="col-md-5">
                                        <h5 className="fw-bold text-dark mb-1">{item.productName}</h5>
                                        <span className="text-primary fw-bold fs-5">
                                            {item.price.toLocaleString("ar-SA")} $
                                        </span>
                                    </div>

                                    {/* متحكم الكمية */}
                                    <div className="col-md-4">
                                        <div className="d-flex align-items-center justify-content-center gap-2">
                                            <button
                                                className="btn btn-outline-secondary btn-sm rounded-3 d-flex align-items-center"
                                                onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                <FaMinus />
                                            </button>
                                            <span className="fw-bold fs-5 px-3 bg-light rounded-3 py-1 border">
                                                {item.quantity}
                                            </span>
                                            <button
                                                className="btn btn-outline-secondary btn-sm rounded-3 d-flex align-items-center"
                                                onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                    </div>

                                    {/* إجمالي هذا العنصر وزر الحذف */}
                                    <div className="col-md-3 text-end d-flex flex-column align-items-end gap-2">
                                        <span className="fw-bold text-success fs-5">
                                            {(item.price * item.quantity).toLocaleString("ar-SA")} $
                                        </span>
                                        <button
                                            className="btn btn-sm btn-outline-danger rounded-3 d-flex align-items-center gap-1"
                                            onClick={() => handleRemoveItem(item.productId, item.productName)}
                                        >
                                            <FaTrashAlt />
                                            <span>حذف</span>
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                    {/* رابط متابعة التسوق */}
                    <div className="mt-3">
                        <Link to="/products" className="text-decoration-none text-secondary fw-semibold d-inline-flex align-items-center gap-2">
                            <FaArrowLeft />
                            <span>متابعة التسوق</span>
                        </Link>
                    </div>
                </div>

                {/* عمود: ملخص الطلب وزر الدفع */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: "100px" }}>
                        <h5 className="fw-bold border-bottom pb-3 mb-4">ملخص طلبك</h5>

                        {/* تفاصيل الأسعار */}
                        {cart.items.map((item) => (
                            <div key={item.productId} className="d-flex justify-content-between mb-2 text-muted">
                                <span className="text-truncate" style={{ maxWidth: "65%" }}>
                                    {item.productName} × {item.quantity}
                                </span>
                                <span className="fw-semibold text-dark">
                                    {(item.price * item.quantity).toLocaleString("ar-SA")} $
                                </span>
                            </div>
                        ))}

                        <hr />

                        {/* الإجمالي الكلي */}
                        <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                            <span>الإجمالي</span>
                            <span className="text-primary">{calculateTotal().toLocaleString("ar-SA")} $</span>
                        </div>

                        {/* زر الانتقال للدفع */}
                        <button
                            className="btn btn-success bg-gradient w-100 py-3 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow"
                            onClick={() => navigate("/checkout")}
                        >
                            <FaCreditCard className="fs-5" />
                            <span>المتابعة للدفع</span>
                        </button>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default Cart;