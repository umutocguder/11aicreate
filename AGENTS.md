# 11Takes — Project Architecture & Standards

This document establishes the architecture, technology stack, execution commands, and development standards for the `11aicreate` multi-platform project.

---

## 1. Project Overview & Scope
- **Project Name**: 11Takes Platform (`11aicreate`)
- **Product**: a shot builder. The page plays the chosen camera move on a picture and writes the prompt for the user's own video tool. It does not generate video.
- **Author & Copyright**: Created by 11Hopem (`https://11hopem.com`). All rights reserved.
- **Repository**: Private GitHub repository (`https://github.com/umutocguder/11aicreate`)
- **Platforms**:
  - **Web**: `public/` is served as it is (HTML, ES modules). The engine is `web/src/lib/studioEngine.js`, copied to `public/src` by `npm run build`.
  - **iOS**: Swift 6 & SwiftUI draft, not published
  - **Android**: Kotlin & Jetpack Compose draft, not published
  - **Backend**: none on the web. `supabase/schema.sql` is the draft for accounts.
- **Prices**: planned only (`Starter $19`, `Pro $49`, `Agency $149`), nothing is on sale and the page says so. The rule "one free generation, then a plan" starts when a real video model is connected.
- **Look**: `public/brand.css` and `public/brand.js` are copies from `11hopem-software/design/brand/` (`node scripts/copyBrand.js` there). Never edit the copies; `public/style.css` holds only what 11Takes needs on top.
- **Samples always move**: every sample plays its camera move (Umut, 19.10.2026). The page calls the pictures photographs, never AI output.

---

## 2. Core Architectural Standards
1. **Zero Turkish in Code (Rule 3)**:
   - All source code, variables, functions, classes, comments, docstrings, commit messages, and automated tests MUST be 100% English.
   - User communication with Umut is strictly in Turkish.
2. **Brand Identity & Attribution (Rule 9)**:
   - Every source file must contain the official `Created by 11Hopem` header.
   - Any brand attribution links in documentation or UI must point directly to `https://11hopem.com`.
   - Never use "Software Ltd. Şti." anywhere in any file.
3. **Mandatory 6-File Blueprint (Rule 4)**:
   - `AGENTS.md`, `CLAUDE.md`, `WORKLOG.md`, `README.md`, `.gitignore`, `.github/workflows/ci-cd.yml`.
4. **Mandatory Automated Testing (Rule 8)**:
   - Built on Node.js native test runner (`node --test tests/*.test.js`).
   - Zero-dependency verification for instantaneous execution.
   - All tests must pass 100% before any commit or push.
5. **Brand Assets & Favicon (Rule 13)**:
   - Unique high-resolution vector monogram logo in `assets/images/logo.svg`.
   - 1:1 synchronization between in-app brand identity and `public/favicon.svg`.
6. **Git Branch Model (15.10.2026 Model)**:
   - `master` = Production branch.
   - `dev` = UAT development branch.
   - Work lands on `dev`, then merges into `master`.

---

## 3. Tech Stack & Commands
- **Web Runtime**: Node.js (v20+ LTS) ES Modules.
- **iOS Runtime**: Xcode 16+, SwiftUI, iOS 17+.
- **Android Runtime**: Android Studio, Kotlin 2.0+, Jetpack Compose, API 24+.
- **Data**: the browser only (`localStorage` key `11takes`). No telemetry, no outside request; the CSP in `_headers` enforces it.

### Command Reference
```bash
# Run automated test suite
npm test

# Run static lint and code header compliance checks
npm run lint

# Run autonomous SHA-256 backup
npm run backup

# Start local web development server
npm run dev
```
