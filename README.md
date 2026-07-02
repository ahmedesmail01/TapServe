# TapServe — Local Home-Services Booking App

TapServe is a premium, end-to-end local home-services marketplace built with Expo (SDK 57), TypeScript, and Tailwind CSS (NativeWind). It features separate customer and provider roles, date/time scheduling, Stripe integration, live map tracking, and in-app chat.

## Tech Stack & Architecture

- **Framework:** Expo SDK 57 (using Expo Router file-based navigation)
- **State Management:** Zustand (for lightweight, reactive local state persistence)
- **Database / Auth:** Supabase (with full support for email/password signup and session persistence)
- **Styling:** NativeWind (Tailwind CSS for React Native) matching specific design tokens (Deep Teal primary, Amber accent, Inter font, `rounded-2xl` elements)
- **Map Services:** `react-native-maps` with simulated route interpolation for live tracking
- **Payment Gateway:** Stripe SDK (mocked test mode payment sheet)
- **Push Notification:** `expo-notifications` for local scheduling

## Project Structure

```
/src
  /app           - File-based routing (navigation sheets)
    /(auth)      - Login, signup, onboarding
    /(customer)  - Tab navigation for customer (Home list, booking, tracking, history, chat)
    /(provider)  - Tab navigation for provider (Dashboard, job alerts, earnings)
  /components    - Reusable atomic UI components (Button, Card, Input, Badge, Text)
  /lib           - Supabase client, Stripe test config, and static mock data sources
  /store         - Zustand state stores (Auth, Bookings, Chat, Provider)
  /types         - TypeScript interface models (User, Provider, Booking, Message)
```

---

## Mocked vs. Real Services

To enable seamless testing and development out of the box, we have implemented a clean, fully-typed **Mock Layer** that simulates backend workflows.

| Feature | Mocked Behavior | Production Swap Method |
| :--- | :--- | :--- |
| **Auth** | Simulates authentication and role routing. Persists mock user to `AsyncStorage`. | Uses `supabase.auth.signInWithPassword` & `signUp`. Tables are synced using `public.profiles`. |
| **Database** | Stores bookings and messages in `AsyncStorage` with local state synchronizations. | Swap queries inside Zustand stores with `supabase.from('bookings')` / `from('messages')`. |
| **Stripe** | Presents mock payment sheet; processes test transaction after 1.5s (95% success rate). | Initialize standard payment intent secrets from Node server and call `@stripe/stripe-react-native`. |
| **Live Tracking** | Animates provider location coordinate along a route to customer destination over 20s. | Hook up real-time geolocation tracking using `expo-location` and push coordinates to database. |
| **Notifications** | Triggers local scheduling via `expo-notifications` for status changes immediately. | Set up Supabase Edge Functions or DB triggers to send push notifications via Expo Push API. |

---

## Swapping in a Live Backend

### 1. Supabase Setup
Create a Supabase project and create the following tables:
- `profiles` (id: uuid primary key, email: text, name: text, role: text, avatar: text)
- `bookings` (id: uuid primary key, customer_id: uuid, provider_id: uuid, status: text, date: date, time: text, address: text, total: float, instructions: text, created_at: timestamp)
- `messages` (id: uuid primary key, booking_id: uuid, sender_id: uuid, text: text, created_at: timestamp)

Add your Supabase credentials to a `.env` file:
```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 2. Stripe Setup
Follow the Stripe documentation to retrieve your API keys and client secrets. Update `src/lib/stripe.ts` with your publishing keys and call `initPaymentSheet` with valid secrets fetched from your payment server.

---

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Expo development server:
   ```bash
   npm run start
   ```
3. Run on your desired platform:
   - For iOS: press `i`
   - For Android: press `a`
   - For Web: press `w`
