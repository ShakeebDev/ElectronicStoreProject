<div align="center">

# 🛒 ElectronicStore | المتجر الإلكتروني

**A full-stack e-commerce web application for electronics**  
**تطبيق ويب متكامل للتجارة الإلكترونية في مجال الإلكترونيات**

![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-8.0-512BD4?style=for-the-badge&logo=dotnet)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![SQL Server](https://img.shields.io/badge/SQL_Server-2022-CC2927?style=for-the-badge&logo=microsoftsqlserver)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens)

</div>

---

## 🇬🇧 English

### 📌 About
ElectronicStore is a modern full-stack e-commerce platform built with **ASP.NET Core 8** as the backend API and **React 19 + Vite** as the frontend. It supports customer shopping, cart management, order tracking, and a full admin dashboard.

### ✨ Features
- 🔐 **JWT Authentication** with role-based access (Admin / Customer)
- 🔒 **Secure Password Hashing** using PBKDF2-SHA256
- 🛍️ **Product browsing** with category filtering and search
- 🛒 **Shopping cart** with real-time quantity management
- 📦 **Order management** — place, track, and review orders
- 🖼️ **Product image upload** with file type & size validation
- 📊 **Admin Dashboard** — real-time stats (users, products, orders, revenue)
- 👥 **User management** for admins
- 📱 **Responsive design** with Bootstrap 5

### 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Bootstrap 5, React Router v6 |
| Backend | ASP.NET Core 8, Entity Framework Core |
| Database | SQL Server |
| Auth | JWT Bearer Tokens, PBKDF2 Password Hashing |
| API Docs | Swagger / OpenAPI |
| Architecture | Repository Pattern, AutoMapper, DTO Pattern |

### 🚀 Getting Started

#### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)
- SQL Server (local or remote)

#### Backend Setup
```bash
cd ElectronicStoreApi

# Update appsettings.json with your connection string & JWT key
# then apply migrations
dotnet ef database update

# Run the API
dotnet run
# API will be available at https://localhost:7162
# Swagger UI at https://localhost:7162/swagger
```

#### Frontend Setup
```bash
cd electronic-store-react
npm install
npm run dev
# App will be available at http://localhost:5173
```

### 📁 Project Structure
```
ElectronicStore/
├── ElectronicStoreApi/          # ASP.NET Core 8 Backend
│   ├── Controller/              # API Controllers
│   ├── Models/                  # Entity Models
│   ├── DTOs/                    # Data Transfer Objects
│   ├── Repositories/            # Repository Pattern
│   ├── Services/                # JWT & Password services
│   ├── Migrations/              # EF Core Migrations
│   └── Program.cs               # App configuration
│
└── electronic-store-react/      # React 19 Frontend
    └── src/
        ├── api/                 # Axios API calls
        ├── components/          # Reusable components
        ├── context/             # Auth & Cart context
        ├── pages/               # Page components
        └── routes/              # App routing
```

### 🔑 Default Admin Account
> Set up the first admin user directly in the database by changing the `Role` field to `"Admin"`.

### 📸 Screenshots
> Coming soon...

---

## 🇸🇦 العربية

### 📌 نبذة عن المشروع
**المتجر الإلكتروني** هو تطبيق تجارة إلكترونية متكامل مبني بتقنية **ASP.NET Core 8** كـ Backend API وـ **React 19 + Vite** كـ Frontend. يدعم تسوق العملاء، إدارة السلة، تتبع الطلبات، ولوحة تحكم المشرف.

### ✨ المميزات
- 🔐 **مصادقة JWT** مع صلاحيات حسب الدور (مشرف / عميل)
- 🔒 **تشفير كلمات المرور** بخوارزمية PBKDF2-SHA256
- 🛍️ **تصفح المنتجات** مع فلترة بالتصنيف والبحث
- 🛒 **سلة المشتريات** مع إدارة الكميات
- 📦 **إدارة الطلبات** — الإنشاء والتتبع والمراجعة
- 🖼️ **رفع صور المنتجات** مع التحقق من النوع والحجم
- 📊 **لوحة تحكم المشرف** — إحصائيات حية (مستخدمون، منتجات، طلبات، إيرادات)
- 👥 **إدارة المستخدمين** للمشرفين
- 📱 **تصميم متجاوب** مع Bootstrap 5

### 🛠️ التقنيات المستخدمة

| الطبقة | التقنية |
|--------|---------|
| الواجهة الأمامية | React 19، Vite، Bootstrap 5، React Router v6 |
| الواجهة الخلفية | ASP.NET Core 8، Entity Framework Core |
| قاعدة البيانات | SQL Server |
| المصادقة | JWT Bearer Tokens، تشفير PBKDF2 |
| توثيق الـ API | Swagger / OpenAPI |
| المعمارية | Repository Pattern، AutoMapper، DTO Pattern |

### 🚀 تشغيل المشروع

#### المتطلبات
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)
- SQL Server (محلي أو عن بُعد)

#### تشغيل الباك إند
```bash
cd ElectronicStoreApi

# عدّل appsettings.json بمعلومات قاعدة البيانات ومفتاح JWT
# ثم طبّق الـ migrations
dotnet ef database update

# شغّل الـ API
dotnet run
# الـ API على: https://localhost:7162
# Swagger على: https://localhost:7162/swagger
```

#### تشغيل الفرونت إند
```bash
cd electronic-store-react
npm install
npm run dev
# التطبيق على: http://localhost:5173
```

### 📁 هيكل المشروع
```
ElectronicStore/
├── ElectronicStoreApi/          # الباك إند - ASP.NET Core 8
│   ├── Controller/              # متحكمات الـ API
│   ├── Models/                  # نماذج قاعدة البيانات
│   ├── DTOs/                    # كائنات نقل البيانات
│   ├── Repositories/            # نمط المستودع
│   ├── Services/                # خدمات JWT وتشفير كلمات المرور
│   ├── Migrations/              # ملفات ترحيل قاعدة البيانات
│   └── Program.cs               # إعدادات التطبيق
│
└── electronic-store-react/      # الفرونت إند - React 19
    └── src/
        ├── api/                 # طلبات Axios
        ├── components/          # مكونات قابلة لإعادة الاستخدام
        ├── context/             # سياق المصادقة والسلة
        ├── pages/               # صفحات التطبيق
        └── routes/              # توجيه التطبيق
```

### 🔑 حساب المشرف
> أنشئ أول مشرف عبر تغيير حقل `Role` إلى `"Admin"` مباشرةً في قاعدة البيانات.

### 📸 لقطات الشاشة
> ستُضاف قريباً...

---

<div align="center">

Made with ❤️ by [ShakeebDev](https://github.com/ShakeebDev)

</div>
