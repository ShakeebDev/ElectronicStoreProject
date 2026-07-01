import axios from "axios";


// إنشاء نسخة Axios خاصة بالمشروع
// بدلاً من كتابة رابط API في كل ملف

const api = axios.create({

    // رابط ASP.NET Core API

    baseURL:
        "https://localhost:7162/api"

});



// =====================================
// Request Interceptor
// =====================================
// هذا الجزء يعمل قبل إرسال أي Request
//
// وظيفته:
// قراءة JWT Token من LocalStorage
// وإضافته تلقائياً داخل Header
//
// مثال:
//
// Authorization:
// Bearer eyJhbGciOi...
//

api.interceptors.request.use(

    (config)=>{


        // جلب التوكن المحفوظ

        const token =
            localStorage.getItem("token");



        // إذا كان المستخدم مسجل دخول

        if(token){


            // إرسال التوكن مع الطلب

            config.headers.Authorization =
                `Bearer ${token}`;

        }


        return config;


    },


    (error)=>{

        // في حالة حدوث خطأ قبل الإرسال

        return Promise.reject(error);

    }

);



export default api;