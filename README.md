# Waste Not

Waste Not is a mobile app that helps people reduce food waste. Users add groceries by scanning a receipt or by typing them in, see at a glance what is fresh, expiring soon or expired, and get a reminder before food goes bad.

Built for CPRG 303 (Mobile Application Development) at SAIT: Project Phase 3.

## Features

- Create an account and log in (Supabase Auth)
- Scan a grocery receipt to add items automatically, then review and edit them before saving
- Add, edit, mark as used and remove pantry items
- Freshness status on every item: Fresh, Expiring soon (3 days or fewer), Expires today, Expired
- Filter the pantry by category (Meat, Vegetable, Grain) and search by name
- Local notifications before items expire
- Light and dark themes (follows the phone's setting, or choose one in Profile)

## Team MCM (Group 11)

| Member          | Main responsibilities                                                |
| --------------- | -------------------------------------------------------------------- |
| Mary Ann Coloma | Repository setup, Supabase backend, login and account, notifications |
| Munachi Amadike | Navigation, design system, Pantry and item editing                   |
| Camille Tsui    | Receipt scanner, accessibility review, app icon and splash screen    |

## Tech stack

- Expo (React Native) with TypeScript
- Supabase (authentication and database)
- expo-notifications (local expiry reminders)
- OCR service for reading receipts: _TBD, to be decided in sprint 1_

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

| Variable                               | Description                       |
| -------------------------------------- | --------------------------------- |
| `EXPO_PUBLIC_SUPABASE_URL`             | Supabase project URL              |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (public) key |
| _TBD_                                  | OCR service API key, once chosen  |

Never commit `.env`. If you add a new variable, add its name (without the value) to `.env.example`.

## Project links

- Kanban board: _link to GitHub Project_
- Figma mock-ups: _link to Mobile-WasteNot Figma file_
- Design documents: see the [`/design`](./design) folder

## Attributions

- **Icons:** [React Native Vector Icons](https://oblador.github.io/react-native-vector-icons/) (Ionicons, Entypo, MaterialCommunityIcons), loaded through `@expo/vector-icons`
- **Fonts:** [Bowlby One](https://fonts.google.com/specimen/Bowlby+One) and [Maven Pro](https://fonts.google.com/specimen/Maven+Pro) from Google Fonts (SIL Open Font License), loaded through `@expo-google-fonts`
- **Backend:** [Supabase](https://supabase.com/)
- **Recipt Scanner API:** [Veryfi](https://www.veryfi.com/)
- **Logo and UI design:** Team MCM
- _Add any other libraries, APIs, tutorials or assets you use here._

## AI usage

AI tools were used only for planning, debugging and code review, not to generate code, as the assignment requires. Every use is logged in the AI usage document: Phase 2: design/wastenot-phase2-ai-use.pdf. Phase 3: to be added.
