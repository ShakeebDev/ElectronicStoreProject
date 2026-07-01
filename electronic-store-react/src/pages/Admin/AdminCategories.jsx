import { useState, useEffect } from "react";
import { getCategories } from "../../api/categoryApi";
import { createCategory, deleteCategory } from "../../api/adminApi";
import { FaPlus, FaTrashAlt, FaTags } from "react-icons/fa";
import Swal from "sweetalert2";

// ==========================================================
// مكون صفحة إدارة التصنيفات (Admin - Categories Management)
// يتيح للمشرف: عرض كل التصنيفات، إضافة تصنيف جديد، وحذف تصنيف.
// ==========================================================
function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [inputError, setInputError] = useState("");

    // ==========================================================
    // تحميل التصنيفات
    // ==========================================================
    const loadCategories = async () => {
        setIsLoading(true);
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (err) {
            console.error("خطأ في التحميل:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => { loadCategories(); }, []);

    // ==========================================================
    // إضافة تصنيف جديد
    // ==========================================================
    const handleAdd = async (e) => {
        e.preventDefault();

        if (!newCategoryName.trim()) {
            setInputError("اسم التصنيف مطلوب");
            return;
        }

        setIsAdding(true);
        setInputError("");
        try {
            await createCategory({ name: newCategoryName.trim() });
            setNewCategoryName("");
            await loadCategories();

            const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 2000 });
            Toast.fire({ icon: "success", title: "تم إضافة التصنيف بنجاح" });
        } catch (err) {
            console.error("خطأ في الإضافة:", err);
            Swal.fire({ title: "خطأ!", text: "فشل إضافة التصنيف.", icon: "error" });
        } finally {
            setIsAdding(false);
        }
    };

    // ==========================================================
    // حذف تصنيف مع تأكيد SweetAlert2
    // ==========================================================
    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: `حذف تصنيف "${name}"؟`,
            text: "سيؤثر هذا على المنتجات المرتبطة بهذا التصنيف!",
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
                await deleteCategory(id);
                await loadCategories();
                const Toast = Swal.mixin({ toast: true, position: "top-end", showConfirmButton: false, timer: 2000 });
                Toast.fire({ icon: "success", title: "تم حذف التصنيف بنجاح" });
            } catch (err) {
                console.error("خطأ في الحذف:", err);
                Swal.fire({ title: "خطأ!", text: "فشل حذف التصنيف.", icon: "error" });
            }
        }
    };

    return (
        <div>
            {/* رأس الصفحة */}
            <div className="mb-4">
                <h4 className="fw-bold text-dark mb-0">إدارة التصنيفات</h4>
                <small className="text-muted">{categories.length} تصنيف في المتجر</small>
            </div>

            <div className="row g-4">
                {/* نموذج إضافة تصنيف جديد */}
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                            <FaPlus className="text-primary" />
                            <span>إضافة تصنيف جديد</span>
                        </h5>
                        <form onSubmit={handleAdd} noValidate>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">اسم التصنيف</label>
                                <input
                                    type="text"
                                    className={`form-control rounded-3 ${inputError ? "is-invalid" : ""}`}
                                    placeholder="مثال: الهواتف الذكية"
                                    value={newCategoryName}
                                    onChange={(e) => { setNewCategoryName(e.target.value); setInputError(""); }}
                                    disabled={isAdding}
                                />
                                {inputError && <div className="invalid-feedback">{inputError}</div>}
                            </div>
                            <button type="submit" className="btn btn-primary w-100 rounded-3 py-2 d-flex align-items-center justify-content-center gap-2" disabled={isAdding}>
                                {isAdding ? <span className="spinner-border spinner-border-sm" /> : <FaPlus />}
                                <span>إضافة</span>
                            </button>
                        </form>
                    </div>
                </div>

                {/* جدول التصنيفات */}
                <div className="col-md-8">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                        {isLoading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status" />
                            </div>
                        ) : categories.length === 0 ? (
                            <div className="text-center py-5 text-muted">
                                <FaTags className="mb-3" style={{ fontSize: "3rem" }} />
                                <p className="fw-semibold">لا توجد تصنيفات بعد</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-dark text-white">
                                        <tr>
                                            <th className="py-3 px-4">#</th>
                                            <th className="py-3 px-4">اسم التصنيف</th>
                                            <th className="py-3 px-4 text-center">حذف</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categories.map((cat) => (
                                            <tr key={cat.id}>
                                                <td className="px-4 text-muted">{cat.id}</td>
                                                <td className="px-4 fw-semibold">
                                                    <FaTags className="text-primary me-2" />
                                                    {cat.name}
                                                </td>
                                                <td className="px-4 text-center">
                                                    <button
                                                        className="btn btn-sm btn-outline-danger rounded-3 d-flex align-items-center gap-1 mx-auto"
                                                        onClick={() => handleDelete(cat.id, cat.name)}
                                                    >
                                                        <FaTrashAlt /> حذف
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminCategories;
