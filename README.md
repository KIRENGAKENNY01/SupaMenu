# SupaMenu

A mobile restaurant ordering app built with **Expo** and **React Native**. Browse nearby restaurants, view menus, manage a cart, check out, and leave feedback. Data is served by a local [Mockoon](https://mockoon.com) mock API during development.

## Features

- Onboarding flow (splash, welcome, login)
- Home screen with restaurant list (API + offline fallbacks)
- Restaurant menu with table status and categories
- Drinks / cart screens with quantity controls
- Checkout with payment methods (MTN, Airtel, Cash)
- Payment success and star-rating feedback screens
- Bottom tabs: Home, Notifications, Scanner, History, Cart

## Tech stack

- [Expo SDK 54](https://expo.dev)
- [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- React Native 0.81
- TypeScript
- [Lucide React Native](https://lucide.dev) icons
- Mockoon CLI for dummy API data

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- [Expo Go](https://expo.dev/go) on a physical device, or Android Studio / Xcode for emulators
- [Mockoon CLI](https://mockoon.com/cli/) (optional but recommended for live API data)

  ```bash
  npm install -g @mockoon/cli
  ```

## Getting started

### 1. Install dependencies

```bash
cd Supamenu
npm install
```

### 2. Start the mock API

From the `Supamenu` folder (uses `../mock-api/data.json`):

```bash
npm run mock
```

The API runs at `http://localhost:3000` with the prefix `/api` (e.g. `GET http://localhost:3000/api/restaurants`).

### 3. Start the app

In a second terminal:

```bash
npm start
```

Then press `a` for Android, `i` for iOS, or scan the QR code with Expo Go.

> **Note:** On a physical device, the app resolves your dev machine IP from Expo’s `hostUri`. On the Android emulator, it falls back to `10.0.2.2`. If requests fail, ensure Mockoon is running and your firewall allows port 3000.

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Start Expo and open Android |
| `npm run ios` | Start Expo and open iOS simulator |
| `npm run web` | Run in the browser |
| `npm run mock` | Start Mockoon on port 3000 |
| `npm run lint` | Run ESLint |

## App flow

```
Splash → Welcome / Login → Tabs (Home)
                              ↓ tap restaurant card
                         Restaurant menu
                              ↓ tap Drink
                         Drinks list → Checkout → Payment success → Feedback
```

Cart tab loads items from `GET /api/cart` and can proceed to checkout directly.

## Mock API endpoints

Defined in `../mock-api/data.json`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/restaurants` | Restaurant list |
| GET | `/api/menu` | Categories, table number, order status |
| GET | `/api/menu/drinks` | Drink menu items |
| GET | `/api/cart` | Cart items and total |
| GET | `/api/payments/methods` | Payment options |
| POST | `/api/payments/pay` | Mock payment success |
| POST | `/api/feedback` | Submit rating |
| POST | `/api/auth/login` | Mock login |
| POST | `/api/auth/register` | Mock registration |
| GET | `/api/qr/table/12` | Table QR metadata |

If Mockoon is not running, the app uses built-in fallback data in `lib/api.ts`.

## Project structure

```
Supamenu/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Bottom tab screens (home, cart, …)
│   ├── restaurant/         # Menu & category screens
│   ├── checkout.tsx
│   ├── payment-success.tsx
│   ├── feedback.tsx
│   ├── welcome.tsx
│   ├── login.tsx
│   └── index.tsx           # Splash
├── components/             # Shared UI components
├── constants/              # Colors, theme
├── hooks/
├── lib/api.ts              # API helpers & fallbacks
├── types/api.ts            # TypeScript types
└── assets/

mock-api/                   # Mockoon environment (sibling folder)
└── data.json
```

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Mockoon documentation](https://mockoon.com/docs/latest/)
