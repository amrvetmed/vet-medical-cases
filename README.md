# VetMed — منصة التعليم البيطري

موقع تعليمي بيطري: حالات سريرية منشورة مع مصدرها، ومقالات، وقسم لشركات الأعلاف والأدوية.

## إضافة حالة جديدة

كل الحالات في ملف واحد: `src/data/cases.json`. الخطوات كاملة (من الموبايل كمان) في:

**➡️ [docs/ADD-A-CASE.md](docs/ADD-A-CASE.md)**

## تشغيل الموقع محلياً

```bash
npm install
npm run dev      # تشغيل للتطوير
npm run build    # بناء الموقع في مجلد dist
```

## النشر

الموقع بينشر تلقائياً على GitHub Pages مع كل تعديل على `main` (شوف `.github/workflows`).

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## الإشعارات

- **إشعار الحالة اليومي** (`.github/workflows/daily.yml`): مرة واحدة كل يوم الساعة 06:00 UTC
  (08:00 بتوقيت القاهرة)، وبيفتح تحدي حالة من `/cards/`. التشغيل اليدوي بيبقى تجريبي
  (`dry_run` افتراضيًا) عشان محدش يبعت لكل المشتركين بالغلط.
- **إشعار المحتوى الجديد** (`.github/workflows/notify.yml`): بيتشغل مع كل نشر ناجح على
  `main`، والكرون (10:00 و14:00 و18:00 UTC) احتياطي لو المجدول ما اشتغلش. الفهرس بيتولّد
  من تاريخ git في كل تشغيل، وآخر فهرس اتكلم عنه بيتحفظ في cache، فالتشغيل ببيبعت اللي نزل
  بعده بس. السقف 3 عناصر في التشغيل، والباقي بيتوزّع على التشغيل اللي بعده بدل ما ينزل
  كدفعة إشعارات واحدة.
- الفهرسين (`src/data/added-index.ts` و`src/data/signs-index.json`) بيتولّدوا كمان وقت
  البناء في `deploy.yml`، فالموقع المنشور مستحيل يطلع بفهرس قديم.
