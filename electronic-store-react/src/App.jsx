import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import AppRoutes from "./routes/AppRoutes";
import { useLocation } from "react-router-dom";

// ==========================================================
// المكون الجذري للتطبيق (App)
// يحتوي على شريط التنقل والمحتوى والفوتر
// ملاحظة: لوحة الإدارة تخفي شريط التنقل والفوتر العامين
// ==========================================================
function App() {
    const location = useLocation();

    // نخفي الـ Navbar والـ Footer داخل لوحة الإدارة لأنها تملك تخطيطها الخاص
    const isAdminPage = location.pathname.startsWith("/admin");

    return (
        <>
            {/* شريط التنقل العام - يُخفى في لوحة الإدارة */}
            {!isAdminPage && <Navbar />}

            {/* محتوى الصفحات */}
            <AppRoutes />

            {/* الفوتر العام - يُخفى في لوحة الإدارة */}
            {!isAdminPage && <Footer />}
        </>
    );
}

export default App;