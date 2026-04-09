# Expo Premium Scaffold 2026

A high-performance, scalable boilerplate for React Native + Expo applications.

## 🚀 Tech Stack
- **Framework**: [Expo SDK 55](https://expo.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based)
- **Styling**: [NativeWind v5](https://www.nativewind.dev/) (Tailwind CSS v4)
- **Database (Local)**: [Drizzle ORM](https://orm.drizzle.team/) + [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- **Backend/Auth**: [Supabase](https://supabase.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Validation**: [Zod](https://zod.dev/) + [React Hook Form](https://react-hook-form.com/)
- **I18n**: [react-i18next](https://react.i18next.com/) (EN/AR + RTL support)
- **Icons**: [Lucide React Native](https://lucide.dev/)

## 📂 Project Structure
```text
app/                   # Expo Router routes
  (auth)/              # Login, Register
  (app)/               # Protected Dashboard, Profile
  (app)/admin/         # Restricted Admin sections
src/
  components/          # Reusable UI components
  screens/             # Main screen implementations
  store/               # Zustand stores (Auth, Settings)
  db/                  # Drizzle Schemas & Database config
  services/            # API clients (Supabase, Notifications)
  theme/               # Tailwind variables & ThemeProvider
  i18n/                # Translation JSON files
```

## 🛠️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Environment Variables**:
   Create a `.env` file from `.env.example`:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_url
   EXPO_PUBLIC_SUPABASE_KEY=your_key
   ```

3. **Start Development**:
   ```bash
   npx expo start
   ```

## 🔐 Auth & Roles
The template includes a pre-built auth flow. Modify `src/store/authStore.ts` to adjust role-based redirection logic. The `/admin` route is strictly protected by a middleware check in `app/(app)/admin/_layout.tsx`.

## 🌗 Dark Mode & I18n
Theme and Language are managed via `useSettingsStore` and persisted securely using `expo-secure-store`. RTL layout is automatically applied when the language is set to 'ar'.
