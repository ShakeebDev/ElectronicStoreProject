import { Link } from "react-router-dom";
import { FaShoppingCart, FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

// ==========================================================
// مكون الفوتر الاحترافي (Footer)
// يعرض معلومات المتجر وروابط التنقل وبيانات التواصل
// ==========================================================
function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer-main text-white mt-5 py-5" dir="rtl">
            <div className="container">
                <div className="row g-4">

                    {/* عمود: معلومات المتجر */}
                    <div className="col-lg-4 col-md-6">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <FaShoppingCart className="text-primary fs-3" />
                            <h5 className="fw-bold mb-0 text-white">المتجر الإلكتروني</h5>
                        </div>
                        <p className="text-secondary lh-lg">
                            متجرك الموثوق لأفضل الأجهزة الإلكترونية والتقنية الحديثة. نقدم منتجات عالية الجودة بأسعار تنافسية مع توصيل مجاني لجميع المناطق.
                        </p>
                        {/* أيقونات التواصل الاجتماعي */}
                        <div className="d-flex gap-3 mt-3">
                            <a href="#" className="text-secondary fs-5 hover-text-white text-decoration-none"><FaFacebook /></a>
                            <a href="#" className="text-secondary fs-5 hover-text-white text-decoration-none"><FaTwitter /></a>
                            <a href="#" className="text-secondary fs-5 hover-text-white text-decoration-none"><FaInstagram /></a>
                        </div>
                    </div>

                    {/* عمود: روابط سريعة */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="fw-bold text-white mb-3 border-bottom border-secondary pb-2">روابط سريعة</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none hover-text-white">الرئيسية</Link></li>
                            <li className="mb-2"><Link to="/products" className="text-secondary text-decoration-none hover-text-white">المنتجات</Link></li>
                            <li className="mb-2"><Link to="/cart" className="text-secondary text-decoration-none hover-text-white">السلة</Link></li>
                            <li className="mb-2"><Link to="/my-orders" className="text-secondary text-decoration-none hover-text-white">طلباتي</Link></li>
                        </ul>
                    </div>

                    {/* عمود: الدعم */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="fw-bold text-white mb-3 border-bottom border-secondary pb-2">الدعم</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/login" className="text-secondary text-decoration-none hover-text-white">تسجيل الدخول</Link></li>
                            <li className="mb-2"><Link to="/register" className="text-secondary text-decoration-none hover-text-white">إنشاء حساب</Link></li>
                            <li className="mb-2"><a href="#" className="text-secondary text-decoration-none hover-text-white">سياسة الإرجاع</a></li>
                            <li className="mb-2"><a href="#" className="text-secondary text-decoration-none hover-text-white">الأسئلة الشائعة</a></li>
                        </ul>
                    </div>

                    {/* عمود: تواصل معنا */}
                    <div className="col-lg-4 col-md-6">
                        <h6 className="fw-bold text-white mb-3 border-bottom border-secondary pb-2">تواصل معنا</h6>
                        <ul className="list-unstyled">
                            <li className="mb-3 d-flex align-items-center gap-2 text-secondary">
                                <FaMapMarkerAlt className="text-primary flex-shrink-0" />
                                <span>الرياض، المملكة العربية السعودية</span>
                            </li>
                            <li className="mb-3 d-flex align-items-center gap-2 text-secondary">
                                <FaPhone className="text-primary flex-shrink-0" />
                                <span>920 000 000+</span>
                            </li>
                            <li className="mb-3 d-flex align-items-center gap-2 text-secondary">
                                <FaEnvelope className="text-primary flex-shrink-0" />
                                <span>info@electronicstore.sa</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* شريط الحقوق السفلي */}
                <hr className="border-secondary mt-4" />
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <p className="text-secondary mb-0 small">
                        © {currentYear} المتجر الإلكتروني. جميع الحقوق محفوظة.
                    </p>
                    <p className="text-secondary mb-0 small">
                        صُنع بـ ❤️ باستخدام React & ASP.NET Core
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
