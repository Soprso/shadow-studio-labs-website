/**
 * Central registry of apps published by Shadow Studio Labs.
 *
 * To add a new app:
 *   1. Add an object here (and import its artwork in src/data/media.ts).
 *   2. Create its app page under src/pages/ (or reuse AppDetail via /apps/:slug).
 *   3. Create its privacy policy under src/pages/policies/.
 *   4. Register the privacy policy route in src/App.tsx.
 *
 * The Apps page, Privacy index and AppDetail page all read from this file,
 * so most new apps only need an entry here plus their policy page/route.
 */

import { media } from './media'

export type AppStatus = 'Available' | 'Coming Soon'
export type ReleaseStage = 'published' | 'upcoming' | 'lab'

export interface AppInfo {
  /** Display name, e.g. "Christmas Countdown" */
  name: string
  /** URL slug used for /apps/:slug and /privacy/:slug */
  slug: string
  /** Short supporting line used in product showcases */
  tagline: string
  /** One-line summary shown on app cards */
  shortDescription: string
  /** Longer description shown on the app's own page */
  description: string
  /** Platforms the app is available on, e.g. "Android" */
  platform: string
  /** Availability badge shown on cards and app pages */
  status: AppStatus
  /**
   * Marketing state of the project. Published apps have a store listing;
   * upcoming projects are announced but unreleased; lab projects stay out of
   * the published showcase.
   */
  releaseStage: ReleaseStage
  /** Route to this app's privacy policy, e.g. "/privacy/fan" */
  privacyPath: string
  /** Main features, shown on the app's own page. Mutually exclusive with `featureGroups`. */
  features?: string[]
  /**
   * Optional grouped feature list for apps with several distinct areas.
   * When present, the app page renders these groups instead of the flat list.
   */
  featureGroups?: { title: string; items: string[] }[]
  /** Optional page-specific SEO overrides. */
  seoTitle?: string
  seoDescription?: string
  /** Optional Google Play listing (published apps only). */
  playStoreUrl?: string
  /** Existing artwork from the studio asset library. */
  icon?: string
  banner?: string
  screenshot?: string
  /** Additional screenshots shown in the app's gallery. */
  screenshots?: string[]
  /**
   * Aspect ratio used by the screenshot gallery. Most app captures are phone
   * screenshots (9:20); marketing posters may use a 2:3 portrait ratio.
   */
  screenshotAspect?: 'phone' | 'portrait' | 'mixed'
  /** Accent used for ambient lighting in product presentations. */
  accent?: string
}

export const apps: AppInfo[] = [
  {
    name: 'Paper Sudoku',
    slug: 'paper-sudoku',
    tagline: 'Classic Sudoku. Daily Challenges. Global Competition.',
    shortDescription:
      'Play Sudoku daily, train your brain and master four levels of classic number puzzles.',
    description:
      'Paper Sudoku is a relaxing yet engaging number puzzle game for beginners and experienced Sudoku players. Solve classic, mini and 16×16 puzzles, build a daily streak, track your progress and compete with players around the world.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'published',
    privacyPath: '/privacy/paper-sudoku',
    icon: media.paperSudoku.icon,
    banner: media.paperSudoku.banner,
    screenshots: [...media.paperSudoku.screenshots],
    screenshotAspect: 'mixed',
    accent: '#c89b4a',
    seoTitle: 'Paper Sudoku — Daily Sudoku Puzzle Game | Shadow Studio Labs',
    seoDescription:
      'Play Paper Sudoku: classic Sudoku, daily challenges, Mini Sudoku, 16×16 puzzles, brain training, global leaderboards and competitions.',
    featureGroups: [
      {
        title: 'Classic puzzle play',
        items: [
          'Classic Sudoku puzzles',
          'Mini Sudoku and 16×16 Sudoku',
          'Easy, Medium, Hard and Diabolical levels',
          'Pencil notes, undo, erase and hints',
        ],
      },
      {
        title: 'Daily progress',
        items: [
          'Daily Sudoku challenges',
          'Player profiles and progress statistics',
          'Points, badges, achievements and daily streaks',
          'Cloud synchronization across supported sessions',
        ],
      },
      {
        title: 'Compete globally',
        items: [
          'Global leaderboards',
          'Weekly contests and tournaments',
          'Compare scores with the Sudoku community',
        ],
      },
      {
        title: 'Optional purchases',
        items: ['Google account sign-in and cloud sync', 'Fast Pencil consumable purchases'],
      },
    ],
  },
  {
    name: 'Christmas Countdown',
    slug: 'christmas-countdown',
    tagline: 'A festive countdown with collectible characters, music and wallpapers.',
    shortDescription:
      'A festive Christmas countdown with collectible character cards, themed wallpapers, daily streak rewards and a home-screen widget.',
    description:
      'Christmas Countdown brings the festive spirit with a live Christmas countdown, four selectable themes, background music, a downloadable wallpaper gallery, a collectible-card collection with daily streak rewards, and a home-screen countdown widget.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'published',
    privacyPath: '/privacy/christmas-countdown',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.rshadowmonarch123.christmascountdown',
    icon: media.christmas.icon,
    banner: media.christmas.banner,
    accent: '#e15b4b',
    features: [
      'Live Christmas countdown',
      'Collectible Christmas character cards',
      'Rare, epic, legendary and mythic card rarities',
      'Festive background music',
      'Four customizable themes',
      'Downloadable Christmas wallpapers',
      'Daily streak rewards',
      'Home-screen countdown widget',
    ],
  },
  {
    name: 'Halloween Countdown',
    slug: 'halloween-countdown',
    tagline: 'A spooky countdown paired with atmospheric wallpapers.',
    shortDescription:
      'A Halloween-themed countdown app with curated spooky wallpapers, themes and an immersive seasonal atmosphere.',
    description:
      'Halloween Countdown brings the spooky season to your home screen with a live countdown, a curated collection of Halloween wallpapers and videos, multiple themes and atmospheric customization.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'published',
    privacyPath: '/privacy/halloween-countdown',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.halloween.countdown',
    icon: media.halloween.icon,
    banner: media.halloween.banner,
    screenshot: media.halloween.screenshot,
    accent: '#f08a3c',
    features: [
      'Live Halloween countdown',
      'Curated spooky wallpapers',
      'Image and video wallpaper formats',
      'Multiple Halloween themes',
      'Atmospheric seasonal customization',
      'Download and save wallpapers',
      'Rewarded content unlocks (where applicable)',
    ],
  },
  {
    name: 'ASCEND — My Life as a Game',
    slug: 'ascend',
    tagline: 'Turn everyday goals into a real-life RPG progression system.',
    shortDescription:
      'A real-life RPG progression app that turns daily objectives into EXP, ranks, titles and collectible cards.',
    description:
      'ASCEND (My Life as a Game) is a real-life RPG-style personal progression app for Android, available on Google Play. Complete daily objectives and bonus trials to earn EXP, promote through six ranks, unlock thirty-six collectible cards, earn titles and achievements — all stored offline in a local database on your device, with no account and no cloud sync.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'published',
    privacyPath: '/privacy/ascend',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.shadowstudiolabs.ascend',
    icon: media.ascend.icon,
    banner: media.ascend.banner,
    screenshot: media.ascend.screenshot,
    accent: '#8b7dff',
    features: [
      'Daily objectives with customizable targets',
      'Thirty bonus trials, six ranks and thirty-six collectible cards',
      'Titles, achievements and rank-promotion records',
      'Rewarded-ad card unlocks with Google UMP consent',
      'No account or sign-in required — progress stored locally',
      'Local JSON backup export and import',
    ],
  },
  {
    name: '2027 New Year Countdown',
    slug: 'new-year-countdown',
    tagline: 'A live countdown to the new year, with personalized postcards.',
    shortDescription:
      'A festive New Year countdown with snowfall, background music and 50 customizable postcards you can save and share.',
    description:
      '2027 New Year Countdown is a lightweight Android app that counts down to the next New Year with a live days, hours, minutes and seconds timer, a snowfall animation and festive background music. It includes 50 bundled New Year postcards — five free, with the rest unlocked by choosing to watch a rewarded advertisement. Personalize a postcard with a short message, one of five fonts and a preset or custom text color, preview the result live and save it to your device. The countdown, music and postcards work offline, with no account and no uploads.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'published',
    privacyPath: '/privacy/new-year-countdown',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.shadowstudiolabs.newyear2027',
    icon: media.newYear.icon,
    banner: media.newYear.banner,
    screenshots: [...media.newYear.screenshots],
    accent: '#d4af37',
    features: [
      'Live countdown to the next New Year',
      'Relaxing snowfall animation',
      'Festive background music with an on/off toggle',
      '50 bundled New Year postcards, with five free',
      'Five postcard fonts and preset or custom text colors',
      'Live preview and save to Pictures/NewYear2027',
      'Rewarded-ad unlocks with Google UMP consent',
      'Works offline with no account, tracking or uploads',
    ],
  },
  {
    name: "Valentine's Countdown",
    slug: 'valentine-countdown',
    tagline: 'A romantic countdown with collectible cards, wallpapers and four themes.',
    shortDescription:
      "Celebrate Valentine's Day with a live countdown, collectible character cards, themed wallpapers, background music and four customizable themes.",
    description:
      "Valentine's Countdown is a seasonal Android app featuring a live Valentine's countdown, four selectable visual themes, background music, a downloadable wallpaper gallery, and a collectible-card collection spanning five rarities. Cards are earned daily as Standard rewards and can also be unlocked by watching rewarded advertisements for Rare, Epic, Legendary and Mythic cards. Wallpapers are saved to your device gallery. The app works offline after launch and stores preferences locally, with no account or cloud sync required.",
    platform: 'Android',
    status: 'Available',
    releaseStage: 'upcoming',
    privacyPath: '/privacy/valentine-countdown',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.shadowstudiolabs.valentinecountdown',
    icon: media.valentine.icon,
    banner: media.valentine.banner,
    screenshots: [...media.valentine.screenshots],
    screenshotAspect: 'portrait',
    accent: '#e84393',
    seoTitle: "Valentine's Countdown – Romantic Countdown, Wallpapers & Cards | Shadow Studio Labs",
    seoDescription:
      "Celebrate Valentine's Day with a romantic countdown, beautiful themes, background music, collectible cards and Valentine's wallpapers.",
    featureGroups: [
      {
        title: 'Countdown & personalization',
        items: [
          'Live Valentine\'s countdown',
          'Four thematic visual styles',
          'Background music with an on/off toggle',
        ],
      },
      {
        title: 'Collectible cards',
        items: [
          'Daily Standard card rewards',
          'Reward-ad unlocks for Rare, Epic, Legendary and Mythic cards',
          'Card progress tracked per ad-watched milestone',
        ],
      },
      {
        title: 'Wallpapers',
        items: [
          'Romantic Valentine\'s wallpaper gallery',
          'Download and save to Pictures/Valentine\'s Wallpapers',
          'Ten wallpapers included at launch',
        ],
      },
    ],
  },
  {
    name: 'FAN — Virtual Breeze',
    slug: 'fan',
    tagline: 'A calm, customizable virtual fan experience.',
    shortDescription:
      'A simple virtual fan experience with customizable fan skins, breeze effects and rewarded unlocks.',
    description:
      'FAN — Virtual Breeze is a lightweight virtual fan app. Pick a fan skin, choose a theme and color, and enjoy a calming breeze simulation — all offline and without an account.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'lab',
    privacyPath: '/privacy/fan',
    icon: media.fan.icon,
    banner: media.fan.banner,
    accent: '#67c7d8',
    features: [
      'Customizable fan skins',
      'Soothing breeze effects',
      'Optional rewarded unlocks for extra skins',
      'No account or sign-in required',
      'Preferences and unlocks stored locally on your device',
    ],
  },
  {
    name: 'Offline AI',
    slug: 'offline-ai',
    tagline: 'Local AI assistant running GGUF models on-device with llama.cpp.',
    shortDescription:
      'A privacy-focused AI assistant for Android that runs GGUF models locally through llama.cpp — chats happen on the device, with no account and no cloud inference.',
    description:
      'Offline AI (Offline AI for Mobile) is an Android app that loads GGUF models you download from Hugging Face and runs them locally through the llama.cpp inference engine. Prompts are processed on the device, replies are generated on the device, and conversations are stored in a local Room database. There is no account, no sign-in and no cloud inference. Internet access is used for model downloads and, only if you explicitly choose to submit an AI response report, for sending that report to Shadow Studio Labs for safety review.',
    platform: 'Android',
    status: 'Available',
    releaseStage: 'published',
    privacyPath: '/privacy/offline-ai',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.soprso.dhurandharai',
    icon: media.offlineAi.icon,
    banner: media.offlineAi.banner,
    screenshot: media.offlineAi.screenshot,
    accent: '#4ade80',
    features: [
      'Local chat with one GGUF model loaded at a time',
      'Curated, revision-pinned direct HTTPS GGUF downloads from Hugging Face',
      'Publisher SHA-256 verification before a downloaded model is registered',
      'Manual GGUF import from device storage with GGUF header inspection',
      'Local conversation history with lazy rendering for long threads',
      'Optional, explicit AI response reporting for safety review (no automatic uploads)',
      'No account, sign-in or cloud inference; chats work offline after a model is loaded',
    ],
  },
]

/** Published applications, in showcase order. */
export const publishedApps = apps.filter((app) => app.releaseStage === 'published')

/** Announced but not yet released. */
export const upcomingApps = apps.filter((app) => app.releaseStage === 'upcoming')

/** Experimental projects kept in the studio, without a public release. */
export const labApps = apps.filter((app) => app.releaseStage === 'lab')

/** Look up an app by its URL slug. */
export function getApp(slug: string): AppInfo | undefined {
  return apps.find((app) => app.slug === slug)
}
