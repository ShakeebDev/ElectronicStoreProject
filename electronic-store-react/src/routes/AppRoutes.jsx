import { Routes, Route } from "react-router-dom";
// ===== المسارات المحمية =====
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
// ===== صفحات المصادقة =====
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
// ===== صفحات المنتجات =====
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/Products/ProductDetails";
// ===== الصفحة الرئيسية =====
import Home from "../pages/Home/Home";
// ===== صفحات السلة والطلبات =====
import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Orders/Checkout";
import MyOrders from "../pages/Orders/MyOrders";
import OrderDetails from "../pages/Orders/OrderDetails";
// ===== الملف الشخصي =====
import Profile from "../pages/Profile/Profile";
// ===== لوحة تحكم الإدارة وصفحاتها الفرعية =====
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminProducts from "../pages/Admin/AdminProducts";
import AdminCategories from "../pages/Admin/AdminCategories";
import AdminOrders from "../pages/Admin/AdminOrders";
import AdminUsers from "../pages/Admin/AdminUsers";

// ==========================================================
// مكون مسارات التطبيق الكامل (AppRoutes)
// يشمل جميع المسارات العامة والمحمية بحسب الدور
// ==========================================================
function AppRoutes() {
    return (
        <Routes>

            {/* ===== المسارات العامة (متاحة للجميع) ===== */}
            <Route path="/"          element={<Home />} />
            <Route path="/login"     element={<Login />} />
            <Route path="/register"  element={<Register />} />
            <Route path="/products"  element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />

            {/* ===== المسارات المحمية (تتطلب تسجيل دخول) ===== */}
            <Route path="/cart" element={
                <ProtectedRoute><Cart /></ProtectedRoute>
            } />
            <Route path="/checkout" element={
                <ProtectedRoute><Checkout /></ProtectedRoute>
            } />
            <Route path="/my-orders" element={
                <ProtectedRoute><MyOrders /></ProtectedRoute>
            } />
            <Route path="/orders/:id" element={
                <ProtectedRoute><OrderDetails /></ProtectedRoute>
            } />
            <Route path="/profile" element={
                <ProtectedRoute><Profile /></ProtectedRoute>
            } />

            {/* ===== مسارات لوحة الإدارة (للمشرفين فقط) ===== */}
            <Route path="/admin" element={
                <ProtectedRoute adminOnly={true}>
                    <AdminDashboard />
                </ProtectedRoute>
            }>
                {/* الصفحات الفرعية داخل لوحة الإدارة (تُعرض عبر <Outlet />) */}
                <Route path="products"   element={<AdminProducts />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="orders"     element={<AdminOrders />} />
                <Route path="users"      element={<AdminUsers />} />
            </Route>

        </Routes>
    );
}

export default AppRoutes;