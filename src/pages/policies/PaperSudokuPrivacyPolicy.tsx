import { Link } from 'react-router'
import { Seo } from '../../components/Seo'
import { PolicyLayout } from '../../components/PolicyLayout'
import { PolicySection } from '../../components/PolicySection'
import { site } from '../../data/site'

const LAST_UPDATED = 'December 21, 2026'
const linkClasses = 'font-medium text-accent transition-colors hover:text-accent-hover'

export function PaperSudokuPrivacyPolicy() {
  return (
    <>
      <Seo
        title="Paper Sudoku – Privacy Policy"
        description="Privacy policy for Paper Sudoku, including Google sign-in, Firebase cloud sync, local gameplay data, Google Play Billing, AdMob and account deletion."
        canonicalPath="/privacy/paper-sudoku"
      />
      <PolicyLayout
        appName="Paper Sudoku"
        lastUpdated={LAST_UPDATED}
        contactDescription="Questions about Paper Sudoku, account deletion or cloud-synchronised game data? Contact Shadow Studio Labs."
      >
        <PolicySection title="Introduction">
          <p>
            This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot; or &quot;our&quot;) handles
            information used by Paper Sudoku, the Sudoku puzzle game for Android. It covers Google
            sign-in, Firebase cloud synchronisation, local gameplay, Google Play Billing, Google AdMob,
            competitions and account deletion.
          </p>
          <p>
            Paper Sudoku supports guest play, but account features use a Google-backed Firebase
            Authentication account. This policy was last updated on <strong>{LAST_UPDATED}</strong>.
          </p>
        </PolicySection>

        <PolicySection title="Information we collect and process">
          <ul>
            <li>
              <strong>Google sign-in and Firebase Authentication:</strong> Google account identity
              information made available during sign-in, including the Firebase user identifier and
              basic profile information such as name, email address or profile image where provided.
              Paper Sudoku uses Google as its only sign-in provider and does not create anonymous
              Firebase accounts.
            </li>
            <li>
              <strong>Cloud game and profile data:</strong> profile and settings, achievements,
              statistics, completed games, unfinished sessions, Mini Sudoku and 16×16 game data,
              together with information needed for cloud synchronisation and leaderboards.
            </li>
            <li>
              <strong>Cosmetic entitlement data:</strong> if you sign in and complete a cosmetic
              reward, Paper Sudoku stores the unlocked skin or wallpaper under your account so it
              can be restored after reinstalling or on another supported device. The server also
              stores a short-lived reward session and a hashed reward transaction reference to
              validate the ad reward and prevent duplicate grants.
            </li>
            <li>
              <strong>Competition data:</strong> public profile projections, aliases, scores, medals,
              registrations, drafts, attempts and results needed to operate the global leaderboard and
              competition features.
            </li>
            <li>
              <strong>Local data:</strong> guest and signed-in gameplay, notes, sessions, settings,
              statistics, reminders and purchase state are stored in app-private Room and DataStore
              partitions on your device. Local data remains under the control of the device and app
              installation.
            </li>
            <li>
              <strong>Purchase data:</strong> Google Play Billing provides purchase status and opaque
              transaction information for Fast Pencil consumables and the Challenge Vault non-consumable.
              We do not receive your full payment-card details.
            </li>
          </ul>
        </PolicySection>

        <PolicySection title="How we use information">
          <ul>
            <li>to authenticate your account and keep account data separated from guest data;</li>
            <li>to synchronise progress, profiles, statistics and achievements across supported sessions;</li>
            <li>to provide daily challenges, leaderboards, competitions and associated results;</li>
            <li>to verify, deliver, recover, settle or reconcile Google Play purchases; and</li>
            <li>to respond to support, privacy, purchase and account-deletion requests.</li>
          </ul>
        </PolicySection>

        <PolicySection title="Firebase, Firestore and Render">
          <p>
            Firebase Authentication handles the Firebase account session. Cloud Firestore stores
            account-scoped cloud data under the authenticated account, including profiles, settings,
            achievements, statistics, completed games and sessions. Local gameplay remains in the
            device&apos;s local storage and is synchronized only for the active signed-in account.
          </p>
          <p>
            Paper Sudoku&apos;s existing backend is hosted on Render. For authenticated cloud,
            competition, purchase-verification and account-deletion operations, the app sends a Firebase
            ID token over HTTPS. The Render service verifies the token and communicates with Firestore
            and Google Play verification services. It does not provide an unauthenticated account
            deletion endpoint. Backend logs are designed to contain route, timing, job and error-class
            information, not request bodies, bearer tokens or purchase tokens.
          </p>
        </PolicySection>

        <PolicySection title="Google AdMob rewarded advertisements">
          <p>
            Paper Sudoku initializes the Google Mobile Ads SDK and may show rewarded advertisements,
            including rewarded hint offers. Google AdMob may process device, advertising and request
            information needed to serve, measure and protect advertising, subject to Google&apos;s own
            policies and the SDK configuration. Paper Sudoku does not use an advertisement as a
            substitute for a purchase, and Fast Pencil purchases are not advertisement-unlocked.
          </p>
          <p>
            Relevant Google information is available in the{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              Google partner-site and advertising policy
            </a>{' '}
            and the{' '}
            <a
              href="https://developers.google.com/admob/android/privacy/play-data-disclosure"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              AdMob Google Play data disclosure
            </a>
            .
          </p>
        </PolicySection>

        <PolicySection title="Rewarded cosmetic verification">
          <p>
            Optional Board Studio skins and wallpapers may be unlocked by watching a rewarded
            advertisement. The app first requests a short-lived reward session for the signed-in
            account, then sends an opaque session value to AdMob as custom data. Google AdMob sends
            a signed server-side verification callback to the Paper Sudoku backend. The backend
            verifies Google&apos;s signature, the configured ad unit, reward details, session expiry
            and transaction identity before granting the cosmetic entitlement.
          </p>
          <p>
            The callback contains technical reward-verification values such as the ad unit, reward
            item and amount, timestamp, transaction identifier and opaque custom data. Paper Sudoku
            does not use the client-side earned callback as proof by itself. A verified grant is
            account-linked and is not a purchase or a Fast Pencil entitlement. Guests can use local
            cosmetic state, but it is not promoted to a cloud account entitlement.
          </p>
          <p>
            Reward sessions are limited per account, reused safely for the same cosmetic and removed
            after the delayed-callback window expires. Hashed transaction references prevent replay
            grants. Google may retain advertising and verification records under Google&apos;s own
            policies.
          </p>
        </PolicySection>

        <PolicySection title="Google Play Billing and purchase recovery">
          <p>
            Google Play processes payments. Paper Sudoku uses Google Play Billing for Fast Pencil
            products and the Challenge Vault product. We use purchase verification and settlement
            records to prevent duplicate grants, handle refunds or reversals and support legitimate
            recovery.
          </p>
          <ul>
            <li>
              <strong>Challenge Vault:</strong> this is a one-time non-consumable purchase. Its
              entitlement is removed from a deleted account. A matching legacy purchase may be reviewed
              for recovery through support, but Google Play ownership alone, a new account or an email
              claim is not sufficient to rebind it.
            </li>
            <li>
              <strong>Fast Pencils:</strong> unused paid units may be reviewed for recovery after
              independent verification. Free credits and spent inventory are not recoverable.
            </li>
          </ul>
          <p>
            We never ask users to send passwords, one-time passcodes, Google credentials or raw Google
            Play purchase tokens.
          </p>
        </PolicySection>

        <PolicySection title="Account deletion">
          <p>
            Account deletion is available in Paper Sudoku under <strong>Settings → Account → Delete
            Account</strong>. The app requires a recent authenticated Google-backed Firebase session,
            freezes account writes, submits a deletion job to the existing backend and waits for
            completion before cleaning local account data.
          </p>
          <p>
            Users who have uninstalled the app can start a manual deletion request without reinstalling
            it at our{' '}
            <Link to="/paper-sudoku/delete-account" className={linkClasses}>
              Paper Sudoku account deletion page
            </Link>
            . An email request is not itself authorization: support verifies identity and approves the
            request before using the authenticated deletion engine. We do not expose an unauthenticated
            destructive web endpoint.
          </p>
          <p>
            An approved deletion removes the Firebase Authentication account, the associated Firestore
            profile, settings, achievements, statistics, sessions, completed games, Mini Sudoku and
            16×16 data, cosmetic entitlements, pending cosmetic reward sessions, cosmetic reward
            budget and transaction references, wallet/playable inventory, public profile projections,
            leaderboard records, medals and competition records associated with that account.
          </p>
        </PolicySection>

        <PolicySection title="Guest data and local copies">
          <p>
            Guest gameplay uses a separate local partition and is not an app account. Deleting a signed-in
            account does not delete unrelated guest data or another signed-in account on the same device.
            The app removes the deleted account&apos;s local partition during cleanup, but an offline device,
            an old installation or an old operating-system backup may still contain local copies. A remote
            deletion cannot wipe a device that is not connected.
          </p>
        </PolicySection>

        <PolicySection title="Purchase records retained after deletion">
          <p>
            Deleting a Paper Sudoku account does not delete your Google account or Google Play transaction
            history. The deletion workflow may retain minimized, pseudonymous purchase and settlement
            records for legitimate purchase recovery, fraud prevention, refund/reversal handling and
            financial or legal obligations. These records do not contain the deleted account&apos;s playable
            inventory and are not used to keep the account active.
          </p>
          <p>
            The retained records can include keyed or hashed purchase references, product and quantity,
            settlement or refund status, timestamps and a pseudonymous purchase binding. Raw purchase
            tokens, the deleted Firebase UID and ordinary gameplay data are not retained for this purpose.
            Records may remain while a recovery, refund or settlement issue is unresolved; no fixed
            statutory retention period is stated here.
          </p>
        </PolicySection>

        <PolicySection title="Cosmetic reward retention">
          <p>
            Cosmetic entitlements and the server&apos;s cosmetic reward-session, budget and hashed
            transaction records are deleted as part of approved account deletion. Unused sessions
            are retained only through their 15-minute reward window plus the permitted delayed
            verification period, then are removed by bounded server cleanup. This cleanup window is
            not a promise about Google&apos;s separate advertising records, which remain subject to
            Google&apos;s policies.
          </p>
        </PolicySection>

        <PolicySection title="Security and third-party processing">
          <p>
            Account and backend requests use Firebase authentication and HTTPS. Firebase, Google Play,
            Google AdMob and Render process information as service providers or independent services
            under their own terms and privacy policies. We do not sell Paper Sudoku player information.
            No method of storage or transmission is completely secure.
          </p>
          <ul>
            <li>
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                Google Privacy Policy
              </a>
            </li>
            <li>
              <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                Firebase Privacy and Security
              </a>
            </li>
            <li>
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                Google AdMob and partner-site information
              </a>
            </li>
            <li>
              <a href="https://render.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                Render Privacy Policy
              </a>
            </li>
          </ul>
        </PolicySection>

        <PolicySection title="Children&apos;s privacy">
          <p>
            Paper Sudoku is a general-audience logic puzzle game and is not directed specifically at
            children. We do not knowingly ask children to provide personal information. If you believe a
            child has provided personal information, contact us and we will review the request.
          </p>
        </PolicySection>

        <PolicySection title="Your choices and privacy rights">
          <ul>
            <li>play locally as a guest where the app permits;</li>
            <li>choose whether to sign in and use cloud synchronisation and online features;</li>
            <li>manage Google account, Google Play and Android permissions through those services;</li>
            <li>request account deletion through the app or the external deletion page; and</li>
            <li>contact us to ask questions about access, correction or deletion of information.</li>
          </ul>
          <p>
            Requests are reviewed securely and may require identity verification. We do not request
            passwords, OTPs or raw purchase tokens.
          </p>
        </PolicySection>

        <PolicySection title="Changes to this policy">
          <p>
            We may update this policy when Paper Sudoku, its deletion workflow or its service providers
            change. The current revision date is shown at the top of this page.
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
