using ElectronicStoreApi.Data;
using ElectronicStoreApi.Mapping;
using ElectronicStoreApi.Repositories;
using Microsoft.OpenApi.Models;
using ElectronicStoreApi.Repositories.Interfaces;
using ElectronicStoreApi.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);
// السماح لتطبيق React بالاتصال بالـ API
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy",
        policy =>
        {
            policy
            .WithOrigins(
                "http://localhost:5173"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();
        });
});

builder.Services.AddScoped<JwtService>();
builder.Services.AddScoped<PasswordHasher>();

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter());
    });
builder.Services.AddAutoMapper(
    typeof(MappingProfile));

builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"));
});

builder.Services.AddEndpointsApiExplorer();


// إضافة Swagger مع دعم JWT
builder.Services.AddSwaggerGen(options =>
{
    // تعريف نظام الحماية Bearer Token
    options.AddSecurityDefinition(
        "Bearer",   
        new OpenApiSecurityScheme
        {
            // اسم الهيدر الذي سيُرسل التوكن داخله
            Name = "Authorization",

            // نوع المصادقة
            Type = SecuritySchemeType.Http,

            // Bearer Authentication
            Scheme = "bearer",

            // نوع التوكن المعروض
            BearerFormat = "JWT",

            // مكان إرسال التوكن
            In = ParameterLocation.Header,

            // وصف يظهر داخل Swagger
            Description =
                "اكتب Bearer ثم مسافة ثم JWT Token"
        });

    // تطبيق الحماية على جميع Endpoints
    options.AddSecurityRequirement(
        new OpenApiSecurityRequirement
        {
            {
                new OpenApiSecurityScheme
                {
                    Reference =
                        new OpenApiReference
                        {
                            Type = ReferenceType.SecurityScheme,

                            Id = "Bearer"
                        }
                },

                Array.Empty<string>()
            }
        });
});


// إعداد JWT Authentication
builder.Services
.AddAuthentication(options =>
{
    // النظام الافتراضي للمصادقة
    options.DefaultAuthenticateScheme =
        JwtBearerDefaults.AuthenticationScheme;

    // النظام الافتراضي للتحدي
    options.DefaultChallengeScheme =
        JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters =
        new TokenValidationParameters
        {
            // التحقق من الـ Issuer
            ValidateIssuer = true,

            // التحقق من الـ Audience
            ValidateAudience = true,

            // التحقق من انتهاء صلاحية التوكن
            ValidateLifetime = true,

            // التحقق من مفتاح التوقيع
            ValidateIssuerSigningKey = true,

            // قيمة Issuer
            ValidIssuer =
                builder.Configuration["Jwt:Issuer"],

            // قيمة Audience
            ValidAudience =
                builder.Configuration["Jwt:Audience"],

            // مفتاح التوقيع
            IssuerSigningKey =
                new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(
                        builder.Configuration["Jwt:Key"]!)),

            // تحديد نوع Claim الخاص بالدور حتى يعمل [Authorize(Roles="Admin")] بشكل صحيح
            RoleClaimType = System.Security.Claims.ClaimTypes.Role,

            // تحديد نوع Claim الخاص بمعرف المستخدم
            NameClaimType = System.Security.Claims.ClaimTypes.NameIdentifier
        };
});

// إضافة Authorization
builder.Services.AddAuthorization();

// Category Repository
builder.Services.AddScoped<
    ICategoryRepository,
    CategoryRepository>();

// Product Repository
builder.Services.AddScoped<
    IProductRepository,
    ProductRepository>();


var app = builder.Build();
app.UseHttpsRedirection();
// تفعيل سياسة CORS
app.UseCors("ReactPolicy");
app.UseSwagger();
app.UseSwaggerUI();
app.UseStaticFiles();
app.UseAuthentication();

app.UseAuthorization();
app.MapControllers();

app.Run();