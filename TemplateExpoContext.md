## نظرة عامة موجزة
تمبليت سقالة جاهز لتطبيقات React Native + Expo مصمم لتقليل زمن التطوير مع قابلية توسع وصيانة عالية، يتضمن وحدات أساسية قابلة لإعادة الاستخدام ومهيكلة وفق أفضل الممارسات الحديثة (TailwindCSS v4، Drizzle ORM، Zod، Zustand، Supabase) مع دعم تعدد المظاهر واللغات ونظام مصادقة وصلاحيات متكامل ولوحات تحكم وإشعارات داخلية وخارجية.

## أهداف التصميم الأساسية
- قابلية إعادة الاستخدام والتوسعة: مكونات وواجهات قابلة للتركيب (composable).
- الفصل المنطقي: طبقات واضحة (UI, state, domain, data).
- أمن وقابلية الصيانة: تحقق إدخالات Zod، إدارة صلاحيات مركزيّة، وسياسات حماية مفاتيح.
- DX عالي: سكريبتات جاهزة، قوالب صفحات، وثائق مدمجة، Hot reload عبر Expo.
- اعتماد أحدث إصدارات التبعيات المتوافقة (استخدم دائمًا الإصدارات المستقرة الأحدث).

## بنية المشروع (مقترح مجلدات)
- app/
  - src/
    - assets/
    - components/          # UI عامة (Button, Input, Modal...)
    - screens/             # صفحات التطبيق
    - navigation/          # React Navigation (stacks, tabs)
    - hooks/               # custom hooks
    - store/               # Zustand stores
    - services/            # تكامل مع Supabase, FCM, API clients
    - db/                  # إعدادات Drizzle ORM + migrations
    - models/              # واجهات TypeScript / Zod schemas
    - i18n/                # ملفات الترجمة
    - theme/               # Tailwind config, متغيرات الثيم
    - utils/               # أدوات مساعدة (date, formatters)
    - config/              # إعدادات بيئية ومفاتيح (env.example)
    - admin/               # لوحات إدارة (إذا داخل نفس التطبيق)
    - tests/               # اختبارات وحدات/تكامل
- scripts/                 # build, lint, migrate, seed
- .github/workflows/       # CI/CD

## معمارية الطبقات (مبسطة)
- Presentation (screens, components, theme, i18n)
- State (Zustand: stores لكل نطاق مثل auth, ui, notifications)
- Domain (التحقق بالـ Zod، قواعد الصلاحيات)
- Data (services: Supabase client, Drizzle ORM، API adapters)
- Infra (FCM/Push, Storage، Logging، CI/CD)

## الوحدات الأساسية وتفاصيل التنفيذ
1. نظام المصادقة والصلاحيات
   - مصادقة عبر Supabase Auth (email, magic link، OAuth).
   - هيكل Roles & Permissions في DB (roles, permissions, role_assignments).
   - Middleware تحقق صلاحيات على routes وواجهات (hooks useAuth, can(permission)).
   - تخزين جلسة مؤقتة وآمنة مع تجديد التوكن.

2. تعدد المظاهر (Themes)
   - TailwindCSS v4 مع config يدعم dark/light وcustom themes.
   - theme provider يقرأ الإعدادات من Zustand ويدعم تبديل لحظي + persist.
   - متغيرات ألوان، خطوط، مكونات مشتركة متوافقة مع accessibility (contrast).

3. تعدد اللغات (i18n)
   - بنية ملفات JSON لكل لغة داخل src/i18n.
   - استخدام مكتبة i18n أشهر (مثلاً react-i18next) مع lazy loading للترجمات.
   - hooks للترجمة useT وملف دعم RTL عند اللغات المناسبة.
   - آلية إدارة ترجمات في لوحة الإدارة (CSV/JSON import-export).

4. بروفايل المستخدم وإعدادات التطبيق
   - شاشة بروفايل مع نموذج تعديل البيانات، رفع صورة (Supabase Storage).
   - Settings عامة: خصوصية، إشعارات، مظهر، اللغة — محفوظة في DB وZustand.
   - إعدادات خاصة بالمستخدم وإعدادات تطبيقية (feature flags).

5. لوحات المعلومات
   - لوحة إدارة التطبيق (Admin Dashboard): إدارة المستخدمين، مراقبة السجلات، إدارة الصلاحيات ومحتوى التطبيق.
   - لوحة المستخدم: نشاط المستخدم، إعدادات الحساب، إشعارات.
   - المكونات: جداول قابلة للترتيب/فلترة، CSV export، role-based access.

6. نظام الإشعارات (داخلي وخارجي)
   - داخلي: Notification store (Zustand) + UI مركز للإشعارات (in-app toast/center).
   - خارجي: تكامل مع FCM عبر Supabase أو خدمة وسيطة؛ واجهة خدمة notifications.service.send({type, payload, targets}).
   - نماذج DB للإشعارات: notifications, notification_preferences, device_tokens.
   - آلية retry, batching, وwebhook للتقارير.

7. الهيدر، الفوتر، المينيو، صفحة About، Help
   - مكونات قابلة لإعادة الاستخدام ومتوافقة مع Navigation.
   - محتوى About وHelp قابل للتحرير من Admin (CMS بسيط داخل لوحة الإدارة).

## قواعد البيانات والنمذجة (باختصار)
- استخدم Drizzle ORM مع migrations وTypeScript types.
- نماذج أساسية: users, profiles, roles, permissions, sessions, notifications, device_tokens, settings, translations.
- تحقق المدخلات عبر Zod قبل الإرسال إلى DB.

## إدارة الحالة
- Zustand مع تقسيم الستور (authStore, uiStore, notifStore, settingsStore).
- Persist محدد (localStorage / SecureStore) لبيانات الجلسة والإعدادات فقط.
- استخدم middleware لللاستماع لتغيّرات auth لتحديث subscriptions/streams.

## التحقق من الصحة والتصحيح
- Zod schemas لكل نموذج/نقطة نهاية + auto-generated form validations.
- استخدام form library متوافقة (react-hook-form) مترابطة مع Zod.
- Logging مركزي (Sentry أو بديل) مع فصل بيئات dev/staging/prod.

## عمليات التطوير والـ CI/CD
- Scripts: lint, format, typecheck, test, build, expo publish.
- GitHub Actions: run tests, build، نشر تلقائي على Expo/EAS، migrate DB.
- Releases مع semantic versioning وCHANGELOG آلي.

## اختبار الجودة
- Unit tests للمكونات والستورات (Jest).
- E2E tests (Detox أو Playwright/Expo support).
- اختبار Accessibility (axe).

## التوافق والأداء
- تفادي heavy re-renders: useMemo, React.memo, lazy loading للشاشات الثقيلة.
- صور محسّنة، caching عبر Supabase CDN، pagination للسجلات الكبيرة.
- مراقبة أداء في الإنتاج.

## الأمان والسرية
- لا تحتفظ بمفاتيح داخل الكود؛ استخدم متغيرات بيئية آمنة.
- تحقق الصلاحيات على مستوى backend وmiddleware.
- تشفير البيانات الحساسة في الراحة والنقل.

## خطوات البدء السريعة (scaffold)
1. init Expo + TypeScript template.
2. أضف TailwindCSS v4 وتهيئة theme.
3. إعداد Drizzle ORM + migrations.
4. تهيئة Supabase client + Auth/Storage.
5. بناء auth flow وZustand stores الأساسية.
6. إعداد i18n وملف ترجمات أولي (en/ar).
7. إضافة نظام إشعارات (device tokens + service).
8. إنشاء لوحة إدارة مبدئية مع CRUD على users/roles/settings.
9. إعداد CI/CD وبيئة staging.

## تسليمات مقترحة داخل التمبليت
- README شامل مع تعليمات setup وenv vars.
- Postman/Swagger spec أو API contract.
- قوالب صفحات: Login, Register, Profile, Admin Dashboard, User Dashboard, Settings, About, Help.
- مثال بيانات (seed) وملف migrations.

