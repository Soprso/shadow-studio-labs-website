import { Seo } from '../../components/Seo'
import { PolicyLayout } from '../../components/PolicyLayout'
import { PolicySection } from '../../components/PolicySection'
import { site } from '../../data/site'

const LAST_UPDATED = 'December 18, 2026'
const linkClasses = 'font-medium text-accent transition-colors hover:text-accent-hover'

export function PaperSudokuPrivacyPolicy() {
  return (
    <>
      <Seo
        title="Paper Sudoku – Privacy Policy"
        description="Privacy policy for Paper Sudoku, a Sudoku puzzle game by Shadow Studio Labs with daily challenges, cloud synchronization, profiles, leaderboards and competitions."
        canonicalPath="/privacy/paper-sudoku"
      />
      <PolicyLayout
        appName="Paper Sudoku"
        lastUpdated={LAST_UPDATED}
        contactDescription="Questions about Paper Sudoku, account deletion or cloud-synchronised game data? Contact Shadow Studio Labs."
      >
        <PolicySection title="Introduction">
          <p>
            This policy explains how Shadow Studio Labs (&quot;we&quot;, &quot;us&quot; or &quot;our&quot;) handles
            information used by Paper Sudoku, the Sudoku puzzle game for Android. It covers the game&apos;s
            optional Google sign-in, cloud synchronisation, profiles, leaderboards, daily challenges,
            competitions and Fast Pencil purchases.
          </p>
          <p>
            Paper Sudoku can process ordinary gameplay on your device. Online features require network
            access and, where indicated in the app, a signed-in account. This policy was last updated on{' '}
            <strong>{LAST_UPDATED}</strong>.
          </p>
        </PolicySection>

        <PolicySection title="Information used by the game">
          <ul>
            <li>
              <strong>Account information:</strong> if you choose Google sign-in, the app and Firebase
              Authentication use the Google account identifiers made available during sign-in, such as an
              account identifier and basic profile details (for example, name, email address or profile
              image where provided). We use this to create and secure your Paper Sudoku account.
            </li>
            <li>
              <strong>Game and profile data:</strong> puzzle progress, completed boards, points, scores,
              statistics, streaks, badges, achievements, difficulty progress and profile/leaderboard
              information are used to save your progress and operate competition features.
            </li>
            <li>
              <strong>Competition data:</strong> scores and the player name or profile information you
              choose to make visible may appear in global leaderboards, weekly contests and tournaments.
            </li>
            <li>
              <strong>Purchase information:</strong> Google Play processes Fast Pencil purchases. We may
              receive purchase status or transaction-related identifiers needed to grant and verify the
              consumable, but we do not receive your full payment-card details.
            </li>
            <li>
              <strong>Local gameplay data:</strong> notes, unfinished puzzles, settings and other game
              state may be stored locally so you can continue playing. The exact local storage lifetime
              depends on your device and app data settings.
            </li>
          </ul>
        </PolicySection>

        <PolicySection title="Why information is used">
          <p>Information is used to:</p>
          <ul>
            <li>authenticate you and keep your account and cloud data associated with you;</li>
            <li>save and synchronise progress, profiles, statistics and achievements;</li>
            <li>calculate scores and provide daily challenges, leaderboards and competitions;</li>
            <li>deliver and verify Fast Pencil purchases; and</li>
            <li>respond to support, privacy and deletion requests.</li>
          </ul>
        </PolicySection>

        <PolicySection title="Where information is stored and shared">
          <p>
            Account and cloud-synchronised game data are designed to be stored using Firebase
            Authentication and Cloud Firestore. Google processes sign-in and Google Play processes
            purchases under their own terms and privacy policies. Data may also be processed by service
            providers that host or secure these services.
          </p>
          <p>
            We do not sell Paper Sudoku player information. We do not share it for unrelated advertising
            purposes. We may disclose information if required by law, to prevent abuse of competitions or
            purchases, or to protect the rights and safety of users and the studio.
          </p>
        </PolicySection>

        <PolicySection title="Advertising, analytics and diagnostics">
          <p>
            The Android source project was not available in the website workspace inspected for this
            policy, so advertising, analytics and crash-reporting SDK behavior could not be independently
            verified. This policy does not make a claim that those services are absent. If they are added
            to Paper Sudoku, this page should be updated with the specific SDKs, data collected and user
            choices before release.
          </p>
        </PolicySection>

        <PolicySection title="Retention and deletion">
          <p>
            Cloud account and game data are retained while needed to provide your account, synchronisation
            and competition features. Local data can generally be removed by clearing Paper Sudoku&apos;s
            app data or uninstalling the app. Uninstalling does not necessarily delete cloud data or
            purchases associated with your Google Play account.
          </p>
          <p>
            To request deletion of your Paper Sudoku account and associated cloud game data, contact us
            using the address below and include the email address or account identifier used in the app.
            We may need to verify the request. Some records may be retained where required by law, for
            fraud prevention, purchase reconciliation or dispute handling.
          </p>
        </PolicySection>

        <PolicySection title="Security">
          <p>
            We rely on Android and Firebase access controls and encrypted network connections provided by
            the relevant platforms and services. No method of storage or transmission is completely
            secure. Keep your Google account and device secure, and contact us promptly if you believe
            your account has been misused.
          </p>
        </PolicySection>

        <PolicySection title="Children&apos;s privacy">
          <p>
            Paper Sudoku is a general-audience logic puzzle game and is not directed specifically at
            children. We do not knowingly ask children to provide personal information. If you believe a
            child has provided personal information, contact us and we will review the request.
          </p>
        </PolicySection>

        <PolicySection title="Your choices and third-party policies">
          <ul>
            <li>You can play local puzzles without signing in where the app permits.</li>
            <li>You can choose whether to use cloud synchronisation, profiles and online competitions.</li>
            <li>You can manage your Google account, Google Play purchases and Android app permissions through Google.</li>
            <li>
              Relevant policies include{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                Google Privacy Policy
              </a>{' '}
              and{' '}
              <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                Firebase Privacy and Security
              </a>.
            </li>
          </ul>
        </PolicySection>

        <PolicySection title="Changes to this policy">
          <p>
            We may update this policy when Paper Sudoku or its services change. The current revision date
            is shown at the top of this page.
          </p>
        </PolicySection>

        <PolicySection title="Contact information">
          <p>
            For privacy questions, account deletion requests or questions about Paper Sudoku, contact{' '}
            {site.name} at{' '}
            <a href={`mailto:${site.email}`} className={linkClasses}>
              {site.email}
            </a>
            .
          </p>
        </PolicySection>
      </PolicyLayout>
    </>
  )
}
