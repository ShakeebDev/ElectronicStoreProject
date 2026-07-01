import React from "react";

import ReactDOM
from "react-dom/client";


import App
from "./App.jsx";


import {
    BrowserRouter
}
from "react-router-dom";

import {

    CartProvider

} from "./context/CartContext";

import {
    AuthProvider
}
from "./context/AuthContext.jsx";

// استيراد ملف Bootstrap CSS
// حتى تعمل جميع كلاسات التصميم

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
ReactDOM.createRoot(
    document.getElementById("root")
)

.render(


    <React.StrictMode>


        <BrowserRouter>


            {/*

            AuthProvider
            يجعل بيانات تسجيل الدخول
            متاحة لكل التطبيق

            */}


            <AuthProvider>


                <CartProvider>

        <App />

    </CartProvider>


            </AuthProvider>


        </BrowserRouter>


    </React.StrictMode>

);