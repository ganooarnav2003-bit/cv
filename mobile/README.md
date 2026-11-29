# DRAFTORA Mobile

The native Android/iOS counterpart to the [DRAFTORA](../) web app — same resume templates, live editor with completion/content-quality scoring, and MR.DRAFTORA assistant, rebuilt as a native Expo Router app instead of a shared responsive page. Resume data and chat history are stored on-device (AsyncStorage), matching the web app's no-sign-up, everything-stays-local approach.

- **Home** (`src/app/index.tsx`) — hero + entry points into Templates and the Assistant.
- **Templates** (`src/app/templates.tsx`) — 30 templates across 5 categories, filterable, with a preview modal.
- **Editor** (`src/app/editor.tsx`) — contact/summary/experience/education/skills form, live completion & content-quality score, accent-color picker, live preview, and a **Download PDF** button (`expo-print` + `expo-sharing` — generates the PDF on-device and opens the native share sheet, no server round-trip).
- **Assistant** (`src/app/assistant.tsx`) — MR.DRAFTORA chatbot, ported from the web app's (English-only) knowledge base in `src/data/knowledgeBase.ts`.

## Building this app

This project was authored and typechecked/linted in a sandboxed environment with no access to the Android SDK or Expo/EAS cloud services, so **no APK or build has been produced here** — only verified source. To build it yourself, from a machine with normal internet access:

```bash
cd mobile
npm install
npx expo start              # run in Expo Go / a dev build, for quick iteration
# or, for a real installable app:
npx expo run:android        # local Android build (needs Android Studio/SDK)
npx eas-cli@latest build --platform android   # cloud build via EAS (no local SDK needed)
```

`npx tsc --noEmit` and `npx expo lint` both pass clean as of the last commit (aside from one pre-existing scaffold-only warning in `src/hooks/use-color-scheme.web.ts`, unrelated to native builds).

## Get started (Expo template defaults)

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
