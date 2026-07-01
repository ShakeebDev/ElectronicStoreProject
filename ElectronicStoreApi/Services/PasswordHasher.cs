using System;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Cryptography.KeyDerivation;

namespace ElectronicStoreApi.Services
{
    // ==========================================================
    // خدمة تشفير ومطابقة كلمات المرور (Password Hasher Service)
    // خوارزمية PBKDF2 مع SHA256 وملح عشوائي (Salt) لتأمين البيانات
    // ==========================================================
    public class PasswordHasher
    {
        // 1. توليد هاش آمن لكلمة مرور جديدة
        public string HashPassword(string password)
        {
            if (string.IsNullOrEmpty(password))
                throw new ArgumentNullException(nameof(password));

            // توليد ملح عشوائي بطول 128 بت (16 بايت)
            byte[] salt = new byte[128 / 8];
            using (var rng = RandomNumberGenerator.Create())
            {
                rng.GetBytes(salt);
            }

            // تشفير الكلمة باستخدام 10,000 تكرار
            byte[] hashed = KeyDerivation.Pbkdf2(
                password: password,
                salt: salt,
                prf: KeyDerivationPrf.HMACSHA256,
                iterationCount: 10000,
                numBytesRequested: 256 / 8);

            // دمج الملح والهاش معاً وتحويلهما لنص Base64
            string saltString = Convert.ToBase64String(salt);
            string hashedString = Convert.ToBase64String(hashed);

            return $"{saltString}:{hashedString}";
        }

        // 2. التحقق من تطابق كلمة المرور المدخلة مع الهاش المحفوظ
        public bool VerifyPassword(string hashedPassword, string providedPassword)
        {
            if (string.IsNullOrEmpty(hashedPassword) || string.IsNullOrEmpty(providedPassword))
                return false;

            // للتوافق مع كلمات المرور القديمة غير المشفرة (Plaintext)
            if (!hashedPassword.Contains(":"))
            {
                return hashedPassword == providedPassword;
            }

            try
            {
                // فصل الملح عن الهاش
                var parts = hashedPassword.Split(':');
                if (parts.Length != 2)
                    return false;

                byte[] salt = Convert.FromBase64String(parts[0]);
                byte[] expectedHash = Convert.FromBase64String(parts[1]);

                // إعادة حساب الهاش للكلمة المدخلة باستخدام نفس الملح
                byte[] actualHash = KeyDerivation.Pbkdf2(
                    password: providedPassword,
                    salt: salt,
                    prf: KeyDerivationPrf.HMACSHA256,
                    iterationCount: 10000,
                    numBytesRequested: 256 / 8);

                // مقارنة النتيجتين
                return CryptographicOperations.FixedTimeEquals(expectedHash, actualHash);
            }
            catch
            {
                return false;
            }
        }
    }
}
