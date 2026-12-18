/**
 * Imported artwork from the studio's existing asset library.
 *
 * The files in src/assets/optimized are web-sized WebP derivatives of the
 * original artwork under assets/images. The originals are kept untouched;
 * these derivatives only reduce transfer size while preserving aspect ratio.
 *
 * Keeping the imports in one module means the app registry and the UI share
 * the same source of truth, and Vite can fingerprint each file.
 */

import christmasBanner from '../assets/optimized/christmas-banner.webp'
import christmasIcon from '../assets/optimized/christmas-icon.webp'

import halloweenBanner from '../assets/optimized/halloween-banner.webp'
import halloweenIcon from '../assets/optimized/halloween-icon.webp'
import halloweenScreenshot from '../assets/optimized/halloween-screenshot.webp'

import ascendBanner from '../assets/optimized/ascend-banner.webp'
import ascendIcon from '../assets/optimized/ascend-icon.webp'
import ascendScreenshot from '../assets/optimized/ascend-screenshot.webp'

import fanBanner from '../assets/optimized/fan-banner.webp'
import fanIcon from '../assets/optimized/fan-icon.webp'

import offlineAiBanner from '../assets/optimized/offline-ai-banner.webp'
import offlineAiIcon from '../assets/optimized/offline-ai-icon.webp'
import offlineAiScreenshot from '../assets/optimized/offline-ai-screenshot.webp'

import newYearBanner from '../assets/optimized/new-year-banner.webp'
import newYearIcon from '../assets/optimized/new-year-icon.webp'
import newYearScreenshot1 from '../assets/optimized/new-year-screenshot-1.webp'
import newYearScreenshot2 from '../assets/optimized/new-year-screenshot-2.webp'
import newYearScreenshot3 from '../assets/optimized/new-year-screenshot-3.webp'

import valentineBanner from '../assets/optimized/valentine-banner.webp'
import valentineIcon from '../assets/optimized/valentine-icon.webp'
import valentineScreenshot1 from '../assets/optimized/valentine-screenshot-1.webp'
import valentineScreenshot2 from '../assets/optimized/valentine-screenshot-2.webp'
import valentineScreenshot3 from '../assets/optimized/valentine-screenshot-3.webp'
import valentineScreenshot4 from '../assets/optimized/valentine-screenshot-4.webp'
import valentineScreenshot5 from '../assets/optimized/valentine-screenshot-5.webp'

import paperSudokuIcon from '../assets/optimized/paper-sudoku-icon.webp'
import paperSudokuBanner from '../assets/optimized/paper-sudoku-banner.webp'
import paperSudokuPoster from '../assets/optimized/paper-sudoku-poster.webp'
import paperSudokuThreeWays from '../assets/optimized/paper-sudoku-three-ways.webp'
import paperSudokuDaily from '../assets/optimized/paper-sudoku-daily.webp'
import paperSudokuProfile from '../assets/optimized/paper-sudoku-profile.webp'

export const media = {
  christmas: {
    icon: christmasIcon,
    banner: christmasBanner,
  },
  halloween: {
    icon: halloweenIcon,
    banner: halloweenBanner,
    screenshot: halloweenScreenshot,
  },
  ascend: {
    icon: ascendIcon,
    banner: ascendBanner,
    screenshot: ascendScreenshot,
  },
  fan: {
    icon: fanIcon,
    banner: fanBanner,
  },
  offlineAi: {
    icon: offlineAiIcon,
    banner: offlineAiBanner,
    screenshot: offlineAiScreenshot,
  },
  newYear: {
    icon: newYearIcon,
    banner: newYearBanner,
    screenshot: newYearScreenshot1,
    screenshots: [newYearScreenshot1, newYearScreenshot2, newYearScreenshot3],
  },
  valentine: {
    icon: valentineIcon,
    banner: valentineBanner,
    screenshots: [
      valentineScreenshot1,
      valentineScreenshot2,
      valentineScreenshot3,
      valentineScreenshot4,
      valentineScreenshot5,
    ],
  },
  paperSudoku: {
    icon: paperSudokuIcon,
    banner: paperSudokuBanner,
    screenshots: [paperSudokuPoster, paperSudokuThreeWays, paperSudokuProfile, paperSudokuDaily],
  },
} as const
