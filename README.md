# زیسان — ZiSun Fashion (Static Landing Page)

لندینگ‌پیج استاتیک ساخته‌شده با Next.js 15 (App Router) که به‌صورت کامل به HTML/CSS/JS
اکسپورت می‌شود و روی **GitHub Pages** با دامنه اختصاصی `zi-sun.ir` منتشر می‌شود.

---

## اجرای محلی

```bash
npm install
npm run dev      # http://localhost:3000
```

## ساخت خروجی استاتیک

```bash
npm run build
```

خروجی در پوشه `out/` ساخته می‌شود و کاملاً استاتیک است (بدون نیاز به Node یا سرور).
برای تست خروجی:

```bash
npx serve out
```

---

## انتشار روی GitHub Pages

### ۱) راه‌اندازی مخزن

```bash
git init
git add .
git commit -m "Static export for GitHub Pages"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

> نام `USERNAME/REPO` را با مخزن واقعی خود جایگزین کنید.

### ۲) فعال‌سازی GitHub Pages

در مخزن GitHub به مسیر زیر بروید:

**Settings → Pages → Build and deployment → Source = GitHub Actions**

همین. فایل `.github/workflows/deploy.yml` به‌صورت خودکار با هر `push` روی شاخه
`main` (یا `master`) سایت را build کرده و منتشر می‌کند.

### ۳) تنظیم دامنه اختصاصی

فایل `public/CNAME` از قبل با مقدار زیر ساخته شده و همراه بیلد منتشر می‌شود:

```
zi-sun.ir
```

در **Settings → Pages → Custom domain** مقدار `zi-sun.ir` را وارد و ذخیره کنید،
سپس گزینه **Enforce HTTPS** را فعال کنید.

رکوردهای DNS دامنه را در پنل ثبت دامنه به این صورت تنظیم کنید:

| Type  | Name | Value                  |
| ----- | ---- | ---------------------- |
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| CNAME | www  | USERNAME.github.io.    |

> برای IPv6 می‌توانید رکوردهای AAAA زیر را هم اضافه کنید:
> `2606:50c0:8000::153`، `2606:50c0:8001::153`،
> `2606:50c0:8002::153`، `2606:50c0:8003::153`

پس از اعمال DNS، در صفحه Pages دکمه **Check again** را بزنید و منتظر صدور
گواهی HTTPS بمانید.

---

## تنظیمات مهم بیلد

| فایل                          | کاربرد                                                                    |
| ----------------------------- | ------------------------------------------------------------------------- |
| `next.config.mjs`             | `output: 'export'`، `assetPrefix: '.'` (مسیرهای نسبی)، `images.unoptimized` |
| `scripts/fix-export.mjs`      | اصلاح مسیر فونت‌های CSS و ساخت `.nojekyll` بعد از بیلد (`postbuild`)         |
| `.github/workflows/deploy.yml`| بیلد و انتشار خودکار روی GitHub Pages                                      |
| `public/CNAME`                | دامنه اختصاصی `zi-sun.ir`                                                  |
| `app/layout.tsx`              | متادیتا/OG با آدرس `https://zi-sun.ir` و آیکون نسبی                        |

> **نکته مهم:** خروجی بیلد از **مسیرهای نسبی** استفاده می‌کند (`./_next/...`،
> `images/...`، `../media/...` برای فونت‌ها). به همین دلیل **همان بیلد** هم روی
> `https://USERNAME.github.io/REPO/` و هم روی دامنه اختصاصی `zi-sun.ir` بدون
> `basePath` درست کار می‌کند. اگر قبلاً عکس‌ها/فونت‌ها لود نمی‌شدند، دلیلش
> مسیرهای مطلق `/images` و `/fonts` بود که در مسیر `github.io/REPO/` به ۴۰۴
> می‌خوردند؛ الان اصلاح شده است.

---

## ساختار پروژه

```
app/            صفحات، استایل سراسری و فونت‌ها (App Router)
components/     کامپوننت‌های رابط کاربری
lib/            داده‌ها و state
scripts/        اسکریپت‌های postbuild
public/         تصاویر، آیکون و CNAME
out/            خروجی بیلد استاتیک (خودکار ساخته می‌شود — commit نشود)
```
