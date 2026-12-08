# Waste Not

Waste Not is a mobile app that helps people reduce food waste. Users add groceries by scanning a receipt or by typing them in, see at a glance what is fresh, expiring soon or expired, and get a reminder before food goes bad.

Built for CPRG 303 (Mobile Application Development) at SAIT: Project Phase 3.

## Features

- Create an account and log in (Supabase Auth)
- Scan a grocery receipt to add items automatically, then review and edit them before saving
- Add, edit, mark as used and remove pantry items
- Freshness status on every item: Fresh, Expiring soon (3 days or fewer), Expires today, Expired
- Filter the pantry by category (Meat, Vegetable, Grain)
- Local notifications before items expire
- Light and dark themes (follows the phone's setting)

## Team MCM (Group 11)

| Member          | Main responsibilities                                                |
| --------------- | -------------------------------------------------------------------- |
| Mary Ann Coloma | Repository setup, Supabase backend, login and account, notifications |
| Munachi Amadike | Navigation, design system, Pantry and item editing                   |
| Camille Tsui    | Receipt scanner, accessibility review, app icon and splash screen    |

## Tech stack

- Expo (React Native) with TypeScript and Expo Router
- Supabase (authentication and database)
- Veryfi API (reading text from receipt photos)
- expo-notifications (local expiry reminders)

## Run the app locally

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)
- An Android device with the Expo Go app, **or** an Android emulator from [Android Studio](https://developer.android.com/studio)

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/Camille-Tsui/waste-not.git
   cd waste-not
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Copy `.env.example` and rename the copy to `.env`.
   - Fill in the values. For marking, the values are in the Brightspace submission text box.
4. Start the app:
   ```bash
   npx expo start
   ```
5. Press `a` to open the app on a running Android emulator, or scan the QR code with Expo Go on an Android device.

### Environment variables

| Variable                               | Description                         |
| -------------------------------------- | ----------------------------------- |
| `EXPO_PUBLIC_SUPABASE_URL`             | Supabase project URL                |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (public) key   |
| `EXPO_PUBLIC_VERYFI_CLIENT_ID`         | Veryfi client ID (receipt scanning) |
| `EXPO_PUBLIC_VERYFI_USERNAME`          | Veryfi account username             |
| `EXPO_PUBLIC_VERYFI_API_KEY`           | Veryfi API key                      |

Never commit `.env`. If you add a new variable, add its name (without the value) to `.env.example`.

**Note:** variables that start with `EXPO_PUBLIC_` are built into the app, so they are not fully secret. This is acceptable for a class project; a production app would call Veryfi from a server instead.

### Receipt scanner and mock data

The Veryfi free plan has a limited number of API calls, so the scanner can use sample receipts (`mockRecipt.json`, `mockRecipt2.json`) instead of the live API. This lets you test the full scanning flow without using up the limit.

**IMPORTAINT** Make sure to go to app/(tabs)/scanner.tsx and change the variable USE_MOCK to false to enable recipt scanner usage

### Database

The database schema is in [`supabase/schema.sql`](./supabase/schema.sql). It creates the `pantry_items` table and Row Level Security policies, so each user can only see and change their own items. To set up a new Supabase project, paste the file into the Supabase SQL Editor and run it once.

## Project links

- Kanban board: https://github.com/users/marycoloma/projects/1
- Figma mock-ups: _link to Mobile-WasteNot Figma file_
- Design documents: see the [`/design`](./design) folder

## Attributions

- **Icons:** [React Native Vector Icons](https://oblador.github.io/react-native-vector-icons/) (Ionicons, Entypo, MaterialCommunityIcons), loaded through `@expo/vector-icons`
- **Fonts:** [Bowlby One](https://fonts.google.com/specimen/Bowlby+One) and [Maven Pro](https://fonts.google.com/specimen/Maven+Pro) from Google Fonts (SIL Open Font License), loaded through `@expo-google-fonts`
- **Backend:** [Supabase](https://supabase.com/)
- **Receipt Scanner API:** [Veryfi](https://www.veryfi.com/)
- **Logo and UI design:** Team MCM
- _Add any other libraries, APIs, tutorials or assets you use here._

## AI usage

AI use is documented for each project phase:

- Phase 2: [`design/wastenot-phase2-ai-use.pdf`](./design/wastenot-phase2-ai-use.pdf)
- Phase 3: AI (Claude) was used for planning, code structure generation, debugging and code review. All AI-generated code was reviewed and tested by the team before merging, and each pull request notes where AI was used.
AI Was use for understanding the Veryfi API
AI was asked what kinda of data could be retrieved and how to retrieve them, it was also use for generating category keywords in app/lib/foodCategory.ts
