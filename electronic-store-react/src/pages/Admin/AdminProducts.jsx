import { useState, useEffect } from "react";
import { getProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import { createProduct, updateProduct, deleteProduct, uploadImage } from "../../api/adminApi";
import { FaPlus, FaEdit, FaTrashAlt, FaTimes, FaCheck, FaCloudUploadAlt } from "react-icons/fa";
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة إدارة المنتجات (Admin - Products Management)
// يتيح للمشرف: إضافة منتج جديد مع صورة حقيقية،
// تعديل المنتجات وصورها، وحذفها من المعرض.
// ==========================================================
function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================================
    // حالة نموذج الإضافة / التعديل
    // ==========================================================
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // حالة خاصة برفع الصورة
    const [isUploadingImage, setIsUploadingImage] = useState(false);

    // بيانات النموذج
    const [formData, setFormData] = useState({
        name: "", 
        description: "", 
        price: "", 
        stockQuantity: "", 
        categoryId: "",
        imageUrl: "" // حقل رابط الصورة
    });
    const [formErrors, setFormErrors] = useState({});

    // ==========================================================
    // تحميل المنتجات والتصنيفات
    // ==========================================================
    const loadData = async () => {
        setIsLoading(true);
        setError("");
        try {
            const [productsData, categoriesData] = await Promise.all([
                getProducts(),
                getCategories()
            ]);
            setProducts(productsData);
            setCategories(categoriesData);
        } catch (err) {
            console.error("خطأ في التحميل:", err);
            setError("فشل تحميل البيانات.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => { loadData(); }, []);

    // ==========================================================
    // معالج رفع الصورة
    // ==========================================================
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // التحقق من الحجم قبل الإرسال (أقصى حجم 5 ميجابايت)
        if (file.size > 5 * 1024 * 1024) {
            Swal.fire({
                title: "تنبيه!",
                text: "حجم الصورة كبير جداً، الحد الأقصى هو 5 ميجابايت.",
                icon: "warning",
                confirmButtonText: "حسناً"
            });
            return;
        }

        setIsUploadingImage(true);
        try {
            // استدعاء API الرفع
            const res = await uploadImage(file);
            // تحديث حقل الصورة في النموذج بالرابط الفعلي القادم من السيرفر
            setFormData(prev => ({
                ...prev,
                imageUrl: res.url
            }));

            const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 1500 });
            Toast.fire({ icon: "success", title: "تم رفع الصورة بنجاح" });
        } catch (err) {
            console.error("خطأ في رفع الملف:", err);
            Swal.fire({
                title: "خطأ!",
                text: err.response?.data || "فشل رفع الصورة، يرجى التأكد من الامتداد وحجم الملف.",
                icon: "error",
                confirmButtonText: "حسناً"
            });
        } finally {
            setIsUploadingImage(false);
        }
    };

    // ==========================================================
    // فتح نموذج إضافة منتج جديد
    // ==========================================================
    const openAddForm = () => {
        setEditingProduct(null);
        setFormData({ 
            name: "", 
            description: "", 
            price: "", 
            stockQuantity: "", 
            categoryId: "",
            imageUrl: "" 
        });
        setFormErrors({});
        setShowForm(true);
    };

    // ==========================================================
    // فتح نموذج تعديل منتج موجود
    // ==========================================================
    const openEditForm = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description || "",
            price: product.price,
            stockQuantity: product.stockQuantity,
            categoryId: product.categoryId || "",
            imageUrl: product.imageUrl || ""
        });
        setFormErrors({});
        setShowForm(true);
    };

    // ==========================================================
    // إغلاق النموذج
    // ==========================================================
    const closeForm = () => {
        setShowForm(false);
        setEditingProduct(null);
        setFormErrors({});
    };

    // ==========================================================
    // التحقق من صحة بيانات النموذج
    // ==========================================================
    const validateForm = () => {
        const errors = {};
        if (!formData.name.trim()) errors.name = "اسم المنتج مطلوب";
        if (!formData.price || isNaN(formData.price) || Number(formData.price) < 0)
            errors.price = "السعر يجب أن يكون رقماً موجباً";
        if (!formData.stockQuantity || isNaN(formData.stockQuantity) || Number(formData.stockQuantity) < 0)
            errors.stockQuantity = "الكمية يجب أن تكون رقماً موجباً";
        if (!formData.categoryId) errors.categoryId = "التصنيف مطلوب";
        
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    // ==========================================================
    // إرسال النموذج (إضافة أو تعديل)
    // ==========================================================
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            const payload = {
                name: formData.name.trim(),
                description: formData.description.trim(),
                price: Number(formData.price),
                stockQuantity: Number(formData.stockQuantity),
                categoryId: Number(formData.categoryId),
                imageUrl: formData.imageUrl // إرسال رابط الصورة الفعلي
            };

            if (editingProduct) {
                await updateProduct(editingProduct.id, payload);
            } else {
                await createProduct(payload);
            }

            closeForm();
            await loadData();

            const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 2000 });
            Toast.fire({ icon: "success", title: editingProduct ? "تم تعديل المنتج بنجاح" : "تم إضافة المنتج بنجاح" });

        } catch (err) {
            console.error("خطأ في حفظ المنتج:", err);
            Swal.fire({ title: "خطأ!", text: "فشل حفظ المنتج، يرجى المحاولة مرة أخرى.", icon: "error" });
        } finally {
            setIsSubmitting(false);
        }
    };

    // ==========================================================
    // حذف منتج مع تأكيد SweetAlert2
    // ==========================================================
    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: `حذف "${name}"؟`,
            text: "لن تتمكن من استرداد هذا المنتج بعد حذفه!",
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
                await deleteProduct(id);
                await loadData();
                const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 2000 });
                Toast.fire({ icon: "success", title: "تم حذف المنتج بنجاح" });
            } catch (err) {
                console.error("خطأ في الحذف:", err);
                Swal.fire({ title: "خطأ!", text: "فشل حذف المنتج.", icon: "error" });
            }
        }
    };

    return (
        <div>
            {/* رأس الصفحة */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h4 className="fw-bold text-dark mb-0">إدارة المنتجات</h4>
                    <small className="text-muted">{products.length} منتج في المتجر</small>
                </div>
                <button className="btn btn-primary rounded-3 d-flex align-items-center gap-2 shadow" onClick={openAddForm}>
                    <FaPlus />
                    <span>إضافة منتج</span>
                </button>
            </div>

            {/* ===== نموذج الإضافة / التعديل ===== */}
            {showForm && (
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="fw-bold mb-0">{editingProduct ? "تعديل منتج" : "إضافة منتج جديد"}</h5>
                        <button className="btn btn-sm btn-outline-secondary rounded-3" onClick={closeForm}><FaTimes /></button>
                    </div>
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">اسم المنتج</label>
                                <input
                                    type="text"
                                    className={`form-control rounded-3 ${formErrors.name ? "is-invalid" : ""}`}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="اكتب اسم المنتج"
                                />
                                {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">التصنيف</label>
                                <select
                                    className={`form-select rounded-3 ${formErrors.categoryId ? "is-invalid" : ""}`}
                                    value={formData.categoryId}
                                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                                >
                                    <option value="">اختر التصنيف</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                                {formErrors.categoryId && <div className="invalid-feedback">{formErrors.categoryId}</div>}
                            </div>
                            <div className="col-md-4">
                                <label className="form-label fw-semibold">السعر ($)</label>
                                <input
                                    type="number"
                                    min="0"
                                    className={`form-control rounded-3 ${formErrors.price ? "is-invalid" : ""}`}
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    placeholder="0.00"
                                />
                                {formErrors.price && <div className="invalid-feedback">{formErrors.price}</div>}
                            </div>
                            <div className="col-md-4">
                                <label className="form-label fw-semibold">الكمية المتاحة</label>
                                <input
                                    type="number"
                                    min="0"
                                    className={`form-control rounded-3 ${formErrors.stockQuantity ? "is-invalid" : ""}`}
                                    value={formData.stockQuantity}
                                    onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                                    placeholder="0"
                                />
                                {formErrors.stockQuantity && <div className="invalid-feedback">{formErrors.stockQuantity}</div>}
                            </div>

                            {/* حقل رفع الصورة الفعلي للمشرف */}
                            <div className="col-md-4">
                                <label className="form-label fw-semibold">صورة المنتج</label>
                                <div className="input-group">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="form-control rounded-3"
                                        onChange={handleFileChange}
                                        disabled={isUploadingImage}
                                    />
                                </div>
                                {isUploadingImage && (
                                    <div className="text-primary mt-1 small">
                                        <span className="spinner-border spinner-border-sm me-1" role="status" />
                                        جاري رفع الصورة...
                                    </div>
                                )}
                            </div>

                            {/* معاينة الصورة المرفوعة */}
                            {formData.imageUrl && (
                                <div className="col-12">
                                    <label className="form-label fw-semibold d-block">معاينة الصورة</label>
                                    <div className="position-relative d-inline-block rounded-3 overflow-hidden shadow-sm" style={{ border: "1px solid #ddd" }}>
                                        <img
                                            src={formData.imageUrl}
                                            alt="معاينة المنتج"
                                            style={{ maxHeight: "120px", objectFit: "cover" }}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-danger position-absolute top-0 start-0 m-1 rounded-circle"
                                            onClick={() => setFormData(prev => ({ ...prev, imageUrl: "" }))}
                                            title="إزالة الصورة"
                                        >
                                            <FaTimes size={10} />
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="col-md-12">
                                <label className="form-label fw-semibold">الوصف (اختياري)</label>
                                <textarea
                                    className="form-control rounded-3"
                                    rows="3"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="وصف تفصيلي للمنتج..."
                                />
                            </div>
                        </div>
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-success rounded-3 px-4 d-flex align-items-center gap-2" disabled={isSubmitting || isUploadingImage}>
                                {isSubmitting ? <span className="spinner-border spinner-border-sm" /> : <FaCheck />}
                                <span>{editingProduct ? "حفظ التعديلات" : "إضافة المنتج"}</span>
                            </button>
                            <button type="button" className="btn btn-outline-secondary rounded-3 px-4" onClick={closeForm}>إلغاء</button>
                        </div>
                    </form>
                </div>
            )}

            {/* ===== جدول المنتجات ===== */}
            {isLoading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="text-muted mt-2">جاري تحميل المنتجات...</p>
                </div>
            ) : error ? (
                <div className="alert alert-danger rounded-4">{error}</div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-dark text-white">
                                <tr>
                                    <th className="py-3 px-4">الصورة</th>
                                    <th className="py-3 px-4">اسم المنتج</th>
                                    <th className="py-3 px-4">التصنيف</th>
                                    <th className="py-3 px-4">السعر</th>
                                    <th className="py-3 px-4">المخزون</th>
                                    <th className="py-3 px-4 text-center">الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        {/* عرض الصورة الفعلية للمنتج بالجدول */}
                                        <td className="px-4">
                                            {product.imageUrl ? (
                                                <img
                                                    src={product.imageUrl}
                                                    alt={product.name}
                                                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                                    className="rounded shadow-sm"
                                                />
                                            ) : (
                                                <div className="d-flex align-items-center justify-content-center bg-light text-muted rounded shadow-sm" style={{ width: "50px", height: "50px", fontSize: "10px" }}>
                                                    بلا صورة
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 fw-semibold">{product.name}</td>
                                        <td className="px-4">
                                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2">
                                                {product.categoryName || "—"}
                                            </span>
                                        </td>
                                        <td className="px-4 fw-bold text-success">{product.price?.toLocaleString("ar-SA")} $</td>
                                        <td className="px-4">
                                            <span className={`badge rounded-pill px-3 py-2 ${product.stockQuantity > 0 ? "bg-success" : "bg-danger"}`}>
                                                {product.stockQuantity > 0 ? `${product.stockQuantity} وحدة` : "نفذ المخزون"}
                                            </span>
                                        </td>
                                        <td className="px-4 text-center">
                                            <div className="d-flex justify-content-center gap-2">
                                                <button
                                                    className="btn btn-sm btn-outline-primary rounded-3 d-flex align-items-center gap-1"
                                                    onClick={() => openEditForm(product)}
                                                >
                                                    <FaEdit /> تعديل
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-outline-danger rounded-3 d-flex align-items-center gap-1"
                                                    onClick={() => handleDelete(product.id, product.name)}
                                                >
                                                    <FaTrashAlt /> حذف
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminProducts;
